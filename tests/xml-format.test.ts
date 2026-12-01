import { describe, expect, it } from "vitest";
import {
  cleanParserDetail,
  escapeXmlAttribute,
  escapeXmlText,
  extractParserErrorPosition,
  extractXmlDeclaration,
  extractXmlDoctype,
  hasCustomEntityDeclaration,
  isWhitespaceOnly,
  XML_INDENT_FOUR,
  XML_INDENT_TWO,
  XML_MAX_DEPTH,
} from "../src/lib/xml-format";

describe("constants", () => {
  it("exposes the documented indentation and depth limits", () => {
    expect(XML_INDENT_TWO).toBe(2);
    expect(XML_INDENT_FOUR).toBe(4);
    expect(XML_MAX_DEPTH).toBe(2048);
  });
});

describe("isWhitespaceOnly", () => {
  it("recognises empty and whitespace-only strings", () => {
    expect(isWhitespaceOnly("")).toBe(true);
    expect(isWhitespaceOnly(" \t\r\n")).toBe(true);
    expect(isWhitespaceOnly("<a/>")).toBe(false);
  });
});

describe("extractXmlDeclaration", () => {
  it("captures a declaration at the start", () => {
    expect(extractXmlDeclaration('<?xml version="1.0"?><root/>')).toBe(
      '<?xml version="1.0"?>',
    );
    expect(
      extractXmlDeclaration(
        '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><root/>',
      ),
    ).toBe('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>');
  });

  it("allows a leading BOM", () => {
    expect(extractXmlDeclaration('\uFEFF<?xml version="1.0"?><r/>')).toBe(
      '<?xml version="1.0"?>',
    );
  });

  it("ignores documents without a declaration or with a different target", () => {
    expect(extractXmlDeclaration("<root/>")).toBeNull();
    expect(extractXmlDeclaration(' <?xml version="1.0"?><root/>')).toBeNull();
    expect(
      extractXmlDeclaration('<?xml-stylesheet href="a.xsl"?><root/>'),
    ).toBeNull();
  });

  it("returns null for an unterminated declaration", () => {
    expect(extractXmlDeclaration('<?xml version="1.0"')).toBeNull();
  });
});

describe("extractXmlDoctype", () => {
  it("captures a simple doctype", () => {
    expect(extractXmlDoctype("<!DOCTYPE root><root/>")).toBe("<!DOCTYPE root>");
  });

  it("captures internal subsets containing > characters", () => {
    const doctype =
      '<!DOCTYPE root [<!ELEMENT root (#PCDATA)><!ENTITY x "value">]>';
    expect(extractXmlDoctype(`${doctype}<root/>`)).toBe(doctype);
  });

  it("tracks quotes so > inside a public identifier does not end the scan", () => {
    const doctype =
      '<!DOCTYPE root PUBLIC "-//Example//DTD > Test//EN" "test.dtd">';
    expect(extractXmlDoctype(`${doctype}<root/>`)).toBe(doctype);
  });

  it("skips declarations, comments, and processing instructions before the doctype", () => {
    const doctype = "<!DOCTYPE root>";
    const prolog = `<?xml version="1.0"?><!-- note --><?pi data?>${doctype}`;
    expect(extractXmlDoctype(`${prolog}<root/>`)).toBe(doctype);
  });

  it("returns null when there is no doctype or it is unterminated", () => {
    expect(extractXmlDoctype("<root/>")).toBeNull();
    expect(extractXmlDoctype('<?xml version="1.0"?><root/>')).toBeNull();
    expect(extractXmlDoctype("<!DOCTYPE root [<!ELEMENT root (#PCDATA)>")).toBe(
      null,
    );
  });
});

describe("hasCustomEntityDeclaration", () => {
  it("detects general and parameter entity declarations", () => {
    expect(
      hasCustomEntityDeclaration('<!DOCTYPE r [<!ENTITY foo "bar">]>'),
    ).toBe(true);
    expect(
      hasCustomEntityDeclaration('<!DOCTYPE r [<!ENTITY % p "value">]>'),
    ).toBe(true);
  });

  it("ignores element declarations, comments, and quoted text", () => {
    expect(
      hasCustomEntityDeclaration("<!DOCTYPE r [<!ELEMENT r (#PCDATA)>]>"),
    ).toBe(false);
    expect(
      hasCustomEntityDeclaration('<!DOCTYPE r [<!-- <!ENTITY x "y"> -->]>'),
    ).toBe(false);
    expect(
      hasCustomEntityDeclaration('<!DOCTYPE r SYSTEM "a<!ENTITY>.dtd">'),
    ).toBe(false);
    expect(hasCustomEntityDeclaration(null)).toBe(false);
  });
});

describe("extractParserErrorPosition", () => {
  it("reads Chrome-style messages", () => {
    expect(
      extractParserErrorPosition(
        "This page contains the following errors: error on line 3 at column 17: Opening and ending tag mismatch",
      ),
    ).toEqual({ line: 3, column: 17 });
  });

  it("reads Firefox-style messages", () => {
    expect(
      extractParserErrorPosition(
        "XML Parsing Error: mismatched tag. Location: http://x/ Line Number 2, Column 9:",
      ),
    ).toEqual({ line: 2, column: 9 });
  });

  it("reads a line without a column", () => {
    expect(
      extractParserErrorPosition("XML Parsing Error: not well-formed (line 8)"),
    ).toEqual({ line: 8 });
  });

  it("returns an empty object when no position is present", () => {
    expect(extractParserErrorPosition("Invalid XML")).toEqual({});
  });
});

describe("cleanParserDetail", () => {
  it("strips Chrome boilerplate and keeps the specific message", () => {
    expect(
      cleanParserDetail(
        "This page contains the following errors: error on line 1 at column 17: Opening and ending tag mismatch: a line 1 and root Below is a rendering of the page up to the first error.",
      ),
    ).toBe("Opening and ending tag mismatch: a line 1 and root");
  });

  it("strips Firefox location and position boilerplate", () => {
    expect(
      cleanParserDetail(
        "XML Parsing Error: mismatched tag. Expected: </a>. Location: http://x/ Line Number 2, Column 9:",
      ),
    ).toBe("mismatched tag. Expected: </a>.");
  });

  it("returns an empty string for empty input", () => {
    expect(cleanParserDetail("")).toBe("");
  });

  it("caps very long detail", () => {
    const detail = cleanParserDetail("x".repeat(400));
    expect(detail.length).toBe(240);
    expect(detail.endsWith("…")).toBe(true);
  });
});

describe("escapeXmlText", () => {
  it("escapes markup characters and carriage returns", () => {
    expect(escapeXmlText("a & b < c > d")).toBe("a &amp; b &lt; c &gt; d");
    expect(escapeXmlText("line\r\nnext")).toBe("line&#13;\nnext");
  });

  it("leaves quotes and tabs unchanged in text", () => {
    expect(escapeXmlText('"quoted" \t')).toBe('"quoted" \t');
  });
});

describe("escapeXmlAttribute", () => {
  it("escapes quotes, markup, and whitespace that would normalize", () => {
    expect(escapeXmlAttribute('a & b < "c"')).toBe(
      "a &amp; b &lt; &quot;c&quot;",
    );
    expect(escapeXmlAttribute("a\tb\nc\rd")).toBe("a&#9;b&#10;c&#13;d");
  });

  it("does not require escaping apostrophes in double-quoted attributes", () => {
    expect(escapeXmlAttribute("don't")).toBe("don't");
  });
});
