import type { ToolCategory } from "../lib/tools";
import type { Mode } from "../lib/percentage";
import type {
  AreaUnit,
  LengthUnit,
  TemperatureUnit,
  UnitCategory,
  VolumeUnit,
  WeightUnit,
} from "../lib/unit-convert";
import type { TermUnit } from "../lib/loan";
import type { TenureUnit } from "../lib/emi";
import type {
  CompoundingFrequency,
  ContributionTiming,
  DurationUnit,
} from "../lib/compound-interest";
import type { SpeedUnit } from "../lib/speed";
import type { RetirementMode } from "../lib/retirement";
import type { CuratedTimeZone } from "../lib/time-zone";
import type {
  QrContentType,
  QrIssueCode,
  QrWifiSecurity,
} from "../lib/qr-payload";
import type { QrEccLevel, QrSizePreset } from "../lib/qr-options";
import type { HashAlgorithm } from "../lib/hash";
import type { BmiCategory, BmiUnitSystem } from "../lib/bmi";
import type { CgpaMode } from "../lib/cgpa";
import type { CaseMode } from "../lib/case-convert";
import type {
  AngleMode,
  ScientificControlKey,
  ScientificFunctionKey,
  ScientificIssue,
} from "../lib/scientific";
import type { ColorPaletteSlot, ColorVisionType } from "../lib/color";
import type { ImageOutputFormat } from "../lib/image-tools";
import type { ActivityLevel, CalorieSex } from "../lib/calorie";
import type { SleepMode } from "../lib/sleep";
import type { PasswordStrength } from "../lib/password";
import type { FuelPriceUnit } from "../lib/fuel-cost";
import type { ElectricityPowerUnit } from "../lib/electricity-cost";

/*
 * Shared dictionary contract for every registered locale (audit M1, extended
 * by the M4 Spanish pilot).
 *
 * - Leaf values are plain strings. Containers are objects or readonly arrays
 *   of strings (search keywords, prose paragraphs and list items), so every
 *   dictionary stays JSON-serializable and client scripts can receive their
 *   strings through data attributes.
 * - Composed strings use {token} placeholders filled by
 *   src/i18n/interpolate.ts.
 * - Prose strings may mark inline code with backticks; ProseText splits them
 *   into text and <code> nodes (src/i18n/prose.ts).
 * - A locale's dictionary is typed as Dictionary, so the compiler rejects a
 *   missing or unknown key instead of silently falling back to English.
 */

/** BaseLayout defaults and page chrome shared by every page. */
export interface LayoutStrings {
  defaultTitle: string;
  defaultDescription: string;
  /** Alt text for the shared social preview image. */
  socialImageAlt: string;
  skipToContent: string;
}

/** Global navigation (GlobalNav). */
export interface NavStrings {
  ariaLabel: string;
  tools: string;
  categories: string;
  guides: string;
  about: string;
  searchLabel: string;
  searchShortcut: string;
  menuAriaLabel: string;
}

/** Language switcher (LanguageSwitcher). */
export interface LanguageStrings {
  /** Visible summary label, e.g. "Language". */
  label: string;
  /** Panel landmark label. */
  ariaLabel: string;
  /**
   * Caption shown for a locale whose translation has not been reviewed.
   * Written in that locale and rendered only while its provenance is
   * "provisional".
   */
  provisional: string;
}

/**
 * Footer columns and legal row. Tool and category labels are derived from
 * their canonical sources (the tool dictionaries and the category map);
 * only column headings and the placeholder tools that live on the homepage
 * remain here.
 */
export interface FooterStrings {
  columns: {
    tools: {
      heading: string;
    };
    categories: {
      heading: string;
    };
    company: {
      heading: string;
      about: string;
      contact: string;
    };
    legal: {
      heading: string;
      privacy: string;
      terms: string;
      affiliateDisclosure: string;
    };
  };
  /** Link from the Tools column to the English-only hardware guides. */
  guides: string;
  copyright: string;
}

/** Search palette (SearchPalette) and page search forms. */
export interface SearchStrings {
  /** "Search tools" — dialog aria-label, nav trigger, and field labels. */
  label: string;
  /** Palette input placeholder. */
  placeholder: string;
  /** Full-width page search placeholder (homepage, 404). */
  pagePlaceholder: string;
  escapeKey: string;
  /** Results listbox aria-label. */
  resultsLabel: string;
  /** Empty-state message template; token: {query}. */
  noResults: string;
  /** Screen-reader status with no matches; token: {query}. */
  noResultsStatus: string;
  /** Empty-state suggestion before the link. */
  suggestion: string;
  /** Empty-state link text after the suggestion. */
  browseAll: string;
  /** Screen-reader result count, singular; token: {count}. */
  countOne: string;
  /** Screen-reader result count, plural; token: {count}. */
  countMany: string;
}

/** 404 page. */
export interface NotFoundStrings {
  title: string;
  metaDescription: string;
  heading: string;
  body: string;
  goHome: string;
}

/** Homepage hero, category rail, and tool grid (HomeView). */
export interface HomeStrings {
  heroTitle: string;
  heroSubline: string;
  /** Short privacy line below the hero subline. */
  heroPrivacy: string;
  /** Overline label above the category chip rail. */
  browseByCategory: string;
  /** Heading above the featured student calculator band. */
  studentHeading: string;
  /** One-line description of the student calculator band. */
  studentSubline: string;
  /** Heading above the tool grid. */
  exploreHeading: string;
}

/** Landing-page copy for one published category (CategoryView). */
export interface CategoryPageStrings {
  /** Browser and Open Graph title, including the brand. */
  title: string;
  metaDescription: string;
  /** Section heading above the category's tool grid. */
  toolsHeading: string;
  /** Short, category-specific intro paragraphs (never template boilerplate). */
  intro: readonly string[];
}

/** One taxonomy category: its visible name plus optional landing-page copy. */
export interface CategoryStrings {
  name: string;
  /**
   * Landing-page copy. Required for every published category (at least
   * CATEGORY_PAGE_MIN_TOOLS registered tools) in every locale — enforced by
   * the category tests and by CategoryView's build-time guard. Categories
   * without a published page omit it.
   */
  page?: CategoryPageStrings;
}

/** Category landing page chrome (CategoryView). */
export interface CategoryLayoutStrings {
  breadcrumbLabel: string;
}

/** Tool page chrome (ToolLayout). */
export interface ToolLayoutStrings {
  breadcrumbLabel: string;
  breadcrumbHome: string;
  relatedTools: string;
  /** Link from Related tools to the tool's category landing page. */
  seeAll: string;
}

/** Tool card (ToolCard). */
export interface ToolCardStrings {
  openTool: string;
  comingSoon: string;
}

/** Interface strings shared by calculator tools. */
export interface CalculatorStrings {
  calculate: string;
  reset: string;
  resultLabel: string;
  resultsPlaceholder: string;
  formulaLabel: string;
  invalidNumber: string;
  /** Shown when separators cannot be interpreted without guessing. */
  ambiguousNumber: string;
  copyResult: string;
  copied: string;
  copyFailed: string;
  shareResult: string;
}

/** One percentage-calculator mode: option label plus input A/B strings. */
export interface PercentageModeStrings {
  optionLabel: string;
  labelA: string;
  hintA: string;
  labelB: string;
  hintB: string;
}

