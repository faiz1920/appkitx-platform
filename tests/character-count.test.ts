import { describe, expect, it } from "vitest";
import {
  countCharacterText,
  countCodePoints,
  countCodePointsWithoutWhitespace,
  countLines,
  countParagraphs,
  countSentences,
  countWords,
  fallbackSentenceCount,
  fallbackWordCount,
  readingMinutes,
  READING_WORDS_PER_MINUTE,
} from "../src/lib/character-count";

describe("characters", () => {
  it("returns zero for empty input", () => {
    expect(countCodePoints("")).toBe(0);
    expect(countCodePointsWithoutWhitespace("")).toBe(0);
  });

  it("counts single characters, spaces, and tabs", () => {
    expect(countCodePoints("a")).toBe(1);
    expect(countCodePoints("a b")).toBe(3);
    expect(countCodePoints("a\tb")).toBe(3);
    expect(countCodePointsWithoutWhitespace("a b")).toBe(2);
    expect(countCodePointsWithoutWhitespace("a\tb\nc")).toBe(3);
  });

  it("counts Unicode code points rather than UTF-16 code units", () => {
    expect(countCodePoints("😀")).toBe(1);
    expect("😀".length).toBe(2);
    /* A family emoji is five code points: man, ZWJ, woman, ZWJ, girl. */
    expect(countCodePoints("👨‍👩‍👧")).toBe(5);
    /* A flag is two regional-indicator code points. */
    expect(countCodePoints("🇪🇸")).toBe(2);
  });

  it("counts precomposed and decomposed accents differently", () => {
    expect(countCodePoints("é")).toBe(1);
    expect(countCodePoints("e\u0301")).toBe(2);
    expect(countCodePointsWithoutWhitespace("e\u0301")).toBe(2);
  });

  it("excludes every whitespace code point, including line breaks", () => {
    expect(countCodePointsWithoutWhitespace(" \t\r\n\u00a0")).toBe(0);
    expect(countCodePointsWithoutWhitespace("á é")).toBe(2);
  });
});

describe("words", () => {
  it("counts Unicode words and ignores punctuation and emoji", () => {
    expect(countWords("Hello, world!")).toBe(2);
    expect(countWords("¿Cómo estás?")).toBe(2);
    expect(countWords("Hello, 世界!")).toBe(2);
    expect(countWords("👋")).toBe(0);
    expect(countWords("...")).toBe(0);
  });

  it("keeps apostrophes and numeric separators inside words", () => {
    expect(countWords("don't")).toBe(1);
    expect(countWords("3.14")).toBe(1);
    expect(countWords("1,000")).toBe(1);
  });

  it("counts a mixed-language line", () => {
    expect(countWords("Hello, 世界! ¿Cómo estás? 123")).toBe(5);
  });

  it("falls back to a Unicode-aware word regex", () => {
    expect(fallbackWordCount("Hello, world!")).toBe(2);
    expect(fallbackWordCount("¿Cómo estás?")).toBe(2);
    expect(fallbackWordCount("Hello, 世界!")).toBe(2);
    expect(fallbackWordCount("👋 ...")).toBe(0);
    expect(fallbackWordCount("don't 3.14")).toBe(2);
  });
});

describe("sentences", () => {
  it("returns zero for empty or punctuation-only text", () => {
    expect(countSentences("")).toBe(0);
    expect(countSentences("...")).toBe(0);
    expect(countSentences(" \n ")).toBe(0);
  });

  it("counts common Latin, Hispanic, and CJK endings", () => {
    expect(countSentences("One. Two! Three?")).toBe(3);
    expect(countSentences("Hello")).toBe(1);
    expect(countSentences("¿Cómo estás? Bien.")).toBe(2);
    expect(countSentences("Hello. 你好。¿Qué tal?")).toBe(3);
  });

  it("uses the terminal-based fallback consistently for simple text", () => {
    expect(fallbackSentenceCount("One. Two! Three?")).toBe(3);
    expect(fallbackSentenceCount("Hello")).toBe(1);
    expect(fallbackSentenceCount("...")).toBe(0);
    expect(fallbackSentenceCount("¿Cómo estás? Bien.")).toBe(2);
  });
});

