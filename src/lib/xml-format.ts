/*
 * XML parse, format, and minify helpers for the XML Formatter.
 *
 * Parsing uses the browser's native DOMParser with the XML mime type, never
 * HTML or regular expressions. Serialization is a small tree walker rather
 * than XMLSerializer because the formatter must control indentation and must
 * keep mixed content byte-for-byte meaningful:
 *
 * - An element is formatted across lines only when it has element children
 *   and no meaningful text or CDATA. Whitespace between such children is
 *   treated as formatting and may be replaced.
 * - Text-only elements keep their text exactly, including whitespace.
 * - Mixed-content elements (element children plus text/CDATA) are serialized
 *   inline with no injected whitespace anywhere in their subtree. This avoids
 *   changing the text a consumer would read.
 * - Minification only removes whitespace-only text nodes in block elements.
 *   It never removes text from text-only or mixed-content elements.
 * - Every operation reparses its own output and compares a canonical tree
 *   (element names/namespaces, attributes, text, CDATA, comments, PIs,
 *   doctype) with the input. If anything meaningful differs, the operation
 *   fails instead of returning a corrupted document.
 *
 * Prolog handling:
 * - The XML declaration is not represented in the DOM. It is captured from
 *   the source with a bounded prolog scan and preserved verbatim.
 * - A DOCTYPE is also scanned verbatim from the prolog so internal subsets
 *   and external identifiers survive; XMLSerializer drops internal subsets.
 *   Browsers do not expand custom entities, so documents that reference one
 *   fail at parse time rather than being silently rewritten.
 *
 * Normalizations that remain visible in the output:
 * - Empty elements are written as `<a/>`.
 * - Character/entity references are re-escaped in text and attributes;
 *   predefined entities and numeric references may change spelling, but the
 *   parsed value is unchanged.
 * - Attribute quote style is normalized to double quotes.
 * - XML declaration whitespace and doctype bytes are preserved, not reflowed.
 *
 * This module never executes XML, never resolves external resources, and
 * never touches the network or storage.
 */

export const XML_INDENT_TWO = 2;
export const XML_INDENT_FOUR = 4;

/** Deep nesting is rejected instead of allowing the serializer to overflow. */
export const XML_MAX_DEPTH = 2048;

export type XmlIssue = "empty" | "invalid" | "entity" | "unsafe" | "tooLarge";

export interface XmlPosition {
  line?: number;
  column?: number;
}

export type XmlOperationResult =
  | { ok: true; output: string }
  | ({ ok: false; issue: XmlIssue; detail?: string } & XmlPosition);

export type XmlValidationResult =
  | { ok: true }
  | ({
      ok: false;
      issue: "empty" | "invalid" | "entity";
      detail?: string;
    } & XmlPosition);

type DocumentParseResult =
  | {
      ok: true;
      doc: Document;
      declaration: string | null;
      doctype: string | null;
    }
  | ({
      ok: false;
      issue: "empty" | "invalid" | "entity";
      detail?: string;
    } & XmlPosition);

class DepthLimitError extends Error {
  constructor() {
    super("XML nesting limit reached.");
    this.name = "DepthLimitError";
  }
}

/** True when the string contains only XML whitespace (or nothing). */
export function isWhitespaceOnly(value: string): boolean {
  return value.trim() === "";
}

/**
 * Capture an XML declaration only when it starts the document (a BOM is
 * allowed). This is a prolog scan, not document parsing.
 */
export function extractXmlDeclaration(input: string): string | null {
  const start = input.charCodeAt(0) === 0xfeff ? 1 : 0;
  if (!input.startsWith("<?xml", start)) return null;
  const afterTarget = input[start + 5];
  if (afterTarget !== undefined && !/\s/u.test(afterTarget)) return null;
  const end = input.indexOf("?>", start + 5);
  return end === -1 ? null : input.slice(start, end + 2);
}

/**
 * Capture a DOCTYPE verbatim from the prolog. Quotes and internal-subset
 * brackets are tracked so `>` inside a declaration does not end the scan.
 */