/** Result captions for the percentage calculator; token: {from}. */
export interface PercentageCaptionsStrings {
  /** Tokens: {percent}, {value}. */
  percentOf: string;
  /** Tokens: {part}, {whole}. */
  whatPercent: string;
  /** Tokens: {from}, {to}. */
  noChange: string;
  /** Tokens: {from}, {to}. */
  change: string;
  divideByZero: string;
  changeFromZero: string;
  changeFromNegative: string;
}

/** Formula display templates for a tool. */
export interface FormulaStrings {
  /** Unsubstituted template shown before any calculation. */
  template: string;
  /**
   * Result line template. Tokens: {a}, {b} (entered values, in order) and
   * {result} — formatted with the locale's number conventions.
   */
  describe: string;
}

/**
 * Display templates for a calculated result; token: {value} (formatted).
 * Separate templates per meaning so locales can reorder words and spacing
 * (for example "25% increase" vs "25 % de aumento"); never concatenated.
 */
export interface ResultStrings {
  /** Plain number, no unit. */
  plain: string;
  /** Bare percentage (the "what percent" mode). */
  percent: string;
  /** Positive percentage change. */
  increase: string;
  /** Negative percentage change; {value} is the absolute value. */
  decrease: string;
  /** Exactly zero percent change. */
  zero: string;
}

/** One prose section on a tool page (ToolLayout explanation area). */
export interface ProseSectionStrings {
  heading: string;
  /** Body paragraphs; inline code marked with backticks. */
  paragraphs?: readonly string[];
  /** List items rendered as a <ul>; inline code marked with backticks. */
  items?: readonly string[];
}

/** Category label and short explanation for one adult BMI range. */
export interface BmiCategoryCopyStrings {
  label: string;
  explanation: string;
}

/** BMI Calculator page labels and interface strings. */
export interface BmiCalculatorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  unitLegend: string;
  units: Record<BmiUnitSystem, string>;
  unitHint: string;
  /** Unit-switch confirmation after converting complete measurements. */
  unitConverted: string;
  /** Unit-switch notice after clearing incomplete or invalid measurements. */
  unitReset: string;
  metricWeightLabel: string;
  metricHeightLabel: string;
  imperialWeightLabel: string;
  feetLabel: string;
  inchesLabel: string;
  metricWeightPlaceholder: string;
  metricHeightPlaceholder: string;
  imperialWeightPlaceholder: string;
  feetPlaceholder: string;
  inchesPlaceholder: string;
  inputHint: string;
  imperialHint: string;
  calculate: string;
  reset: string;
  resultLabel: string;
  /** Unit shown beside the numeric result, e.g. "BMI" or "IMC". */
  resultUnit: string;
  emptyTitle: string;
  emptyHint: string;
  categories: Record<BmiCategory, BmiCategoryCopyStrings>;
  disclaimerTitle: string;
  disclaimerBody: string;
  errors: {
    weightRequired: string;
    weightInvalid: string;
    weightRangeMetric: string;
    weightRangeImperial: string;
    heightRequired: string;
    heightInvalid: string;
    heightRangeMetric: string;
    feetRequired: string;
    feetInvalid: string;
    inchesRequired: string;
    inchesInvalid: string;
    inchesRange: string;
    heightRangeImperial: string;
    invalidNumber: string;
  };
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** Attendance Percentage Calculator page labels and interface strings. */
export interface AttendanceCalculatorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  attendedLabel: string;
  attendedHint: string;
  totalLabel: string;
  totalHint: string;
  targetLabel: string;
  targetHint: string;
  targetPlaceholder: string;
  currentLabel: string;
  canMissLabel: string;
  mustAttendLabel: string;
  /** Shown when a 100% target can no longer be reached. */
  unreachableValue: string;
  /** Tokens: {target}, {count}, {classWord}. */
  summaryCanMiss: string;
  /** Token: {target}. */
  summaryNoMiss: string;
  /** Tokens: {target}, {count}, {classWord}. */
  summaryRecover: string;
  summaryUnreachable: string;
  classOne: string;
  classMany: string;
  privacyTitle: string;
  privacyBody: string;
  errors: {
    attendedRequired: string;
    attendedInvalid: string;
    attendedRange: string;
    totalRequired: string;
    totalInvalid: string;
    totalRange: string;
    targetRequired: string;
    targetInvalid: string;
    targetRange: string;
    attendedExceedsTotal: string;
  };
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** Marks Percentage Calculator page labels and interface strings. */
export interface MarksCalculatorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  modeLegend: string;
  overallOption: string;
  subjectsOption: string;
  obtainedLabel: string;
  obtainedHint: string;
  maxLabel: string;
  maxHint: string;
  /** Token: {count} — the subject limit. */
  subjectsHint: string;
  /** Token: {count} — the one-based subject number. */
  subjectLabel: string;
  subjectObtainedLabel: string;
  subjectMaxLabel: string;
  addSubject: string;
  /** Token: {count} — the one-based subject number. */
  removeSubject: string;
  resultLabel: string;
  obtainedTotalLabel: string;
  maxTotalLabel: string;
  /** Tokens: {obtained}, {max}, {percentage}. */
  summary: string;
  privacyTitle: string;
  privacyBody: string;
  errors: {
    obtainedRequired: string;
    obtainedInvalid: string;
    obtainedRange: string;
    maxRequired: string;
    maxInvalid: string;
    maxRange: string;
    obtainedExceedsMax: string;
    subjectRequired: string;
    tooManySubjects: string;
  };
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** One CGPA-calculator mode: option label plus the value input copy. */
export interface CgpaModeStrings {
  optionLabel: string;
  valueLabel: string;
  valueHint: string;
}

