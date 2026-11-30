/*
 * Pure text statistics for the Character Counter.
 *
 * Counting rules:
 * - Characters are Unicode code points, not UTF-16 code units and not
 *   grapheme clusters. An emoji built from several code points counts each
 *   one; a precomposed accented letter counts one, while a decomposed letter
 *   plus combining mark counts two.
 * - Characters excluding spaces removes every Unicode White_Space code point
 *   (spaces, tabs, line breaks, non-breaking spaces).
 * - Words use Intl.Segmenter word granularity and count only word-like
 *   segments, so letters, marks, and numbers count while punctuation and
 *   emoji do not. A Unicode-regex fallback covers environments without
 *   Intl.Segmenter.
 * - Sentences use Intl.Segmenter sentence granularity and count segments that
 *   contain at least one letter, mark, or number. The fallback mirrors the
 *   Word Counter's terminal-based rules. Abbreviations such as "Dr." may be
 *   treated as sentence ends because segmentation follows ICU rules.
 * - Paragraphs are non-empty text blocks separated by one or more blank
 *   lines. A block counts when it contains any non-whitespace character.
 * - Lines are logical lines delimited by LF, CRLF, or CR. An empty editor has
 *   zero lines; a trailing line break creates a final empty line, so "a\n"
 *   is two lines. This makes every explicitly entered line break visible.
 * - Reading time assumes 200 words per minute, rounds up to the next whole
 *   minute, and shows a minimum of one minute for any non-whitespace text.
 *
 * The module never normalizes the caller's text: line-ending normalization is
 * local to paragraph counting, and copy behavior reads the original string.
 * It does not touch the network, the DOM, or browser storage.
 */

export const READING_WORDS_PER_MINUTE = 200;

export interface CharacterStatistics {
  /** Unicode code points in the full text, including whitespace. */
  characters: number;
  /** Code points that are not Unicode whitespace. */
  charactersNoSpaces: number;
  words: number;
  sentences: number;
  paragraphs: number;
  /** Logical lines; zero only for an empty string. */
  lines: number;
  /** Whole minutes, minimum one for non-whitespace text. */
  readingMinutes: number;
}

const WHITESPACE_PATTERN = /\p{White_Space}/u;
const WORD_LIKE_PATTERN = /[\p{L}\p{M}\p{N}]/u;

/*
 * Fallback word rule: runs of letters, marks, and numbers, keeping internal
 * apostrophes and numeric decimal/thousands separators. Hyphens split words.
 */
const FALLBACK_WORD_PATTERN =
  /[\p{L}\p{M}\p{N}]+(?:['’][\p{L}\p{M}\p{N}]+)*(?:[.,][\p{N}]+)*/gu;

/* Common sentence terminals across Latin, Hispanic, Indic, and CJK text. */
const FALLBACK_SENTENCE_TERMINAL_PATTERN =
  /(?:[.!?…।॥۔]+["'”’»)\]]*(?=\s|$)|[。！？]+["'”’»)\]]*)/gu;

function createSegmenter(
  granularity: "word" | "sentence",
): Intl.Segmenter | null {
  try {
    if (typeof Intl === "undefined" || !("Segmenter" in Intl)) return null;
    return new Intl.Segmenter("en", { granularity });
  } catch {
    return null;
  }
}

const wordSegmenter = createSegmenter("word");
const sentenceSegmenter = createSegmenter("sentence");

/** Count Unicode code points; surrogate pairs count once. */
export function countCodePoints(value: string): number {
  let count = 0;
  for (const _character of value) count += 1;
  return count;
}

/** Count code points that are not Unicode whitespace. */
export function countCodePointsWithoutWhitespace(value: string): number {
  let count = 0;
  for (const character of value) {
    if (!WHITESPACE_PATTERN.test(character)) count += 1;
  }
  return count;
}

/** Unicode-regex word count used when Intl.Segmenter is unavailable. */
export function fallbackWordCount(value: string): number {
  return value.match(FALLBACK_WORD_PATTERN)?.length ?? 0;
}

/** Count word-like segments with Intl.Segmenter, or fall back to the regex. */
export function countWords(value: string): number {
  if (!wordSegmenter) return fallbackWordCount(value);
  let count = 0;
  for (const segment of wordSegmenter.segment(value)) {
    if (segment.isWordLike) count += 1;
  }
  return count;
}

/** Terminal-based sentence count used when Intl.Segmenter is unavailable. */
export function fallbackSentenceCount(value: string): number {
  const flattened = value.replace(/\s+/gu, " ");
  const marked = flattened.replace(FALLBACK_SENTENCE_TERMINAL_PATTERN, "$&\n");
  return marked.split("\n").filter((part) => WORD_LIKE_PATTERN.test(part))
    .length;
}

/** Count sentences that contain at least one letter, mark, or number. */
export function countSentences(value: string): number {
  if (!sentenceSegmenter) return fallbackSentenceCount(value);
  let count = 0;
  for (const segment of sentenceSegmenter.segment(value)) {
    if (WORD_LIKE_PATTERN.test(segment.segment)) count += 1;
  }
  return count;
}

/** Non-empty blocks separated by one or more blank lines. */
export function countParagraphs(value: string): number {
  const normalized = value.replace(/\r\n?/g, "\n");
  return normalized
    .split(/\n[^\S\n]*\n(?:[^\S\n]*\n)*/)
    .filter((block) => block.trim() !== "").length;
}

/** Logical lines; an empty string is zero, a trailing break adds a line. */
export function countLines(value: string): number {
  if (value === "") return 0;
  return value.split(/\r\n|\r|\n/).length;
}

/** Whole reading minutes; zero for blank text, otherwise at least one. */
export function readingMinutes(words: number, hasText: boolean): number {
  if (!hasText) return 0;
  return Math.max(1, Math.ceil(words / READING_WORDS_PER_MINUTE));
}

/** All Character Counter metrics for one string. */
export function countCharacterText(value: string): CharacterStatistics {
  const hasText = value.trim() !== "";
  const words = countWords(value);
  return {
    characters: countCodePoints(value),
    charactersNoSpaces: countCodePointsWithoutWhitespace(value),
    words,
    sentences: countSentences(value),
    paragraphs: countParagraphs(value),
    lines: countLines(value),
    readingMinutes: readingMinutes(words, hasText),
  };
}