describe("paragraphs", () => {
  it("returns zero for empty and blank-only text", () => {
    expect(countParagraphs("")).toBe(0);
    expect(countParagraphs("\n\n")).toBe(0);
    expect(countParagraphs("   \n \n ")).toBe(0);
  });

  it("keeps single line breaks inside a paragraph", () => {
    expect(countParagraphs("first line\nsecond line")).toBe(1);
  });

  it("splits on one or more blank lines", () => {
    expect(countParagraphs("first\n\nsecond")).toBe(2);
    expect(countParagraphs("first\n \nsecond")).toBe(2);
    expect(countParagraphs("first\n\n\n\nsecond")).toBe(2);
    expect(countParagraphs("a\r\n\r\nb")).toBe(2);
  });

  it("counts blocks with punctuation or emoji as non-empty", () => {
    expect(countParagraphs("...\n\n👋")).toBe(2);
  });
});

describe("lines", () => {
  it("returns zero only for an empty string", () => {
    expect(countLines("")).toBe(0);
    expect(countLines("a")).toBe(1);
    expect(countLines(" ")).toBe(1);
  });

  it("counts LF, CRLF, and CR breaks", () => {
    expect(countLines("a\nb")).toBe(2);
    expect(countLines("a\r\nb")).toBe(2);
    expect(countLines("a\rb")).toBe(2);
  });

  it("counts explicitly entered trailing and blank lines", () => {
    expect(countLines("a\n")).toBe(2);
    expect(countLines("\n")).toBe(2);
    expect(countLines("a\n\nb")).toBe(3);
    expect(countLines("a\r\n\r\nb")).toBe(3);
  });
});

describe("reading time", () => {
  it("uses 200 words per minute and rounds up", () => {
    expect(READING_WORDS_PER_MINUTE).toBe(200);
    expect(readingMinutes(1, true)).toBe(1);
    expect(readingMinutes(200, true)).toBe(1);
    expect(readingMinutes(201, true)).toBe(2);
    expect(readingMinutes(400, true)).toBe(2);
    expect(readingMinutes(401, true)).toBe(3);
  });

  it("shows a one-minute minimum for non-whitespace text", () => {
    expect(readingMinutes(0, true)).toBe(1);
  });

  it("returns zero for empty or whitespace-only text", () => {
    expect(readingMinutes(0, false)).toBe(0);
  });
});

describe("countCharacterText", () => {
  it("returns all-zero metrics for an empty editor", () => {
    expect(countCharacterText("")).toEqual({
      characters: 0,
      charactersNoSpaces: 0,
      words: 0,
      sentences: 0,
      paragraphs: 0,
      lines: 0,
      readingMinutes: 0,
    });
  });

  it("counts whitespace-only text without inventing words", () => {
    const stats = countCharacterText(" \t\n");
    expect(stats.characters).toBe(3);
    expect(stats.charactersNoSpaces).toBe(0);
    expect(stats.words).toBe(0);
    expect(stats.sentences).toBe(0);
    expect(stats.paragraphs).toBe(0);
    expect(stats.lines).toBe(2);
    expect(stats.readingMinutes).toBe(0);
  });

  it("counts a representative mixed-language document", () => {
    const text =
      "Hello, 世界! ¿Cómo estás?\n\nSecond paragraph with 123 and emoji 😀.";
    const stats = countCharacterText(text);
    expect(stats.words).toBe(10);
    expect(stats.sentences).toBe(3);
    expect(stats.paragraphs).toBe(2);
    expect(stats.lines).toBe(3);
    expect(stats.readingMinutes).toBe(1);
    expect(stats.characters).toBeGreaterThan(stats.charactersNoSpaces);
  });

  it("preserves CRLF in character counts while treating it as one break", () => {
    const stats = countCharacterText("a\r\nb");
    expect(stats.characters).toBe(4);
    expect(stats.charactersNoSpaces).toBe(2);
    expect(stats.lines).toBe(2);
    expect(stats.paragraphs).toBe(1);
  });
});