/** CGPA to Percentage Calculator page labels and interface strings. */
export interface CgpaCalculatorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  modeLegend: string;
  modes: Record<CgpaMode, CgpaModeStrings>;
  multiplierLabel: string;
  multiplierHint: string;
  multiplierPlaceholder: string;
  unitPercentage: string;
  unitCgpa: string;
  /** Tokens: {value}, {multiplier}. */
  captionCgpaToPercentage: string;
  /** Tokens: {value}, {multiplier}. */
  captionPercentageToCgpa: string;
  /** Unsubstituted formula line per mode. */
  formulas: Record<CgpaMode, string>;
  errors: {
    valueRequired: string;
    valueInvalid: string;
    valueRange: string;
    multiplierRequired: string;
    multiplierInvalid: string;
    multiplierRange: string;
  };
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** GPA Calculator page labels and interface strings. */
export interface GpaCalculatorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  coursesHeading: string;
  courseLimit: string;
  emptyRowsHint: string;
  addCourse: string;
  /** Token: {index}. */
  removeCourse: string;
  /** Token: {index}. */
  courseNameLabel: string;
  courseNamePlaceholder: string;
  /** Token: {index}. */
  creditsLabel: string;
  creditsPlaceholder: string;
  /** Token: {index}. */
  gradeLabel: string;
  gradePlaceholder: string;
  /** Token: {points}. */
  gradePoints: string;
  calculate: string;
  reset: string;
  activeScaleLabel: string;
  /** Tokens: {name}, {max}. */
  activeScaleDisplay: string;
  defaultScaleName: string;
  defaultScaleNote: string;
  scaleEditorSummary: string;
  scaleNameLabel: string;
  scaleNamePlaceholder: string;
  scaleMaxLabel: string;
  scaleMaxHint: string;
  scaleGradesLabel: string;
  /** Token: {index}. */
  scaleGradeLabel: string;
  /** Token: {index}. */
  scalePointsLabel: string;
  addGrade: string;
  /** Token: {index}. */
  removeGrade: string;
  applyScale: string;
  resetScale: string;
  scaleApplied: string;
  scaleAppliedInvalidated: string;
  scaleReset: string;
  scaleResetInvalidated: string;
  resultLabel: string;
  gpaUnit: string;
  totalCreditsLabel: string;
  coursesIncludedLabel: string;
  scaleUsedLabel: string;
  /** Token: {count}. */
  courseCountOne: string;
  /** Token: {count}. */
  courseCountMany: string;
  emptyTitle: string;
  emptyHint: string;
  privacyTitle: string;
  privacyBody: string;
  errors: {
    noCourses: string;
    creditsRequired: string;
    creditsInvalid: string;
    creditsRange: string;
    gradeRequired: string;
    gradeUnknown: string;
    gradeInvalidated: string;
    scaleNameRequired: string;
    scaleMaxInvalid: string;
    scaleMaxRange: string;
    noGrades: string;
    scaleGradeRequired: string;
    scaleGradeDuplicate: string;
    scalePointsInvalid: string;
    /** Token: {max}. */
    scalePointsRange: string;
  };
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** SGPA Calculator page labels and interface strings (same shape as GPA). */
export type SgpaCalculatorToolStrings = GpaCalculatorToolStrings;

/** Percentage Calculator page labels and interface strings. */
export interface PercentageToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  modeLegend: string;
  modes: Record<Mode, PercentageModeStrings>;
  /** Result value when the operation is undefined. */
  undefinedResult: string;
  captions: PercentageCaptionsStrings;
  /** Unsubstituted template and result line per mode. */
  formulas: Record<Mode, FormulaStrings>;
  results: ResultStrings;
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** Discount Calculator page labels and interface strings. */
export interface DiscountToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  priceLabel: string;
  priceHint: string;
  percentLabel: string;
  percentHint: string;
  finalPriceLabel: string;
  savingsLabel: string;
  errors: {
    negativePrice: string;
    percentRange: string;
  };
  /** Result caption template; tokens: {percent}, {price}. */
  caption: string;
  /** Clipboard text template; tokens: {price}, {savings}. */
  copyText: string;
  /** Unsubstituted template and result line. */
  formulas: FormulaStrings;
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** Tip Calculator page labels and interface strings. */
export interface TipCalculatorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  billLabel: string;
  billHint: string;
  tipLabel: string;
  tipHint: string;
  presetsLabel: string;
  /** Preset button label; token: {percent}. */
  presetLabel: string;
  peopleLabel: string;
  peopleHint: string;
  /** Most prominent result label when the bill is split. */
  resultLabel: string;
  /** Most prominent result label when one person pays. */
  resultSingleLabel: string;
  /** Result caption when split; token: {count}. */
  resultCaption: string;
  resultSingleCaption: string;
  emptyCaption: string;
  breakdownHeading: string;
  billRow: string;
  /** Tip row label; token: {percent}. */
  tipRow: string;
  totalRow: string;
  peopleRow: string;
  roundingNote: string;
  privacyTitle: string;
  privacyBody: string;
  errors: {
    billRequired: string;
    billNegative: string;
    tipRequired: string;
    tipNegative: string;
    peopleRequired: string;
    peopleInvalid: string;
    peopleFractional: string;
    peopleRange: string;
    peopleTooLarge: string;
    tooLarge: string;
  };
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** Loan Calculator page labels and interface strings. */
export interface LoanCalculatorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  amountLabel: string;
  amountHint: string;
  rateLabel: string;
  rateHint: string;
  termLabel: string;
  termHint: string;
  /** Label for the years/months select beside the term field. */
  termUnitLabel: string;
  /** Option labels for the term unit select. */
  termUnits: Record<TermUnit, string>;
  monthlyLabel: string;
  interestLabel: string;
  totalLabel: string;
  errors: {
    amount: string;
    rate: string;
    term: string;
  };
  /** Result caption template; tokens: {amount}, {rate}, {months}. */
  caption: string;
  /** Clipboard text template; tokens: {monthly}, {interest}, {total}. */
  copyText: string;
  /** Unsubstituted template and derived monthly-rate line. */
  formulas: {
    template: string;
    /** Tokens: {rate}, {monthlyRate}. */
    describe: string;
  };
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** Unit Converter page labels and interface strings. */
export interface UnitConverterToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  categoryLegend: string;
  /** Option labels for the conversion category control. */
  categories: Record<UnitCategory, string>;
  /**
   * Localized unit names, keyed by the registry ids in
   * src/lib/unit-convert.ts. Symbols are appended by the component.
   */
  units: {
    length: Record<LengthUnit, string>;
    weight: Record<WeightUnit, string>;
    temperature: Record<TemperatureUnit, string>;
    area: Record<AreaUnit, string>;
    volume: Record<VolumeUnit, string>;
  };
  valueLabel: string;
  valueHint: string;
  fromLabel: string;
  toLabel: string;
  errors: {
    belowAbsoluteZero: string;
  };
  /** Conversion line template; tokens: {value}, {from}, {result}, {to}. */
  caption: string;
  /** Clipboard text template; tokens: {value}, {from}, {result}, {to}. */
  copyText: string;
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** Speed Converter page labels and interface strings. */
export interface SpeedConverterToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  /**
   * Localized unit names, keyed by the registry ids in
   * src/lib/speed.ts. Symbols are appended by the component.
   */
  units: Record<SpeedUnit, string>;
  valueLabel: string;
  valueHint: string;
  fromLabel: string;
  toLabel: string;
  /** Conversion line template; tokens: {value}, {from}, {result}, {to}. */
  caption: string;
  /** Clipboard text template; tokens: {value}, {from}, {result}, {to}. */
  copyText: string;
  /** Shown when a finite input converts outside the finite numeric range. */
  resultOverflow: string;
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** One Base64 Encoder mode: pane labels, hint, and the action button label. */
export interface Base64ModeStrings {
  optionLabel: string;
  inputLabel: string;
  inputHint: string;
  outputLabel: string;
  action: string;
}

/** Base64 Encoder page labels and interface strings. */
export interface Base64ToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  modeLegend: string;
  modes: {
    encode: Base64ModeStrings;
    decode: Base64ModeStrings;
  };
  clear: string;
  errors: {
    emptyEncode: string;
    emptyDecode: string;
    invalid: string;
  };
  /** Status line templates; token: {count}. */
  statusIn: string;
  statusOut: string;
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** One JSON Formatter mode: option label and the action button label. */
export interface JsonModeStrings {
  optionLabel: string;
  action: string;
}