export function extractXmlDoctype(input: string): string | null {
  let index = extractXmlDeclaration(input)?.length ?? 0;
  if (index === 0 && input.charCodeAt(0) === 0xfeff) index = 1;

  while (index < input.length) {
    while (index < input.length && /\s/u.test(input[index] ?? "")) index += 1;

    if (input.startsWith("<!--", index)) {
      const end = input.indexOf("-->", index + 4);
      if (end === -1) return null;
      index = end + 3;
      continue;
    }

    if (input.startsWith("<?", index)) {
      const end = input.indexOf("?>", index + 2);
      if (end === -1) return null;
      index = end + 2;
      continue;
    }

    if (!input.startsWith("<!DOCTYPE", index)) return null;

    let cursor = index + "<!DOCTYPE".length;
    let quote: string | null = null;
    let subsetDepth = 0;

    while (cursor < input.length) {
      const character = input[cursor];

      if (quote !== null) {
        if (character === quote) quote = null;
        cursor += 1;
        continue;
      }

      if (character === '"' || character === "'") {
        quote = character;
        cursor += 1;
        continue;
      }

      if (input.startsWith("<!--", cursor)) {
        const end = input.indexOf("-->", cursor + 4);
        if (end === -1) return null;
        cursor = end + 3;
        continue;
      }

      if (character === "[") subsetDepth += 1;
      if (character === "]") subsetDepth = Math.max(0, subsetDepth - 1);
      if (character === ">" && subsetDepth === 0) {
        return input.slice(index, cursor + 1);
      }
      cursor += 1;
    }

    return null;
  }

  return null;
}

/**
 * True when a DOCTYPE declares a general or parameter entity. Entity
 * expansion is refused before parsing so a crafted document cannot consume
 * memory or resolve external resources; predefined entities are unaffected.
 */
export function hasCustomEntityDeclaration(doctype: string | null): boolean {
  if (!doctype) return false;

  let index = 0;
  let quote: string | null = null;
  while (index < doctype.length) {
    const character = doctype[index];

    if (quote !== null) {
      if (character === quote) quote = null;
      index += 1;
      continue;
    }

    if (character === '"' || character === "'") {
      quote = character;
      index += 1;
      continue;
    }

    if (doctype.startsWith("<!--", index)) {
      const end = doctype.indexOf("-->", index + 4);
      if (end === -1) return false;
      index = end + 3;
      continue;
    }

    if (doctype.startsWith("<!ENTITY", index)) {
      const next = doctype[index + "<!ENTITY".length];
      if (next === undefined || /\s|%/u.test(next)) return true;
    }

    index += 1;
  }

  return false;
}

/** Extract line/column hints from browser parser messages. */
export function extractParserErrorPosition(message: string): XmlPosition {
  const chrome = /error on line\s+(\d+)\s+at\s+column\s+(\d+)/i.exec(message);
  if (chrome) {
    return { line: Number(chrome[1]), column: Number(chrome[2]) };
  }

  const generic =
    /line(?:\s+number)?\s*[: ]\s*(\d+)[^\d]{0,24}column(?:\s+number)?\s*[: ]\s*(\d+)/i.exec(
      message,
    );
  if (generic) {
    return { line: Number(generic[1]), column: Number(generic[2]) };
  }

  const lineOnly = /line(?:\s+number)?\s*[: ]\s*(\d+)/i.exec(message);
  return lineOnly ? { line: Number(lineOnly[1]) } : {};
}

/** Reduce a browser parser message to one readable technical detail. */
export function cleanParserDetail(message: string): string {
  let detail = message.replace(/\s+/gu, " ").trim();
  detail = detail.replace(/^This page contains the following errors:\s*/i, "");
  detail = detail.replace(/^XML Parsing Error:\s*/i, "");
  detail = detail.replace(/\s*Below is a rendering.*$/i, "");
  detail = detail.replace(/^error on line\s+\d+\s+at\s+column\s+\d+:\s*/i, "");
  detail = detail.replace(/\s*Location:.*$/i, "");
  detail = detail.replace(/\s*Line Number\s+\d+,\s*Column\s+\d+:?\s*$/i, "");
  detail = detail.replace(/\s+/gu, " ").trim();
  if (detail === "") return "";
  return detail.length > 240 ? `${detail.slice(0, 239)}…` : detail;
}