/** JSON Formatter page labels and interface strings. */
export interface JsonFormatterToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  modeLegend: string;
  modes: {
    format: JsonModeStrings;
    minify: JsonModeStrings;
  };
  inputLabel: string;
  inputHint: string;
  outputLabel: string;
  clear: string;
  errors: {
    empty: string;
    invalid: string;
    /** Positioned parse error; tokens: {line}, {column}. */
    invalidAt: string;
  };
  /** Status line templates and validity labels; tokens: {count}. */
  statusIn: string;
  statusOut: string;
  statusValid: string;
  statusInvalid: string;
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** XML Formatter page labels and interface strings. */
export interface XmlFormatterToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  inputLabel: string;
  inputPlaceholder: string;
  inputHint: string;
  outputLabel: string;
  outputPlaceholder: string;
  indentLabel: string;
  indentTwo: string;
  indentFour: string;
  format: string;
  minify: string;
  validate: string;
  loadExample: string;
  copyOutput: string;
  clear: string;
  /** Result status; token: {count}. */
  statusFormatted: string;
  /** Result status; token: {count}. */
  statusMinified: string;
  /** Validation status; token: {count}. */
  statusValid: string;
  statusExample: string;
  copySuccess: string;
  copyFailure: string;
  errorDetailLabel: string;
  errors: {
    empty: string;
    invalid: string;
    /** Positioned parse error; tokens: {line}, {column}. */
    invalidAt: string;
    /** Parse error with a line but no column; token: {line}. */
    invalidAtLine: string;
    unsafe: string;
    tooLarge: string;
    entity: string;
  };
  /** Example document loaded by the example action. */
  exampleXml: string;
  privacyTitle: string;
  privacyBody: string;
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** Shared labels for one QR input field. */
export interface QrFieldStrings {
  label: string;
  hint: string;
  placeholder: string;
}

/** QR Code Generator page labels and interface strings. */
export interface QrCodeGeneratorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  contentTypeLabel: string;
  contentTypes: Record<QrContentType, string>;
  fields: {
    url: QrFieldStrings;
    text: QrFieldStrings;
    email: QrFieldStrings;
    phone: QrFieldStrings;
    sms: {
      phone: QrFieldStrings;
      message: QrFieldStrings;
    };
    wifi: {
      ssid: QrFieldStrings;
      password: QrFieldStrings;
      passwordShow: string;
      passwordHide: string;
      securityLabel: string;
      securityHint: string;
      securityOptions: Record<QrWifiSecurity, string>;
      hiddenLabel: string;
      hiddenHint: string;
    };
    vcard: {
      name: QrFieldStrings;
      phone: QrFieldStrings;
      email: QrFieldStrings;
      organization: QrFieldStrings;
      website: QrFieldStrings;
    };
  };
  customization: {
    heading: string;
    foregroundLabel: string;
    backgroundLabel: string;
    sizeLabel: string;
    sizeHint: string;
    sizeOptions: Record<QrSizePreset, string>;
    eccLabel: string;
    eccHint: string;
    eccOptions: Record<QrEccLevel, string>;
    quietZoneLabel: string;
    quietZoneHint: string;
  };
  preview: {
    heading: string;
    placeholder: string;
    alt: string;
    downloadPng: string;
    downloadSvg: string;
    copyImage: string;
    copied: string;
    copyFailed: string;
    copyUnsupported: string;
    capacityError: string;
    privacyTitle: string;
    privacyBody: string;
    warnings: {
      inverted: string;
      lowContrast: string;
    };
  };
  validation: Record<QrIssueCode, string>;
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** UUID Generator page labels and interface strings. */
export interface UuidGeneratorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  quantityLabel: string;
  quantityHint: string;
  optionsHeading: string;
  uppercaseLabel: string;
  uppercaseHint: string;
  compactLabel: string;
  compactHint: string;
  generate: string;
  copyAll: string;
  clear: string;
  resultsHeading: string;
  /** Live result count, singular; token: {count}. */
  countOne: string;
  /** Live result count, plural; token: {count}. */
  countMany: string;
  /** Per-row copy button label; token: {index}. */
  copyUuid: string;
  copied: string;
  copyFailed: string;
  emptyTitle: string;
  emptyBody: string;
  privacyTitle: string;
  privacyBody: string;
  errors: {
    quantity: string;
    unsupportedTitle: string;
    unsupportedBody: string;
  };
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** Fuel Cost Calculator page labels and interface strings. */
export interface FuelCostToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  distanceLabel: string;
  distanceHint: string;
  efficiencyLabel: string;
  efficiencyHint: string;
  priceLabel: string;
  priceHint: string;
  distanceUnitLegend: string;
  efficiencyUnitLegend: string;
  priceUnitLegend: string;
  priceUnits: Record<FuelPriceUnit, string>;
  costLabel: string;
  fuelUsedLabel: string;
  /**
   * Result caption; tokens: {distance}, {distanceUnit}, {efficiency},
   * {efficiencyUnit}, {volume}, {volumeUnit}.
   */
  caption: string;
  /** Clipboard template; tokens: {cost}, {volume}, {volumeUnit}. */
  copyText: string;
  errors: {
    distancePositive: string;
    efficiencyPositive: string;
    priceNonNegative: string;
    overflow: string;
  };
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** Electricity Cost Calculator page labels and interface strings. */
export interface ElectricityCostToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  powerLabel: string;
  powerHint: string;
  powerUnitLegend: string;
  powerUnits: Record<ElectricityPowerUnit, string>;
  hoursLabel: string;
  hoursHint: string;
  daysLabel: string;
  daysHint: string;
  rateLabel: string;
  rateHint: string;
  costLabel: string;
  energyUsedLabel: string;
  /**
   * Result caption; tokens: {power}, {powerUnit}, {hours}, {days}, {energy}.
   */
  caption: string;
  /** Clipboard template; tokens: {cost}, {energy}. */
  copyText: string;
  errors: {
    powerPositive: string;
    hoursRange: string;
    daysPositive: string;
    rateNonNegative: string;
    overflow: string;
  };
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** Hash Generator page labels and interface strings. */
export interface HashGeneratorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  algorithmLegend: string;
  algorithmHint: string;
  algorithms: Record<HashAlgorithm, string>;
  inputLabel: string;
  inputHint: string;
  inputPlaceholder: string;
  generate: string;
  clear: string;
  outputLabel: string;
  outputPlaceholder: string;
  outputHint: string;
  copyHash: string;
  copied: string;
  copyFailed: string;
  /** Result summary; tokens: {algorithm}, {count}. */
  digestSummary: string;
  /** Loading status; token: {algorithm}. */
  statusGenerating: string;
  errors: {
    empty: string;
    unsupportedTitle: string;
    unsupportedBody: string;
    digestTitle: string;
    digestBody: string;
  };
  securityTitle: string;
  securityBody: string;
  privacyTitle: string;
  privacyBody: string;
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** Random Number Generator page labels and interface strings. */
export interface RandomNumberGeneratorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  rangeHeading: string;
  minimumLabel: string;
  maximumLabel: string;
  quantityLabel: string;
  quantityHint: string;
  optionsHeading: string;
  uniqueLabel: string;
  uniqueHint: string;
  sortLabel: string;
  sortHint: string;
  generate: string;
  clear: string;
  resultsHeading: string;
  /** Live result count, singular; token: {count}. */
  countOne: string;
  /** Live result count, plural; token: {count}. */
  countMany: string;
  /** Per-row copy button label; token: {index}. */
  copyNumber: string;
  copyAll: string;
  copied: string;
  copyFailed: string;
  emptyTitle: string;
  emptyBody: string;
  privacyTitle: string;
  privacyBody: string;
  errors: {
    minRequired: string;
    maxRequired: string;
    quantityRequired: string;
    integerInvalid: string;
    integerUnsafe: string;
    quantityRange: string;
    rangeOrder: string;
    /** Tokens: {count}, {available}. */
    uniqueCapacity: string;
    unsupportedTitle: string;
    unsupportedBody: string;
    randomSource: string;
  };
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** Password Generator page labels and interface strings. */
export interface PasswordGeneratorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  lengthLabel: string;
  lengthHint: string;
  charsetsLegend: string;
  lowercaseLabel: string;
  lowercaseHint: string;
  uppercaseLabel: string;
  uppercaseHint: string;
  numbersLabel: string;
  numbersHint: string;
  symbolsLabel: string;
  symbolsHint: string;
  excludeAmbiguousLabel: string;
  excludeAmbiguousHint: string;
  generate: string;
  copy: string;
  copied: string;
  copyFailed: string;
  resultsHeading: string;
  strengthLabel: string;
  strengthLabels: Record<PasswordStrength, string>;
  /** Entropy readout; token: {bits}. */
  entropyValue: string;
  entropyCaption: string;
  privacyTitle: string;
  privacyBody: string;
  errors: {
    length: string;
    charsets: string;
    unsupportedTitle: string;
    unsupportedBody: string;
  };
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** Word Counter page labels and interface strings. */
export interface WordCounterToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  inputLabel: string;
  inputHint: string;
  inputPlaceholder: string;
  copyText: string;
  copySuccess: string;
  copyFailure: string;
  statsHeading: string;
  statsHint: string;
  emptyHint: string;
  stats: {
    characters: string;
    charactersNoSpaces: string;
    words: string;
    sentences: string;
    paragraphs: string;
    lines: string;
    readingTime: string;
    speakingTime: string;
  };
  /** Duration templates; tokens: {seconds}, {minutes}, {minutes}, {seconds}. */
  duration: {
    seconds: string;
    minutes: string;
    minutesSeconds: string;
  };
  privacyTitle: string;
  privacyBody: string;
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** Character Counter page labels and interface strings. */
export interface CharacterCounterToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  inputLabel: string;
  inputPlaceholder: string;
  inputHint: string;
  copyText: string;
  clearText: string;
  copySuccess: string;
  copyFailure: string;
  statsHeading: string;
  statsHint: string;
  readingNote: string;
  /** Visible editor count, singular; token: {count}. */
  countOne: string;
  /** Visible editor count, plural; token: {count}. */
  countMany: string;
  emptyTitle: string;
  emptyBody: string;
  /** Debounced screen-reader summary; tokens: {characters}, {words}. */
  liveSummary: string;
  stats: {
    characters: string;
    charactersNoSpaces: string;
    words: string;
    sentences: string;
    paragraphs: string;
    lines: string;
    readingTime: string;
  };
  /** Reading-time value template; token: {minutes}. */
  readingValue: string;
  privacyTitle: string;
  privacyBody: string;
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** Case Converter page labels and interface strings. */
export interface CaseConverterToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  inputLabel: string;
  inputHint: string;
  inputPlaceholder: string;
  modeLabel: string;
  modeHint: string;
  modes: Record<CaseMode, string>;
  outputLabel: string;
  outputHint: string;
  outputPlaceholder: string;
  copyOutput: string;
  copySuccess: string;
  copyFailure: string;
  privacyTitle: string;
  privacyBody: string;
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** One Date Calculator mode: option label only (fields are shared). */
export interface DateCalculatorModeStrings {
  optionLabel: string;
}

/** Date Calculator page labels and interface strings. */
export interface DateCalculatorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  modeLegend: string;
  modes: {
    difference: DateCalculatorModeStrings;
    shift: DateCalculatorModeStrings;
  };
  startLabel: string;
  endLabel: string;
  dateLabel: string;
  amountLabel: string;
  amountHint: string;
  unitLabel: string;
  /** Option labels for the amount unit select. */
  units: {
    days: string;
    weeks: string;
    months: string;
    years: string;
  };
  daysLabel: string;
  breakdownLabel: string;
  resultDateLabel: string;
  weekdayLabel: string;
  errors: {
    emptyStart: string;
    emptyEnd: string;
    emptyDate: string;
    invalidStart: string;
    invalidEnd: string;
    invalidDate: string;
    amountRange: string;
    resultRange: string;
  };
  /** Difference caption template; tokens: {from}, {to}. */
  differenceCaption: string;
  /** Shift caption template for positive amounts; tokens: {amount}, {date}. */
  shiftAddCaption: string;
  /** Shift caption template for negative amounts; tokens: {amount}, {date}. */
  shiftSubtractCaption: string;
  /** Clipboard text template; tokens: {days}, {from}, {to}, {breakdown}. */
  differenceCopy: string;
  /** Clipboard text template; tokens: {date}, {weekday}. */
  shiftCopy: string;
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** Age Calculator page labels and interface strings. */
export interface AgeCalculatorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  birthLabel: string;
  birthHint: string;
  ageLabel: string;
  totalDaysLabel: string;
  /** Result caption template; tokens: {date}. */
  caption: string;
  /** Clipboard text template; tokens: {age}, {days}. */
  copyText: string;
  errors: {
    empty: string;
    invalid: string;
    future: string;
  };
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
  /** Visible FAQ block rendered after the explanation sections. */
  faq: {
    heading: string;
    intro: string;
    items: readonly {
      question: string;
      answer: string;
    }[];
  };
}

/** Visible and accessible labels for one scientific calculator key. */
export interface ScientificKeyLabel {
  label: string;
  ariaLabel: string;
}