/** Escape text content while preserving carriage returns through references. */
export function escapeXmlText(value: string): string {
  return value
    .replace(/&/gu, "&amp;")
    .replace(/</gu, "&lt;")
    .replace(/>/gu, "&gt;")
    .replace(/\r/gu, "&#13;");
}

/** Escape an attribute value, including whitespace that would otherwise normalize. */
export function escapeXmlAttribute(value: string): string {
  return value
    .replace(/&/gu, "&amp;")
    .replace(/</gu, "&lt;")
    .replace(/"/gu, "&quot;")
    .replace(/\t/gu, "&#9;")
    .replace(/\n/gu, "&#10;")
    .replace(/\r/gu, "&#13;");
}

function parserErrorElement(doc: Document): Element | null {
  const root = doc.documentElement;
  if (root && isParserError(root)) return root;

  const candidates = doc.getElementsByTagName("parsererror");
  for (const candidate of Array.from(candidates)) {
    if (isParserError(candidate)) return candidate;
  }
  return null;
}

function isParserError(element: Element): boolean {
  const namespace = element.namespaceURI ?? "";
  if (namespace.includes("parsererror")) return true;
  const text = element.textContent ?? "";
  return (
    /This page contains the following errors/i.test(text) ||
    /XML Parsing Error/i.test(text) ||
    /error on line\s+\d+\s+at\s+column\s+\d+/i.test(text)
  );
}

function parseXmlDocument(input: string): DocumentParseResult {
  if (isWhitespaceOnly(input)) {
    return { ok: false, issue: "empty" };
  }

  const declaration = extractXmlDeclaration(input);
  const doctype = extractXmlDoctype(input);

  if (hasCustomEntityDeclaration(doctype)) {
    return {
      ok: false,
      issue: "entity",
      detail: cleanParserDetail(doctype ?? ""),
    };
  }

  let doc: Document;
  try {
    doc = new DOMParser().parseFromString(input, "application/xml");
  } catch {
    return { ok: false, issue: "invalid" };
  }

  const parserError = parserErrorElement(doc);
  if (parserError) {
    const message = parserError.textContent ?? "";
    return {
      ok: false,
      issue: "invalid",
      ...extractParserErrorPosition(message),
      detail: cleanParserDetail(message),
    };
  }

  if (!doc.documentElement) {
    return { ok: false, issue: "invalid" };
  }

  return {
    ok: true,
    doc,
    declaration,
    doctype,
  };
}

function indentUnit(size: number): string {
  return " ".repeat(size === XML_INDENT_FOUR ? 4 : 2);
}

function whitespaceText(node: Node): boolean {
  return node.nodeType === 3 && isWhitespaceOnly(node.nodeValue ?? "");
}

function hasElementChildren(element: Element): boolean {
  for (const child of Array.from(element.childNodes)) {
    if (child.nodeType === 1) return true;
  }
  return false;
}

function hasMeaningfulText(element: Element): boolean {
  for (const child of Array.from(element.childNodes)) {
    if (child.nodeType === 4) return true;
    if (child.nodeType === 3 && !isWhitespaceOnly(child.nodeValue ?? "")) {
      return true;
    }
  }
  return false;
}

/** Mixed content must stay inline; indentation would change its text. */
function isMixedContent(element: Element): boolean {
  return hasElementChildren(element) && hasMeaningfulText(element);
}

function serializeAttributes(element: Element): string {
  let output = "";
  for (const attribute of Array.from(element.attributes)) {
    output += ` ${attribute.name}="${escapeXmlAttribute(attribute.value)}"`;
  }
  return output;
}

function serializeProcessingInstruction(node: ProcessingInstruction): string {
  return node.data === ""
    ? `<?${node.target}?>`
    : `<?${node.target} ${node.data}?>`;
}

function serializeDoctype(node: DocumentType): string {
  let output = `<!DOCTYPE ${node.name}`;
  if (node.publicId !== "") {
    output += ` PUBLIC "${node.publicId}" "${node.systemId}"`;
  } else if (node.systemId !== "") {
    output += ` SYSTEM "${node.systemId}"`;
  }
  return `${output}>`;
}

function serializeNode(
  node: Node,
  unit: string,
  minify: boolean,
  depth: number,
  compact: boolean,
  parts: string[],
): void {
  if (depth > XML_MAX_DEPTH) throw new DepthLimitError();

  if (node.nodeType === 1) {
    serializeElement(node as Element, unit, minify, depth, compact, parts);
    return;
  }

  if (node.nodeType === 3) {
    parts.push(escapeXmlText(node.nodeValue ?? ""));
    return;
  }

  if (node.nodeType === 4) {
    parts.push(`<![CDATA[${node.nodeValue ?? ""}]]>`);
    return;
  }

  if (node.nodeType === 8) {
    parts.push(`<!--${node.nodeValue ?? ""}-->`);
    return;
  }

  if (node.nodeType === 7) {
    parts.push(serializeProcessingInstruction(node as ProcessingInstruction));
  }
}

function serializeElement(
  element: Element,
  unit: string,
  minify: boolean,
  depth: number,
  compact: boolean,
  parts: string[],
): void {
  if (depth > XML_MAX_DEPTH) throw new DepthLimitError();

  parts.push(`<${element.nodeName}`, serializeAttributes(element));

  if (!element.hasChildNodes()) {
    parts.push("/>");
    return;
  }

  const inline =
    compact || !hasElementChildren(element) || isMixedContent(element);

  if (inline) {
    parts.push(">");
    for (const child of Array.from(element.childNodes)) {
      serializeNode(child, unit, minify, depth + 1, true, parts);
    }
    parts.push(`</${element.nodeName}>`);
    return;
  }

  /* Block content: only whitespace text between element children is formatting. */
  parts.push(">");
  const childIndent = minify ? "" : unit.repeat(depth + 1);
  const closingIndent = minify ? "" : unit.repeat(depth);

  for (const child of Array.from(element.childNodes)) {
    if (whitespaceText(child)) continue;
    if (!minify) parts.push(`\n${childIndent}`);
    serializeNode(child, unit, minify, depth + 1, false, parts);
  }

  if (!minify) parts.push(`\n${closingIndent}`);
  parts.push(`</${element.nodeName}>`);
}

function serializeDocument(
  doc: Document,
  declaration: string | null,
  doctype: string | null,
  indentSize: number,
  minify: boolean,
): string {
  const unit = indentUnit(indentSize);
  const parts: string[] = [];
  const separator = minify ? "" : "\n";
  let wrote = false;

  const push = (value: string): void => {
    if (wrote) parts.push(separator);
    parts.push(value);
    wrote = true;
  };

  if (declaration) push(declaration);

  for (const child of Array.from(doc.childNodes)) {
    if (child.nodeType === 10) {
      push(doctype ?? serializeDoctype(child as DocumentType));
      continue;
    }

    if (child.nodeType === 1 || child.nodeType === 7 || child.nodeType === 8) {
      const nodeParts: string[] = [];
      serializeNode(child, unit, minify, 0, false, nodeParts);
      push(nodeParts.join(""));
      continue;
    }

    /* Whitespace between prolog nodes and the root is not content. */
  }

  return parts.join("");
}

interface CanonicalAttribute {
  name: string;
  value: string;
}

interface CanonicalNode {
  kind: string;
  name?: string;
  namespace?: string | null;
  attributes?: CanonicalAttribute[];
  value?: string;
  target?: string;
  children?: CanonicalNode[];
}

function canonicalElement(element: Element): CanonicalNode {
  const mixed = isMixedContent(element);
  const blocks = hasElementChildren(element);
  const children: CanonicalNode[] = [];

  for (const child of Array.from(element.childNodes)) {
    if (child.nodeType === 3) {
      const value = child.nodeValue ?? "";
      if (!mixed && blocks && isWhitespaceOnly(value)) continue;
      children.push({ kind: "text", value });
      continue;
    }

    if (child.nodeType === 4) {
      children.push({ kind: "cdata", value: child.nodeValue ?? "" });
      continue;
    }

    if (child.nodeType === 1) {
      children.push(canonicalElement(child as Element));
      continue;
    }

    if (child.nodeType === 8) {
      children.push({ kind: "comment", value: child.nodeValue ?? "" });
      continue;
    }

    if (child.nodeType === 7) {
      const pi = child as ProcessingInstruction;
      children.push({ kind: "pi", target: pi.target, value: pi.data });
    }
  }

  const attributes = Array.from(element.attributes)
    .map((attribute) => ({
      name: attribute.name,
      value: attribute.value,
    }))
    .sort((left, right) =>
      left.name === right.name
        ? left.value.localeCompare(right.value)
        : left.name.localeCompare(right.name),
    );

  return {
    kind: "element",
    name: element.nodeName,
    namespace: element.namespaceURI,
    attributes,
    children,
  };
}

function canonicalDocument(doc: Document): CanonicalNode[] {
  const nodes: CanonicalNode[] = [];
  for (const child of Array.from(doc.childNodes)) {
    if (child.nodeType === 1) {
      nodes.push(canonicalElement(child as Element));
    } else if (child.nodeType === 8) {
      nodes.push({ kind: "comment", value: child.nodeValue ?? "" });
    } else if (child.nodeType === 7) {
      const pi = child as ProcessingInstruction;
      nodes.push({ kind: "pi", target: pi.target, value: pi.data });
    }
  }
  return nodes;
}

function verifyRoundTrip(
  original: Document,
  originalDoctype: string | null,
  output: string,
): { ok: true } | { ok: false } {
  const reparsed = parseXmlDocument(output);
  if (!reparsed.ok) return { ok: false };

  if ((originalDoctype ?? null) !== (reparsed.doctype ?? null)) {
    return { ok: false };
  }

  const left = JSON.stringify(canonicalDocument(original));
  const right = JSON.stringify(canonicalDocument(reparsed.doc));
  return left === right ? { ok: true } : { ok: false };
}

function runOperation(
  input: string,
  indentSize: number,
  minify: boolean,
): XmlOperationResult {
  const parsed = parseXmlDocument(input);
  if (!parsed.ok) return parsed;

  try {
    const output = serializeDocument(
      parsed.doc,
      parsed.declaration,
      parsed.doctype,
      indentSize,
      minify,
    );

    if (output.trim() === "") {
      return { ok: false, issue: "unsafe" };
    }

    const verified = verifyRoundTrip(parsed.doc, parsed.doctype, output);
    if (!verified.ok) {
      return { ok: false, issue: "unsafe" };
    }

    return { ok: true, output };
  } catch (error) {
    if (error instanceof DepthLimitError) {
      return { ok: false, issue: "tooLarge" };
    }
    return { ok: false, issue: "unsafe" };
  }
}

/** Parse and validate XML without producing output. */
export function validateXml(input: string): XmlValidationResult {
  const parsed = parseXmlDocument(input);
  if (!parsed.ok) return parsed;
  return { ok: true };
}

/** Pretty-print XML with two or four spaces of indentation. */
export function formatXml(
  input: string,
  indentSize: number = XML_INDENT_TWO,
): XmlOperationResult {
  return runOperation(input, indentSize, false);
}

/** Remove formatting-only whitespace where it is safe to do so. */
export function minifyXml(input: string): XmlOperationResult {
  return runOperation(input, XML_INDENT_TWO, true);
}