/** Scientific Calculator page labels and interface strings. */
export interface ScientificCalculatorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  angleModeLegend: string;
  angleModes: Record<AngleMode, string>;
  angleModeHint: string;
  expressionLabel: string;
  expressionHint: string;
  expressionPlaceholder: string;
  keypadLabel: string;
  functionKeys: Record<ScientificFunctionKey, ScientificKeyLabel>;
  controlKeys: Record<ScientificControlKey, ScientificKeyLabel>;
  /** Result line template; tokens: {expression}, {result}. */
  resultCaption: string;
  historyHeading: string;
  historyHint: string;
  historyEmpty: string;
  historyResultLabel: string;
  useExpression: string;
  useResult: string;
  keyboardHelp: string;
  errors: Record<ScientificIssue, string>;
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** EMI Calculator page labels and interface strings. */
export interface EmiCalculatorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  amountLabel: string;
  amountHint: string;
  rateLabel: string;
  rateHint: string;
  tenureLabel: string;
  tenureHint: string;
  tenureUnitLabel: string;
  tenureUnits: Record<TenureUnit, string>;
  emiLabel: string;
  principalLabel: string;
  interestLabel: string;
  totalLabel: string;
  breakdownHeading: string;
  /** Share line template; tokens: {amount}, {percent}. */
  principalShare: string;
  /** Share line template; tokens: {amount}, {percent}. */
  interestShare: string;
  scheduleHeading: string;
  scheduleHint: string;
  scheduleEmpty: string;
  /** Annual group heading template; token: {year}. */
  yearLabel: string;
  openingBalanceLabel: string;
  principalPaidLabel: string;
  interestPaidLabel: string;
  totalPaidLabel: string;
  closingBalanceLabel: string;
  /** Table caption template; token: {year}. */
  monthlyTableCaption: string;
  /** Scroll-region label template; token: {year}. */
  scheduleScrollLabel: string;
  tableHeaders: {
    paymentNumber: string;
    openingBalance: string;
    payment: string;
    interest: string;
    principal: string;
    closingBalance: string;
  };
  copySummary: string;
  /** Clipboard text template; tokens: {amount}, {emi}, {principal}, {interest}, {total}, {months}. */
  copyText: string;
  /** Result caption template; tokens: {amount}, {rate}, {months}. */
  caption: string;
  formulas: {
    template: string;
    /** Tokens: {rate}, {monthlyRate}. */
    describe: string;
  };
  errors: {
    amount: string;
    rate: string;
    tenure: string;
    fractionalTenure: string;
    overflow: string;
  };
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** Compound Interest Calculator page labels and interface strings. */
export interface CompoundInterestToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  principalLabel: string;
  principalHint: string;
  rateLabel: string;
  rateHint: string;
  durationLabel: string;
  durationHint: string;
  durationUnitLabel: string;
  durationUnits: Record<DurationUnit, string>;
  frequencyLabel: string;
  frequencyHint: string;
  frequencies: Record<CompoundingFrequency, string>;
  contributionLabel: string;
  contributionHint: string;
  timingLabel: string;
  timingHint: string;
  finalValueLabel: string;
  initialLabel: string;
  contributionsLabel: string;
  investedLabel: string;
  interestLabel: string;
  breakdownHeading: string;
  /** Share line template; tokens: {amount}, {percent}. */
  investedShare: string;
  /** Share line template; tokens: {amount}, {percent}. */
  interestShare: string;
  growthHeading: string;
  growthHint: string;
  growthEmpty: string;
  growthScrollLabel: string;
  tableCaption: string;
  tableHeaders: {
    year: string;
    openingBalance: string;
    contributions: string;
    interest: string;
    closingBalance: string;
  };
  /** Annual row heading template; token: {year}. */
  yearLabel: string;
  /** Partial final-year heading template; tokens: {year}, {duration}. */
  partialYearLabel: string;
  /** Singular month word used to build localized durations. */
  monthSingular: string;
  /** Plural month word used to build localized durations. */
  monthPlural: string;
  copySummary: string;
  /** Clipboard text template; tokens: {initial}, {rate}, {frequency}, {duration}, {final}, {invested}, {interest}. */
  copyText: string;
  /** Clipboard text template with contribution fields. */
  copyTextWithContributions: string;
  /** Result caption template; tokens: {amount}, {rate}, {duration}. */
  caption: string;
  /** Result caption template with contribution fields. */
  captionWithContributions: string;
  formulas: {
    template: string;
    /** Tokens: {rate}, {monthlyRate}. */
    describe: string;
  };
  /** Contribution timing words used in captions and copy text. */
  timingValues: Record<ContributionTiming, string>;
  errors: {
    principal: string;
    noInvestment: string;
    rate: string;
    duration: string;
    fractionalDuration: string;
    contribution: string;
    frequency: string;
    timing: string;
    overflow: string;
  };
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** Savings Goal Calculator page labels and interface strings. */
export interface SavingsGoalToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  targetLabel: string;
  targetHint: string;
  currentLabel: string;
  currentHint: string;
  rateLabel: string;
  rateHint: string;
  durationLabel: string;
  durationHint: string;
  durationUnitLabel: string;
  durationUnits: Record<DurationUnit, string>;
  frequencyLabel: string;
  frequencyHint: string;
  frequencies: Record<CompoundingFrequency, string>;
  timingLabel: string;
  timingHint: string;
  requiredMonthlyLabel: string;
  targetResultLabel: string;
  currentResultLabel: string;
  contributionsLabel: string;
  interestLabel: string;
  finalLabel: string;
  remainingLabel: string;
  progressLabel: string;
  successAlreadyReached: string;
  successInterestOnly: string;
  growthHeading: string;
  growthHint: string;
  growthEmpty: string;
  growthScrollLabel: string;
  tableCaption: string;
  tableHeaders: {
    year: string;
    openingBalance: string;
    contributions: string;
    interest: string;
    closingBalance: string;
    progress: string;
  };
  /** Annual row heading template; token: {year}. */
  yearLabel: string;
  /** Partial final-year heading template; tokens: {year}, {duration}. */
  partialYearLabel: string;
  /** Singular month word used to build localized durations. */
  monthSingular: string;
  /** Plural month word used to build localized durations. */
  monthPlural: string;
  copySummary: string;
  /** Clipboard text template; tokens: {target}, {current}, {rate}, {frequency}, {duration}, {timing}, {required}, {contributions}, {interest}, {final}. */
  copyText: string;
  /** Result caption template; tokens: {amount}, {duration}. */
  caption: string;
  formulas: {
    template: string;
    /** Tokens: {rate}, {monthlyRate}. */
    describe: string;
  };
  /** Contribution timing words used in captions and copy text. */
  timingValues: Record<ContributionTiming, string>;
  errors: {
    target: string;
    current: string;
    rate: string;
    duration: string;
    fractionalDuration: string;
    frequency: string;
    timing: string;
    overflow: string;
  };
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** Retirement Calculator page labels and interface strings. */
export interface RetirementToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  modeLegend: string;
  modes: Record<RetirementMode, { optionLabel: string; hint: string }>;
  currentAgeLabel: string;
  currentAgeHint: string;
  retirementAgeLabel: string;
  retirementAgeHint: string;
  currentSavingsLabel: string;
  currentSavingsHint: string;
  contributionLabel: string;
  contributionHint: string;
  targetLabel: string;
  targetHint: string;
  rateLabel: string;
  rateHint: string;
  inflationLabel: string;
  inflationHint: string;
  assumptionsHeading: string;
  frequencyLabel: string;
  frequencyHint: string;
  frequencies: Record<CompoundingFrequency, string>;
  timingLabel: string;
  timingHint: string;
  projectedCorpusLabel: string;
  requiredMonthlyLabel: string;
  targetResultLabel: string;
  currentResultLabel: string;
  contributionsLabel: string;
  investedLabel: string;
  interestLabel: string;
  projectedResultLabel: string;
  realValueLabel: string;
  realTargetLabel: string;
  yearsLabel: string;
  /** Result value template; tokens: {count}. */
  yearsValue: string;
  /** Singular result value template; token: {count}. */
  yearValue: string;
  successAlreadyCovered: string;
  successInterestOnly: string;
  growthHeading: string;
  growthHint: string;
  growthEmpty: string;
  growthScrollLabel: string;
  tableCaption: string;
  tableHeaders: {
    age: string;
    year: string;
    openingBalance: string;
    contributions: string;
    interest: string;
    closingBalance: string;
  };
  /** Annual row heading template; token: {age}. */
  ageLabel: string;
  copySummary: string;
  /** Clipboard text template; tokens: {currentAge}, {retirementAge}, {current}, {contribution}, {rate}, {frequency}, {duration}, {timing}, {corpus}, {invested}, {growth}. */
  copyTextProjection: string;
  /** Clipboard text template; tokens: {currentAge}, {retirementAge}, {current}, {target}, {rate}, {frequency}, {duration}, {timing}, {required}, {contributions}, {invested}, {growth}, {corpus}. */
  copyTextRequired: string;
  /** Optional clipboard line; token: {value}. */
  copyRealLine: string;
  /** Optional clipboard line for the nominal target; token: {value}. */
  copyRealTargetLine: string;
  /** Result caption template; tokens: {corpus}, {age}. */
  captionProjection: string;
  /** Result caption template; tokens: {required}, {target}, {age}. */
  captionRequired: string;
  formulas: Record<RetirementMode, FormulaStrings>;
  /** Contribution timing words used in captions and copy text. */
  timingValues: Record<ContributionTiming, string>;
  errors: {
    currentAge: string;
    retirementAge: string;
    retirementOrder: string;
    savings: string;
    contribution: string;
    target: string;
    rate: string;
    inflation: string;
    frequency: string;
    timing: string;
    noInvestment: string;
    overflow: string;
  };
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** Time Zone Converter page labels and interface strings. */
export interface TimeZoneConverterToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  dateLabel: string;
  dateHint: string;
  timeLabel: string;
  timeHint: string;
  sourceZoneLabel: string;
  sourceZoneHint: string;
  targetZoneLabel: string;
  targetZoneHint: string;
  useCurrentTime: string;
  convertedTimeLabel: string;
  convertedDateLabel: string;
  weekdayLabel: string;
  sourceOffsetLabel: string;
  targetOffsetLabel: string;
  differenceLabel: string;
  dayChangeLabel: string;
  sourceSummaryLabel: string;
  targetSummaryLabel: string;
  /** One-line summary template; tokens: {time}, {date}, {label}, {zone}. */
  summaryLine: string;
  /** Suffix for the device zone when it is not in the curated list. */
  deviceZoneSuffix: string;
  /** Localized labels for every curated IANA zone. */
  zoneLabels: Record<CuratedTimeZone, string>;
  sameDay: string;
  nextDay: string;
  previousDay: string;
  /** Plural template for two or more days later; token: {count}. */
  daysAhead: string;
  /** Plural template for two or more days earlier; token: {count}. */
  daysBehind: string;
  sameTime: string;
  /** Template for a positive offset difference; token: {duration}. */
  differenceAhead: string;
  /** Template for a negative offset difference; token: {duration}. */
  differenceBehind: string;
  /** Duration template; token: {hours}. */
  durationHours: string;
  /** Duration template; token: {minutes}. */
  durationMinutes: string;
  /** Duration template; tokens: {hours}, {minutes}. */
  durationHoursMinutes: string;
  /** DST gap explanation; tokens: {zone}, {duration}. */
  dstGap: string;
  /** DST overlap disclosure; tokens: {zone}, {offset}. */
  dstAmbiguous: string;
  /** Runtime time-zone data and supported date range note. */
  dataNote: string;
  comparisonHeading: string;
  comparisonHint: string;
  comparisonEmpty: string;
  comparisonScrollLabel: string;
  comparisonCaption: string;
  comparisonHeaders: {
    zone: string;
    date: string;
    time: string;
    offset: string;
    day: string;
  };
  copySummary: string;
  /** Clipboard summary template; tokens: {sourceTime}, {sourceDate}, {sourceLabel}, {sourceZone}, {targetTime}, {targetDate}, {targetLabel}, {targetZone}, {sourceOffset}, {targetOffset}, {difference}. */
  copyText: string;
  /** Optional clipboard line for an ambiguous local time; token: {offset}. */
  copyAmbiguousLine: string;
  /** Result caption template; tokens: {sourceTime}, {sourceDate}, {sourceLabel}. */
  caption: string;
  errors: {
    date: string;
    dateRange: string;
    time: string;
    sourceZone: string;
    targetZone: string;
    unexpected: string;
  };
  /** Explanation sections rendered by ProseText below the calculator. */
  sections: readonly ProseSectionStrings[];
}

/** Color Contrast Checker page labels and interface strings. */
export interface ColorContrastCheckerToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  foregroundLabel: string;
  foregroundHint: string;
  foregroundPickerLabel: string;
  backgroundLabel: string;
  backgroundHint: string;
  backgroundPickerLabel: string;
  swapLabel: string;
  previewLabel: string;
  previewNormal: string;
  previewLarge: string;
  previewUi: string;
  ratioCaption: string;
  thresholdsHeading: string;
  normalTextLabel: string;
  largeTextLabel: string;
  nonTextLabel: string;
  aaLabel: string;
  aaaLabel: string;
  passLabel: string;
  failLabel: string;
  privacyTitle: string;
  privacyBody: string;
  errors: {
    foregroundRequired: string;
    foregroundInvalid: string;
    backgroundRequired: string;
    backgroundInvalid: string;
  };
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** Color Converter page labels and interface strings. */
export interface ColorConverterToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  inputLabel: string;
  inputPlaceholder: string;
  inputHint: string;
  pickerLabel: string;
  previewLabel: string;
  outputsHeading: string;
  hexLabel: string;
  rgbLabel: string;
  hslLabel: string;
  /** Template for each copy button; token: {format}. */
  copyLabel: string;
  privacyTitle: string;
  privacyBody: string;
  errors: {
    required: string;
    invalid: string;
    range: string;
  };
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** Color Blindness Simulator page labels and interface strings. */
export interface ColorBlindnessSimulatorToolStrings {
  title: string;
  metaDescription: string;
  /** H1, breadcrumb, and related-tools label. */
  name: string;
  /** Tool page subline (long form). */
  description: string;
  /** Homepage, related-tools, and search card text (short form). */
  cardDescription: string;
  /** Localized search terms for the search palette. */
  keywords: readonly string[];
  paletteHeading: string;
  paletteHint: string;
  /** Names of the four editable palette slots. */
  slots: Record<ColorPaletteSlot, string>;
  /** Picker accessible name; token: {name}. */
  pickerLabel: string;
  originalHeading: string;
  /** Visible sample text rendered with simulated text and background colors. */
  sampleText: string;
  /** Shared screen-reader status after a palette update. */
  updatedStatus: string;
  conditions: Record<ColorVisionType, { name: string; description: string }>;
  privacyTitle: string;
  privacyBody: string;
  errors: {
    required: string;
    invalid: string;
  };
  /** Explanation sections rendered by ProseText below the tool. */
  sections: readonly ProseSectionStrings[];
}

/** Shared interface strings for local file-based image tools. */
export interface ImageToolsCommonStrings {
  fileLabel: string;
  fileHint: string;
  fileRequired: string;
  fileType: string;
  fileTooLarge: string;
  decodeError: string;
  imageTooLarge: string;
  processing: string;
  encodeError: string;
  formatLabel: string;
  formatHint: string;
  types: Record<ImageOutputFormat, string>;
  originalFormatOption: string;
  qualityLabel: string;
  qualityHint: string;
  /** Token: {value}. */
  qualityValue: string;
  qualityNotUsed: string;
  originalHeading: string;
  originalPreviewLabel: string;
  download: string;
  privacyTitle: string;
  privacyBody: string;
  /** Tokens: {name}, {width}, {height}, {size}. */
  fileSummary: string;
  /** Token: {percent}. */
  sizeSmaller: string;
  /** Token: {percent}. */
  sizeLarger: string;
  sizeSame: string;
}

/** Image Compressor page labels and interface strings. */
export interface ImageCompressorToolStrings {
  title: string;
  metaDescription: string;
  name: string;
  description: string;
  cardDescription: string;
  keywords: readonly string[];
  resultHeading: string;
  resultPreviewLabel: string;
  emptyCaption: string;
  largerWarning: string;
  sections: readonly ProseSectionStrings[];
}

/** Image Resizer & Converter page labels and interface strings. */
export interface ImageResizerToolStrings {
  title: string;
  metaDescription: string;
  name: string;
  description: string;
  cardDescription: string;
  keywords: readonly string[];
  dimensionsHeading: string;
  widthLabel: string;
  heightLabel: string;
  lockLabel: string;
  lockHint: string;
  resultHeading: string;
  resultPreviewLabel: string;
  emptyCaption: string;
  errors: {
    widthRequired: string;
    widthInvalid: string;
    widthRange: string;
    heightRequired: string;
    heightInvalid: string;
    heightRange: string;
    tooManyPixels: string;
  };
  sections: readonly ProseSectionStrings[];
}

/** Unit system used by the Calorie Calculator form. */
export type CalorieUnitSystem = "metric" | "imperial";

/** Calorie Calculator page labels and interface strings. */
export interface CalorieCalculatorToolStrings {
  title: string;
  metaDescription: string;
  name: string;
  description: string;
  cardDescription: string;
  keywords: readonly string[];
  unitsLegend: string;
  units: Record<CalorieUnitSystem, string>;
  sexLegend: string;
  sexes: Record<CalorieSex, string>;
  sexHint: string;
  ageLabel: string;
  ageHint: string;
  heightCmLabel: string;
  heightCmHint: string;
  heightFeetLabel: string;
  heightInchesLabel: string;
  heightImperialHint: string;
  weightKgLabel: string;
  weightLbLabel: string;
  activityLegend: string;
  activities: Record<ActivityLevel, { label: string; hint: string }>;
  resultHeading: string;
  resultCaption: string;
  bmrLabel: string;
  factorLabel: string;
  unit: string;
  emptyCaption: string;
  privacyTitle: string;
  privacyBody: string;
  disclaimerTitle: string;
  disclaimerBody: string;
  errors: {
    ageRequired: string;
    ageInvalid: string;
    ageRange: string;
    heightCmRequired: string;
    heightCmRange: string;
    heightFeetRequired: string;
    heightFeetRange: string;
    heightInchesRequired: string;
    heightInchesRange: string;
    weightRequired: string;
    weightRange: string;
  };
  sections: readonly ProseSectionStrings[];
}

/** Sleep Cycle Calculator page labels and interface strings. */
export interface SleepCalculatorToolStrings {
  title: string;
  metaDescription: string;
  name: string;
  description: string;
  cardDescription: string;
  keywords: readonly string[];
  modeLegend: string;
  modes: Record<SleepMode, string>;
  timeLabel: Record<SleepMode, string>;
  timeHint: Record<SleepMode, string>;
  resultHeading: Record<SleepMode, string>;
  resultCaption: Record<SleepMode, string>;
  /** Token: {count}. */
  cycleLabel: string;
  /** Tokens: {hours}, {minutes}. */
  durationLabel: string;
  dayLabels: {
    previous: string;
    same: string;
    next: string;
  };
  note: string;
  privacyTitle: string;
  privacyBody: string;
  errors: {
    timeRequired: string;
    timeInvalid: string;
  };
  sections: readonly ProseSectionStrings[];
}

/** Per-tool dictionaries, keyed by tool. */
export interface ToolsStrings {
  percentage: PercentageToolStrings;
  discount: DiscountToolStrings;
  fuelCostCalculator: FuelCostToolStrings;
  electricityCostCalculator: ElectricityCostToolStrings;
  tipCalculator: TipCalculatorToolStrings;
  loanCalculator: LoanCalculatorToolStrings;
  emiCalculator: EmiCalculatorToolStrings;
  compoundInterest: CompoundInterestToolStrings;
  savingsGoal: SavingsGoalToolStrings;
  retirementCalculator: RetirementToolStrings;
  unitConverter: UnitConverterToolStrings;
  speedConverter: SpeedConverterToolStrings;
  scientificCalculator: ScientificCalculatorToolStrings;
  bmiCalculator: BmiCalculatorToolStrings;
  attendanceCalculator: AttendanceCalculatorToolStrings;
  marksCalculator: MarksCalculatorToolStrings;
  cgpaCalculator: CgpaCalculatorToolStrings;
  gpaCalculator: GpaCalculatorToolStrings;
  sgpaCalculator: SgpaCalculatorToolStrings;
  base64: Base64ToolStrings;
  json: JsonFormatterToolStrings;
  xmlFormatter: XmlFormatterToolStrings;
  qrCodeGenerator: QrCodeGeneratorToolStrings;
  uuidGenerator: UuidGeneratorToolStrings;
  hashGenerator: HashGeneratorToolStrings;
  randomNumberGenerator: RandomNumberGeneratorToolStrings;
  passwordGenerator: PasswordGeneratorToolStrings;
  wordCounter: WordCounterToolStrings;
  characterCounter: CharacterCounterToolStrings;
  caseConverter: CaseConverterToolStrings;
  colorContrastChecker: ColorContrastCheckerToolStrings;
  colorConverter: ColorConverterToolStrings;
  colorBlindnessSimulator: ColorBlindnessSimulatorToolStrings;
  imageCompressor: ImageCompressorToolStrings;
  imageResizer: ImageResizerToolStrings;
  calorieCalculator: CalorieCalculatorToolStrings;
  sleepCalculator: SleepCalculatorToolStrings;
  dateCalculator: DateCalculatorToolStrings;
  timeZoneConverter: TimeZoneConverterToolStrings;
  ageCalculator: AgeCalculatorToolStrings;
}

/** Registry tool keys that have dictionary strings (src/lib/tools.ts). */
export type ToolStringsKey = keyof ToolsStrings;

/** The complete dictionary contract every registered locale must satisfy. */
/** Analytics consent banner and footer settings control. */
export interface ConsentStrings {
  title: string;
  description: string;
  /** Grants analytics storage. */
  accept: string;
  /** Keeps analytics storage denied. */
  reject: string;
  /** Visible text of the privacy-policy link inside the banner. */
  privacyLink: string;
  /** Footer button that reopens the banner. */
  settings: string;
}

export interface Dictionary {
  layout: LayoutStrings;
  nav: NavStrings;
  language: LanguageStrings;
  consent: ConsentStrings;
  footer: FooterStrings;
  search: SearchStrings;
  notFound: NotFoundStrings;
  home: HomeStrings;
  categories: Record<ToolCategory, CategoryStrings>;
  toolLayout: ToolLayoutStrings;
  categoryLayout: CategoryLayoutStrings;
  toolCard: ToolCardStrings;
  calculator: CalculatorStrings;
  imageTools: ImageToolsCommonStrings;
  tools: ToolsStrings;
}
