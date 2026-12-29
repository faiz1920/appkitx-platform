import type { Dictionary } from "../dictionary";

/*
 * English source dictionary — the reference every future locale is built
 * against. Wording is copied verbatim from the shipped UI; editing an entry
 * changes product copy and must be reviewed as copy, not as a refactor.
 */
export const en: Dictionary = {
  layout: {
    defaultTitle: "AppKitX — Free Online Tools",
    defaultDescription:
      "Free calculators, unit converters, developer utilities, text tools, and date and time tools, all in one place.",
    socialImageAlt:
      "AppKitX — free online tools for calculators, unit converters, developer utilities, text tools, and date and time tools.",
    skipToContent: "Skip to content",
  },
  consent: {
    title: "Cookies and analytics",
    description:
      "AppKitX uses Google Analytics cookies to understand how the tools are used. Analytics storage stays off until you accept, and you can change your choice at any time.",
    accept: "Accept analytics",
    reject: "Reject analytics",
    privacyLink: "Read the privacy policy",
    settings: "Cookie settings",
  },
  nav: {
    ariaLabel: "Global",
    tools: "Tools",
    categories: "Categories",
    guides: "Guides",
    about: "About",
    searchLabel: "Search",
    searchShortcut: "⌘K",
    menuAriaLabel: "Menu",
  },
  language: {
    label: "Language",
    ariaLabel: "Language",
    provisional: "Provisional translation",
  },
  footer: {
    columns: {
      tools: {
        heading: "Tools",
      },
      categories: {
        heading: "Categories",
      },
      company: {
        heading: "Company",
        about: "About",
        contact: "Contact",
      },
      legal: {
        heading: "Legal",
        privacy: "Privacy",
        terms: "Terms",
        affiliateDisclosure: "Affiliate disclosure",
      },
    },
    guides: "PC hardware guides",
    copyright: "© 2026 AppKitX",
  },
  search: {
    label: "Search tools",
    placeholder: "Search tools…",
    pagePlaceholder: "Search free tools…",
    escapeKey: "Esc",
    resultsLabel: "Tools",
    noResults: "No tools match “{query}”",
    noResultsStatus: "No tools match {query}",
    suggestion: "Try a different word, or",
    browseAll: "browse all tools",
    countOne: "{count} tool",
    countMany: "{count} tools",
  },
  notFound: {
    title: "Page not found — AppKitX",
    metaDescription:
      "The page you are looking for does not exist. Search for a tool or browse the AppKitX calculators.",
    heading: "Page not found",
    body: "The page you're looking for doesn't exist or may have moved.",
    goHome: "Go to homepage",
  },
  home: {
    heroTitle: "Free tools for everyday work.",
    heroSubline:
      "Calculators, unit converters, developer utilities, text tools, and date and time tools — all in one place.",
    heroPrivacy: "Everything runs in your browser — no account and no uploads.",
    browseByCategory: "Browse by category",
    studentHeading: "Student calculators",
    studentSubline:
      "Percentage, marks, CGPA, GPA, and attendance — free, no signup, and instant.",
    exploreHeading: "Explore the toolkit.",
  },
  categories: {
    Calculators: {
      name: "Calculators",
      page: {
        title: "Free Online Calculators — AppKitX",
        metaDescription:
          "Free calculators for percentages, discounts, loans, EMIs, compound interest, savings goals, retirement projections, and scientific expressions: percent change, amortization, investment growth, and trigonometry in degrees or radians.",
        toolsHeading: "Free online calculators",
        intro: [
          "The calculators cover everyday money math and scientific expressions: find X% of a number, work out what percent one value is of another, measure a percentage increase or decrease, see what a discount saves and its final price, estimate a loan's monthly payment, total interest, and total cost, inspect a year-by-year EMI repayment schedule with principal and interest balances, project investment growth with compound interest and optional monthly contributions, work out the monthly savings needed to reach a goal, project a retirement corpus by age or the monthly savings needed to reach one, and evaluate expressions with parentheses, powers, roots, logarithms, and trigonometry.",
          "They run entirely in your browser, show the formula or expression behind each result, and let you copy it with one click. Money amounts are treated exactly as you enter them — the discount, loan, EMI, compound interest, savings goal, and retirement calculators are currency-neutral — and the scientific calculator respects the selected degrees or radians mode.",
        ],
      },
    },
    Converters: {
      name: "Converters",
      page: {
        title: "Free Unit and Speed Converters — AppKitX",
        metaDescription:
          "Free online converters for length, weight, temperature, area, volume, and speed, with exact results in your browser.",
        toolsHeading: "Free online converters",
        intro: [
          "The converters cover the measurements people switch between most often: length and distance, weight, temperature, area, volume, and speed. Pick the source and target units, and get the result with the same calculation written out in full.",
          "Everything runs in your browser, results keep full precision internally and are rounded only for display, and every conversion can be copied with one click. Numbers follow the page language, including the decimal separator.",
        ],
      },
    },
    "Developer tools": {
      name: "Developer tools",
      page: {
        title: "Free Developer Tools — AppKitX",
        metaDescription:
          "Free browser-based developer tools: encode and decode Base64, format and validate JSON, and generate customizable QR codes. Nothing you enter is uploaded.",
        toolsHeading: "Free developer tools",
        intro: [
          "Browser-based utilities for everyday developer work: convert text to Base64 and back, format, minify, or validate JSON, and generate QR codes for links, text, contact details, Wi-Fi, and more.",
          "They run entirely in your browser — nothing you paste or type is uploaded anywhere. Each tool documents its behavior and edge cases, and every result can be copied or downloaded.",
        ],
      },
    },
    "Date & time": {
      name: "Date & time",
      page: {
        title: "Free Date & Time Tools — AppKitX",
        metaDescription:
          "Free date and time tools: count days between dates, add or subtract days, weeks, months, and years, work out your age, and convert a date and time between time zones.",
        toolsHeading: "Free date & time tools",
        intro: [
          "Browser-based tools for calendar math: count the days between two dates with a years, months, and days breakdown, or add and subtract days, weeks, months, and years with month-end clamping.",
          "The age calculator turns a date of birth into years, months, and days plus total days lived, counted as of your device's local calendar date. The date and age tools use plain calendar dates, while the time zone converter works with real instants, UTC offsets, and daylight-saving changes. Nothing is uploaded, and every result can be copied with one click.",
        ],
      },
    },
    "Text tools": {
      name: "Text tools",
      page: {
        title: "Free Text Tools — AppKitX",
        metaDescription:
          "Free browser-based text tools: count words, characters, sentences, and reading time, and convert text between uppercase, lowercase, title, sentence, and programming cases. Nothing you type is uploaded.",
        toolsHeading: "Free text tools",
        intro: [
          "The text tools cover the writing and editing jobs that come up every day: measure a draft's words, characters, sentences, paragraphs, and estimated reading or speaking time, or switch text between uppercase, lowercase, title, sentence, and programming-style cases.",
          "They run entirely in your browser — nothing you paste or type is uploaded, stored, or sent to a third-party service. Each tool documents its counting and conversion rules, including what changes for non-Latin scripts, and the converted text can be copied with one click.",
        ],
      },
    },
    "Color & Accessibility": {
      name: "Color & Accessibility",
      page: {
        title: "Color & Accessibility Tools — AppKitX",
        metaDescription:
          "Free browser tools for color and accessibility: check WCAG 2.2 contrast, convert HEX, RGB, and HSL colors, and simulate color vision differences.",
        toolsHeading: "Free color & accessibility tools",
        intro: [
          "The color and accessibility tools cover practical checks for anyone choosing or reviewing colors: measure the WCAG 2.2 contrast ratio of a foreground and background pair for normal text, large text, and UI components; convert colors between HEX, RGB, and HSL with alpha support; and preview a palette under common color-vision simulations.",
          "Everything runs in your browser with no uploads or account. Results are shown plainly, can be copied where useful, and are explained with the formulas and limits behind each check.",
        ],
      },
    },
    "Image tools": {
      name: "Image tools",
      page: {
        title: "Free Image Tools — AppKitX",
        metaDescription:
          "Free browser image tools: compress JPEG, PNG, and WebP images and resize or convert them locally. No uploads, no signup.",
        toolsHeading: "Free image tools",
        intro: [
          "The image tools handle common file jobs directly in your browser: compress JPEG, PNG, and WebP images by choosing an output format and quality level, or resize and convert them with a locked aspect ratio and exact pixel dimensions.",
          "Your files are decoded and encoded on your device with the browser's canvas, so they are never uploaded or stored. Each tool documents its supported formats, limits, and privacy behavior.",
        ],
      },
    },
    "Health & Fitness": {
      name: "Health & Fitness",
      page: {
        title: "Health & Fitness Tools — AppKitX",
        metaDescription:
          "Free browser health and fitness calculators: estimate adult BMR and maintenance calories with the Mifflin-St Jeor equation and plan bedtimes or wake-up times around 90-minute sleep cycles.",
        toolsHeading: "Free health & fitness tools",
        intro: [
          "The health and fitness tools cover everyday planning estimates: calculate resting and maintenance calories with the Mifflin-St Jeor equation using metric or imperial measurements, and map bedtimes or wake-up times around 90-minute sleep cycles with a 15-minute fall-asleep allowance.",
          "The tools run in your browser without accounts or uploads, show their assumptions plainly, and include clear estimate-not-medical-advice notes.",
        ],
      },
    },
  },
  toolLayout: {
    breadcrumbLabel: "Breadcrumb",
    breadcrumbHome: "Home",
    relatedTools: "Related tools",
    seeAll: "See all",
  },
  categoryLayout: {
    breadcrumbLabel: "Breadcrumb",
  },
  toolCard: {
    openTool: "Open tool",
    comingSoon: "Coming soon",
  },
  calculator: {
    calculate: "Calculate",
    reset: "Reset",
    resultLabel: "Result",
    resultsPlaceholder: "Results appear here",
    formulaLabel: "Formula:",
    invalidNumber: "Enter a valid number.",
    ambiguousNumber:
      "Check the number format: use one decimal separator, for example 19.99.",
    copyResult: "Copy result",
    copied: "Copied to clipboard.",
    copyFailed: "Copy failed — select the result text and copy it manually.",
    shareResult: "Share result on WhatsApp",
  },
  imageTools: {
    fileLabel: "Image file",
    fileHint: "Choose a JPEG, PNG, or WebP image up to 25 MB.",
    fileRequired: "Choose an image first.",
    fileType: "Choose a JPEG, PNG, or WebP image.",
    fileTooLarge: "This image is larger than 25 MB.",
    decodeError:
      "Could not read this image. Try another JPEG, PNG, or WebP file.",
    imageTooLarge:
      "This image is too large to process in the browser (maximum 40 megapixels).",
    processing: "Processing…",
    encodeError:
      "Could not create the output image. Try a smaller image or another format.",
    formatLabel: "Output format",
    formatHint:
      "PNG keeps transparency; JPEG fills transparent areas with white.",
    types: {
      jpeg: "JPEG",
      png: "PNG",
      webp: "WebP",
    },
    originalFormatOption: "Keep original format",
    qualityLabel: "Quality",
    qualityHint:
      "Higher quality keeps more detail; lower quality makes smaller files.",
    qualityValue: "{value}%",
    qualityNotUsed: "PNG is lossless, so quality does not apply.",
    originalHeading: "Original",
    originalPreviewLabel: "Original preview",
    download: "Download image",
    privacyTitle: "Processed in your browser",
    privacyBody:
      "Your image stays on this device. It is not uploaded or stored.",
    fileSummary: "{name} · {width} × {height} · {size}",
    sizeSmaller: "{percent}% smaller",
    sizeLarger: "{percent}% larger",
    sizeSame: "Same size as original",
  },
  tools: {
    percentage: {
      title: "Percentage Calculator — AppKitX",
      metaDescription:
        "Free percentage calculator: find X% of Y, work out what percent one number is of another, and calculate percentage increase or decrease.",
      name: "Percentage Calculator",
      description:
        "Find a percentage of a number, work out what percent one number is of another, or measure the change between two values.",
      cardDescription: "Percentages, tips, discounts, and percent change.",
      keywords: [
        "percentage",
        "percent",
        "tip",
        "increase",
        "decrease",
        "change",
        "share",
        "of",
      ],
      modeLegend: "Mode",
      modes: {
        "percent-of": {
          optionLabel: "X% of Y",
          labelA: "Percentage (X%)",
          hintA: "The percentage to apply.",
          labelB: "Value (Y)",
          hintB: "The number to take the percentage of.",
        },
        "what-percent": {
          optionLabel: "What %",
          labelA: "Part (X)",
          hintA: "The number you are comparing.",
          labelB: "Whole (Y)",
          hintB: "The number to compare it against.",
        },
        "percent-change": {
          optionLabel: "% change",
          labelA: "From (original value)",
          hintA: "The starting value. Must be greater than zero.",
          labelB: "To (new value)",
          hintB: "The value after the change.",
        },
      },
      undefinedResult: "Undefined",
      captions: {
        percentOf: "{percent}% of {value}.",
        whatPercent: "{part} out of {whole}.",
        noChange: "No change from {from} to {to}.",
        change: "From {from} to {to}.",
        divideByZero: "Can't divide by 0 — the whole must not be zero.",
        changeFromZero:
          "Can't compute a percentage change from 0 — the original value must not be zero.",
        changeFromNegative:
          "Percentage change is undefined for a negative original value — use a positive starting value.",
      },
      formulas: {
        "percent-of": {
          template: "(X ÷ 100) × Y",
          describe: "({a} ÷ 100) × {b} = {result}",
        },
        "what-percent": {
          template: "(X ÷ Y) × 100",
          describe: "({a} ÷ {b}) × 100 = {result}",
        },
        "percent-change": {
          template: "((To − From) ÷ From) × 100",
          describe: "(({b} − {a}) ÷ {a}) × 100 = {result}",
        },
      },
      results: {
        plain: "{value}",
        percent: "{value}%",
        increase: "{value}% increase",
        decrease: "{value}% decrease",
        zero: "0%",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Percentages answer three questions: X% of Y is `(X ÷ 100) × Y`, X out of Y is `X ÷ Y × 100` percent, and a change from X to Y is `(Y − X) ÷ X × 100` percent. Pick the matching mode, enter two numbers, and select Calculate; results update in place and can be copied with one click.",
          ],
        },
        {
          heading: "Find X% of Y",
          paragraphs: [
            "Multiplies the value by the percentage and divides by 100 — the standard way to take a percentage of a number.",
            "Formula: `(X ÷ 100) × Y`. Example: 25% of 80 is `(25 ÷ 100) × 80 = 20`.",
          ],
        },
        {
          heading: "X is what percentage of Y?",
          paragraphs: [
            "Divides the first number by the second and multiplies by 100 to express it as a share of the whole.",
            "Formula: `(X ÷ Y) × 100`. Example: 20 out of 80 is `(20 ÷ 80) × 100 = 25%`.",
          ],
        },
        {
          heading: "Percentage change",
          paragraphs: [
            "Measures the increase or decrease from an original value to a new value, as a percentage of the original.",
            "Formula: `((To − From) ÷ From) × 100`. Example: from 80 to 100 is `((100 − 80) ÷ 80) × 100 = 25%`, a 25% increase.",
          ],
        },
        {
          heading: "More worked examples",
          items: [
            "15% of 200: `(15 ÷ 100) × 200 = 30`.",
            "45 out of 60: `45 ÷ 60 × 100 = 75%`.",
            "From 250 to 300: `((300 − 250) ÷ 250) × 100 = 20%` increase; going back from 300 to 250 is a `16.67%` decrease.",
            "Exam marks: 380 out of 500 = `380 ÷ 500 × 100 = 76%`.",
            "Discount check: 20% off 1,200 takes `20 ÷ 100 × 1,200 = 240` off, leaving 960.",
          ],
        },
        {
          heading: "Assumptions and edge cases",
          items: [
            "Results are calculated at full precision and rounded only for display — up to six decimal places, with trailing zeros removed.",
            "Negative and decimal inputs are allowed and applied literally; nothing is clamped.",
            'Dividing by zero is undefined: the "What %" mode requires a non-zero whole. Percentage change requires a positive original value — a zero baseline divides by zero, and a negative baseline would produce a misleading increase or decrease. The calculator explains these cases instead of showing Infinity, NaN, or a misleading percentage.',
            "An increase and a decrease of the same amount are not symmetrical — going from 80 to 100 is a 25% increase, but going back from 100 to 80 is a 20% decrease, because the change is always relative to the original value.",
          ],
        },
      ],
    },
    discount: {
      title: "Discount Calculator — AppKitX",
      metaDescription:
        "Free discount calculator: work out how much you save and the final price after a percentage discount, in any currency.",
      name: "Discount Calculator",
      description:
        "Work out how much you save and the final price after a discount — in any currency.",
      cardDescription: "Savings and final price after a discount.",
      keywords: [
        "discount",
        "sale",
        "savings",
        "price",
        "off",
        "markdown",
        "reduction",
        "final",
      ],
      priceLabel: "Original price",
      priceHint: "The price before the discount, in any currency.",
      percentLabel: "Discount percentage (%)",
      percentHint: "A percentage between 0 and 100.",
      finalPriceLabel: "Final price",
      savingsLabel: "You save",
      errors: {
        negativePrice: "Enter a price of 0 or more.",
        percentRange: "Enter a discount between 0 and 100.",
      },
      caption: "{percent}% off {price}.",
      copyText: "Final price: {price}\nYou save: {savings}",
      formulas: {
        template:
          "discount = (price × percent) ÷ 100 · final = price − discount",
        describe:
          "discount = ({price} × {percent}) ÷ 100 = {savings} · final = {price} − {savings} = {final}",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Enter the original price and the discount percentage, then select Calculate. The calculator shows the amount saved and the final price. Both outputs use the same currency units as the price you entered — the calculator never assumes a currency.",
          ],
        },
        {
          heading: "The formulas",
          paragraphs: [
            "Discount amount: `price × percent ÷ 100`. Final price: `price − discount amount`.",
          ],
        },
        {
          heading: "Worked examples",
          paragraphs: [
            "A 20% discount on a price of 100 saves `(100 × 20) ÷ 100 = 20`, so the final price is `100 − 20 = 80`.",
            "A 15% discount on a price of 19.99 saves `(19.99 × 15) ÷ 100 ≈ 3`, so the final price is about `16.99`.",
          ],
        },
        {
          heading: "Assumptions and edge cases",
          items: [
            "The original price can be zero or more; the discount percentage must be between 0 and 100 inclusive. Values outside these ranges are rejected with an inline message rather than being silently adjusted.",
            "Decimal prices and percentages are fully supported. Results are calculated at full precision and rounded only for display — capped at two decimal places, with trailing zeros removed.",
            "A 100% discount makes the final price zero, and a 0% discount leaves the price unchanged.",
            "Both outputs use the same currency units as the entered price; the calculator is currency-neutral and does no currency conversion.",
          ],
        },
      ],
    },
    fuelCostCalculator: {
      title: "Fuel Cost Calculator — AppKitX",
      metaDescription:
        "Free fuel cost calculator: estimate trip fuel and cost from distance, L/100 km or mpg (US/UK), and a fuel price in any currency. Runs in your browser.",
      name: "Fuel Cost Calculator",
      description:
        "Estimate how much fuel a trip uses and what it costs, using L/100 km or US/UK mpg and a fuel price in any currency.",
      cardDescription:
        "Estimate trip fuel use and cost from distance, efficiency, and fuel price.",
      keywords: [
        "fuel cost",
        "fuel cost calculator",
        "fuel calculator",
        "trip cost",
        "gas cost",
        "petrol cost",
        "mpg",
        "l/100 km",
        "fuel efficiency",
        "fuel consumption",
        "fuel price",
      ],
      distanceLabel: "Trip distance",
      distanceHint: "How far you travel, in kilometers or miles.",
      efficiencyLabel: "Fuel efficiency",
      efficiencyHint:
        "Use L/100 km, US mpg, or UK mpg — whichever matches your car.",
      priceLabel: "Fuel price",
      priceHint: "Price per liter or gallon in any currency.",
      distanceUnitLegend: "Distance unit",
      efficiencyUnitLegend: "Efficiency unit",
      priceUnitLegend: "Fuel price unit",
      priceUnits: {
        l: "Per liter",
        galUS: "Per US gallon",
        galUK: "Per UK gallon",
      },
      costLabel: "Estimated fuel cost",
      fuelUsedLabel: "Fuel needed",
      caption:
        "{distance} {distanceUnit} at {efficiency} {efficiencyUnit} uses {volume} {volumeUnit}.",
      copyText:
        "Estimated fuel cost: {cost}\nFuel needed: {volume} {volumeUnit}",
      errors: {
        distancePositive: "Enter a distance greater than 0.",
        efficiencyPositive: "Enter a fuel efficiency greater than 0.",
        priceNonNegative: "Enter a price of 0 or more.",
        overflow: "The result is too large to display. Try smaller values.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Enter the trip distance, fuel efficiency, and fuel price, then choose the matching units and select Calculate. The calculator shows the fuel needed and the estimated cost in the same currency as the price you entered; no currency symbol is assumed. For home energy use, try the [electricity cost calculator](/electricity-cost-calculator).",
          ],
        },
        {
          heading: "Formulas and conversions",
          paragraphs: [
            "For L/100 km, fuel in liters is distance in km × L/100 km ÷ 100. For mpg, fuel is distance in miles ÷ mpg, giving US gallons for mpg (US) or UK gallons for mpg (UK). The calculator converts everything through liters using exact definitions: 1 mile = 1.609344 km, 1 US gallon = 3.785411784 L, and 1 UK gallon = 4.54609 L.",
            "If the price is per US or UK gallon, the fuel volume is converted to that gallon before multiplying by the price. When distance and efficiency use different systems, such as kilometers and mpg, the distance is converted to miles for the fuel calculation.",
          ],
        },
        {
          heading: "Worked examples",
          paragraphs: [
            "A 500 km trip at 6 L/100 km uses 500 × 6 ÷ 100 = 30 L. At 1.80 per liter, the cost is 30 × 1.80 = 54.",
            "A 100 mile trip at 30 mpg (US) uses 100 ÷ 30 = 3.33 US gal. At 3.50 per US gallon, the cost is about 11.67.",
          ],
        },
        {
          heading: "Assumptions and edge cases",
          items: [
            "Distance must be greater than 0, efficiency must be greater than 0, and price can be 0 or more. Invalid values show an inline error instead of being guessed.",
            "The calculator is currency-neutral: it multiplies the fuel volume by the number you enter and never looks up exchange rates or regional fuel prices.",
            "Fuel prices, efficiency, and distance are estimates from your inputs; driving style, traffic, load, weather, and rounding can change real fuel use.",
            "mpg (US) uses the US liquid gallon; mpg (UK) uses the imperial gallon. They are different units, not interchangeable.",
          ],
        },
      ],
    },
    electricityCostCalculator: {
      title: "Electricity Cost Calculator — AppKitX",
      metaDescription:
        "Free electricity cost calculator: estimate energy use in kWh and running cost from appliance watts or kilowatts, hours per day, days, and your electricity rate.",
      name: "Electricity Cost Calculator",
      description:
        "Estimate how much electricity an appliance uses in kWh and what it costs over any number of days, using your own rate in any currency.",
      cardDescription:
        "Estimate appliance energy use in kWh and running cost from watts, hours, and your rate.",
      keywords: [
        "electricity cost",
        "electricity cost calculator",
        "energy cost",
        "kwh calculator",
        "appliance cost",
        "power cost",
        "electric bill",
        "electricity bill",
        "electricity usage",
        "wattage cost",
        "running cost",
      ],
      powerLabel: "Power rating",
      powerHint:
        "Find watts or kilowatts on the appliance label or in its manual.",
      powerUnitLegend: "Power unit",
      powerUnits: {
        w: "Watts (W)",
        kw: "Kilowatts (kW)",
      },
      hoursLabel: "Hours per day",
      hoursHint: "How long the appliance runs each day, from 0 to 24.",
      daysLabel: "Number of days",
      daysHint:
        "For example, 1 day, 30 days for a month, or 365 days for a year.",
      rateLabel: "Electricity rate",
      rateHint: "Price per kWh in any currency; no currency symbol is assumed.",
      costLabel: "Estimated electricity cost",
      energyUsedLabel: "Energy used",
      caption:
        "{power} {powerUnit} for {hours} hours per day over {days} days uses {energy} kWh.",
      copyText: "Estimated electricity cost: {cost}\nEnergy used: {energy} kWh",
      errors: {
        powerPositive: "Enter a power rating greater than 0.",
        hoursRange: "Enter hours per day greater than 0 and no more than 24.",
        daysPositive: "Enter a number of days greater than 0.",
        rateNonNegative: "Enter a rate of 0 or more.",
        overflow: "The result is too large to display. Try smaller values.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Enter the appliance power, how many hours it runs per day, how many days you want to measure, and your electricity rate per kWh. Select Calculate to see the energy used in kWh and the estimated running cost in the same currency as the rate; no currency symbol is assumed. For driving costs, use the [fuel cost calculator](/fuel-cost-calculator).",
          ],
        },
        {
          heading: "Formula and examples",
          paragraphs: [
            "Power is converted to kilowatts by dividing watts by 1000. Energy in kWh is kilowatts × hours per day × days, and cost is energy in kWh × price per kWh.",
            "A 100 W appliance running 10 hours per day for 30 days uses 0.1 kW × 10 × 30 = 30 kWh. At 0.20 per kWh, the cost is 6. A 2000 W appliance for 2 hours per day over 30 days uses 2 kW × 2 × 30 = 120 kWh; at 0.15 per kWh, the cost is 18.",
          ],
        },
        {
          heading: "Assumptions and limits",
          items: [
            "Power must be greater than 0, hours per day must be greater than 0 and no more than 24, days must be greater than 0, and rate can be 0 or more.",
            "The power rating is usually the maximum draw. Appliances that cycle, such as heaters, fridges, or air conditioners, may use less on average; use an average wattage or a plug-in meter for a better estimate.",
            "The calculator uses one flat rate and one appliance. It does not include tiered pricing, time-of-use rates, taxes, standing charges, or currency conversion.",
            "Results are estimates from your inputs and stay in your browser; nothing is uploaded or stored.",
          ],
        },
      ],
    },
    tipCalculator: {
      title: "Tip Calculator — AppKitX",
      metaDescription:
        "Free tip calculator: add a tip to any bill, choose a 10–25% preset or a custom rate, and split the total between any number of people. Runs in your browser.",
      name: "Tip Calculator",
      description:
        "Work out the tip, the total bill, and each person's share — with preset percentages or any custom rate.",
      cardDescription:
        "Add a tip and split the total between any number of people.",
      keywords: [
        "tip calculator",
        "tip",
        "gratuity",
        "bill split",
        "split bill",
        "restaurant tip",
        "service tip",
        "percentage tip",
        "how much to tip",
        "tip per person",
      ],
      billLabel: "Bill amount",
      billHint: "Enter the bill before tip. Amounts use the bill's currency.",
      tipLabel: "Tip percentage",
      tipHint: "Choose a preset or enter any custom rate, including decimals.",
      presetsLabel: "Quick tips",
      presetLabel: "{percent}%",
      peopleLabel: "Number of people",
      peopleHint: "A whole number, 1 or more.",
      resultLabel: "Total per person",
      resultSingleLabel: "Total for one person",
      resultCaption: "Tip included and split evenly between {count} people.",
      resultSingleCaption: "One person pays the full bill plus tip.",
      emptyCaption: "Enter a bill amount to see the total per person.",
      breakdownHeading: "Breakdown",
      billRow: "Bill",
      tipRow: "Tip ({percent}%)",
      totalRow: "Total",
      peopleRow: "People",
      roundingNote:
        "Amounts are shown to two decimals. The per-person share is rounded for display, so multiplying it by the party size can differ from the total by one cent.",
      privacyTitle: "Calculated locally",
      privacyBody:
        "The bill, tip, and party size stay in this browser. Nothing is sent to a server or stored.",
      errors: {
        billRequired: "Enter a bill amount.",
        billNegative: "The bill amount cannot be negative.",
        tipRequired: "Enter a tip percentage.",
        tipNegative: "The tip percentage cannot be negative.",
        peopleRequired: "Enter the number of people.",
        peopleInvalid: "Enter a whole number of people.",
        peopleFractional: "Enter a whole number of people, not a fraction.",
        peopleRange: "There must be at least one person.",
        peopleTooLarge: "That number of people is too large.",
        tooLarge:
          "These values are too large to calculate. Enter a smaller bill or tip.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Enter the bill, choose or type the tip percentage, and set how many people share it. The calculator shows the tip, the total, and the total per person.",
            "After the first calculation, changing any valid input updates the result immediately. The Calculate button checks the form and marks anything that needs fixing.",
          ],
        },
        {
          heading: "Rounding",
          paragraphs: [
            "The tip is `bill × percentage ÷ 100`, the total is `bill + tip`, and the per-person share is `total ÷ people`. Full precision is kept until the moment it is displayed.",
            "Amounts are shown to two decimals. The per-person share is rounded for display only, so multiplying the shown share by the party size can differ from the shown total by one cent. The tip and total are never added up from rounded parts.",
          ],
        },
        {
          heading: "Splitting and currency",
          paragraphs: [
            "When the party size is one, the result shows the full total without implying a split. With more people, the total is divided evenly, regardless of what each person ordered.",
            "There is no currency selector and no exchange-rate lookup: amounts are plain numbers in the bill's currency. Use the [percentage calculator](/percentage-calculator) to work out a percentage without a bill, or the [discount calculator](/discount-calculator) to take a percentage off a price.",
          ],
        },
        {
          heading: "Assumptions and edge cases",
          items: [
            "The bill may be zero; the tip can be zero or a decimal; the party size must be a whole number of at least one.",
            "Negative bills or tips and fractional party sizes are rejected instead of being silently adjusted.",
            "Very large values are rejected if the result would no longer be a finite number.",
            "Nothing is saved, so a new bill starts from an empty form.",
          ],
        },
      ],
    },
    loanCalculator: {
      title: "Loan Calculator — AppKitX",
      metaDescription:
        "Free loan calculator: estimate the monthly payment, total interest, and total payable for any loan amount, annual rate, and term.",
      name: "Loan Calculator",
      description:
        "Estimate the monthly payment, total interest, and total cost of a loan from the amount, annual rate, and term.",
      cardDescription: "Monthly payments, interest, and total cost.",
      keywords: [
        "loan",
        "mortgage",
        "repayment",
        "interest",
        "monthly payment",
        "principal",
        "home loan",
        "car loan",
        "personal loan",
      ],
      amountLabel: "Loan amount",
      amountHint: "The amount borrowed before interest, in any currency.",
      rateLabel: "Annual interest rate (%)",
      rateHint:
        "The yearly rate charged on the balance. Enter 0 for an interest-free loan.",
      termLabel: "Loan term",
      termHint:
        "How long you have to repay. The term must be between one month and 100 years.",
      termUnitLabel: "Term unit",
      termUnits: {
        years: "Years",
        months: "Months",
      },
      monthlyLabel: "Monthly payment",
      interestLabel: "Total interest",
      totalLabel: "Total payable",
      errors: {
        amount: "Enter a loan amount greater than zero.",
        rate: "Enter an interest rate of 0 or more.",
        term: "Enter a term between 1 month and 1,200 months (100 years).",
      },
      caption: "{amount} at {rate}% over {months} months.",
      copyText:
        "Monthly payment: {monthly}\nTotal interest: {interest}\nTotal payable: {total}",
      formulas: {
        template: "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)",
        describe: "{rate}% ÷ 12 = {monthlyRate}% per month",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Enter the amount borrowed, the annual interest rate, and the repayment term. Select whether the term is in years or months, then choose Calculate. The calculator shows the fixed monthly payment, the total interest over the life of the loan, and the total amount repaid.",
            "The calculator is currency-neutral: it uses whatever currency the amount is entered in and never converts between currencies. If you also want a year-by-year breakdown of how each payment splits between principal and interest, the [EMI calculator](/emi-calculator) adds that schedule. Everything runs in your browser.",
          ],
        },
        {
          heading: "The formula",
          paragraphs: [
            "The monthly payment is the standard annuity formula: `EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)`, where `P` is the principal, `r` is the annual rate divided by 12 and by 100, and `n` is the number of monthly payments.",
            "A zero rate is handled separately: the monthly payment is simply `principal ÷ months`, and the total interest is zero.",
          ],
        },
        {
          heading: "Worked example",
          paragraphs: [
            "A loan of 100,000 at 6% a year over 30 years has `r = 6 ÷ 12 ÷ 100 = 0.005` and `n = 30 × 12 = 360` monthly payments. The monthly payment is about `599.55`, the total repaid is about `215,838`, and the total interest is about `115,838`.",
          ],
        },
        {
          heading: "Assumptions and edge cases",
          items: [
            "The rate stays fixed for the whole term and interest is charged monthly on the outstanding balance. Variable-rate loans, fees, insurance, and taxes are not included. For savings that grow instead of a debt that is repaid, use the [compound interest calculator](/compound-interest-calculator).",
            "The term must be between one month and 1,200 months (100 years). Terms outside that range are rejected with an inline message rather than silently adjusted.",
            "Results are calculated at full precision and rounded to two decimal places only for display. The last payment on a real loan may differ by a few cents because lenders round each instalment.",
            "The calculator is currency-neutral and makes no assumptions about the currency, the payment date, or the lender's own rounding rules.",
          ],
        },
      ],
    },
    emiCalculator: {
      title: "EMI Calculator — AppKitX",
      metaDescription:
        "Free EMI calculator with a full amortization schedule: monthly payment, principal and interest breakdown, outstanding balance, and annual repayment totals.",
      name: "EMI Calculator",
      description:
        "Calculate the monthly EMI, principal and interest split, outstanding balance, and a year-by-year repayment schedule.",
      cardDescription:
        "Monthly EMI, principal/interest split, and amortization schedule.",
      keywords: [
        "emi",
        "emi calculator",
        "loan emi",
        "amortization schedule",
        "repayment schedule",
        "principal and interest",
        "outstanding balance",
        "monthly installment",
        "loan repayment",
        "home loan",
        "car loan",
      ],
      amountLabel: "Loan amount",
      amountHint:
        "The amount borrowed, in any currency. No currency conversion is applied.",
      rateLabel: "Annual interest rate (%)",
      rateHint:
        "The nominal annual rate charged on the reducing balance. Enter 0 for an interest-free loan.",
      tenureLabel: "Loan tenure",
      tenureHint:
        "The repayment period. It must resolve to a whole number of months between 1 and 1,200.",
      tenureUnitLabel: "Tenure unit",
      tenureUnits: {
        years: "Years",
        months: "Months",
      },
      emiLabel: "Monthly EMI",
      principalLabel: "Principal",
      interestLabel: "Total interest",
      totalLabel: "Total repayment",
      breakdownHeading: "Principal vs interest",
      principalShare: "{amount} ({percent}% of total)",
      interestShare: "{amount} ({percent}% of total)",
      scheduleHeading: "Repayment schedule",
      scheduleHint:
        "Grouped by loan year. Expand a year to see monthly installments and the outstanding balance.",
      scheduleEmpty:
        "Calculate a loan to see the year-by-year repayment schedule.",
      yearLabel: "Year {year}",
      openingBalanceLabel: "Opening balance",
      principalPaidLabel: "Principal paid",
      interestPaidLabel: "Interest paid",
      totalPaidLabel: "Total paid",
      closingBalanceLabel: "Closing balance",
      monthlyTableCaption: "Monthly installments for year {year}",
      scheduleScrollLabel:
        "Scrollable monthly installment table for year {year}",
      tableHeaders: {
        paymentNumber: "Payment",
        openingBalance: "Opening balance",
        payment: "EMI / payment",
        interest: "Interest",
        principal: "Principal",
        closingBalance: "Closing balance",
      },
      copySummary: "Copy summary",
      copyText:
        "Loan amount: {amount}\nMonthly EMI: {emi}\nPrincipal: {principal}\nTotal interest: {interest}\nTotal repayment: {total}\nTenure: {months} months",
      caption: "{amount} at {rate}% over {months} months.",
      formulas: {
        template: "EMI = P × r ÷ (1 − (1 + r)⁻ⁿ)",
        describe: "{rate}% ÷ 12 = {monthlyRate}% per month",
      },
      errors: {
        amount: "Enter a loan amount greater than zero.",
        rate: "Enter an interest rate of 0 or more.",
        tenure: "Enter a tenure between 1 and 1,200 whole months.",
        fractionalTenure:
          "The tenure must resolve to a whole number of months.",
        overflow:
          "The result is outside the supported numeric range. Try smaller values.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Enter the amount borrowed, the nominal annual interest rate, and the repayment tenure. Choose whether the tenure is in years or months, then select Calculate. The summary shows the fixed monthly EMI, the principal, total interest, total repayment, and the principal-versus-interest split.",
            "The repayment schedule groups installments by loan year. Expand any year to see each monthly payment, its interest and principal components, and the outstanding balance after that payment. If you only need the monthly payment and total interest, the [loan calculator](/loan-calculator) is a shorter route. Everything runs in your browser.",
          ],
        },
        {
          heading: "Reducing-balance EMI formula",
          paragraphs: [
            "This calculator uses reducing-balance EMI only: `EMI = P × r ÷ (1 − (1 + r)⁻ⁿ)`, where `P` is the principal, `r` is the nominal annual rate divided by 12 and by 100, and `n` is the whole number of monthly installments.",
            "For a zero rate, the EMI is simply `principal ÷ months` and the total interest is zero. Flat-interest loans are not modelled: interest is always charged on the outstanding balance, not on the original principal for the whole term.",
          ],
        },
        {
          heading: "Schedule and rounding",
          paragraphs: [
            "Each month, interest is charged on the opening balance, the EMI is applied, and the remainder reduces the principal. The final installment is adjusted so the outstanding balance closes at exactly zero; it can differ from the regular EMI by a few cents.",
            "Calculations keep full precision internally. The summary, annual totals, and monthly table are rounded to two decimal places only for display, so the displayed rows can differ from the exact total by a small rounding amount.",
          ],
        },
        {
          heading: "Assumptions and limits",
          items: [
            "The annual rate is nominal, fixed for the whole term, and divided by 12. Effective annual rates, variable rates, day-count conventions, fees, insurance, and taxes are not included.",
            "The tenure must resolve to a whole number of months between 1 and 1,200 (100 years). Fractional month totals are rejected rather than rounded.",
            "No prepayments, missed payments, moratoriums, or payment-frequency changes are modelled.",
            "Amounts are currency-neutral and are never converted. Results use the page locale's decimal and thousands separators.",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: [
            "Everything is calculated in your browser. The loan values and schedule are never uploaded, stored in browser storage, or sent to a third-party service.",
          ],
        },
      ],
    },
    compoundInterest: {
      title: "Compound Interest Calculator — AppKitX",
      metaDescription:
        "Free compound interest calculator: project investment growth with optional monthly contributions, compare compounding frequencies, and see year-by-year interest and balances.",
      name: "Compound Interest Calculator",
      description:
        "Calculate the future value of an investment, total contributions, and interest earned with annual, quarterly, monthly, or daily compounding.",
      cardDescription:
        "Investment growth with compounding and monthly contributions.",
      keywords: [
        "compound interest",
        "compound interest calculator",
        "compound growth",
        "investment growth",
        "future value",
        "savings growth",
        "monthly contributions",
        "compounding frequency",
        "interest earned",
        "annual growth",
        "daily compounding",
        "quarterly compounding",
      ],
      principalLabel: "Initial investment",
      principalHint:
        "The starting amount, in any currency. No currency conversion is applied.",
      rateLabel: "Annual interest rate (%)",
      rateHint: "The nominal annual rate. Enter 0 for no interest.",
      durationLabel: "Investment duration",
      durationHint:
        "The projection period. It must resolve to a whole number of months between 1 and 1,200.",
      durationUnitLabel: "Duration unit",
      durationUnits: {
        years: "Years",
        months: "Months",
      },
      frequencyLabel: "Compounding frequency",
      frequencyHint:
        "How often interest is compounded. Daily compounding uses a 365-day year.",
      frequencies: {
        annual: "Annually",
        semiannual: "Semiannually",
        quarterly: "Quarterly",
        monthly: "Monthly",
        daily: "Daily",
      },
      contributionLabel: "Monthly contribution",
      contributionHint:
        "Optional. Leave blank or enter 0 for no monthly contributions.",
      timingLabel: "Contribute at the start of each month",
      timingHint: "Off means contributions are added at the end of each month.",
      finalValueLabel: "Final value",
      initialLabel: "Initial investment",
      contributionsLabel: "Total contributions",
      investedLabel: "Total invested",
      interestLabel: "Interest earned",
      breakdownHeading: "Invested vs interest",
      investedShare: "Total invested: {amount} ({percent}% of final value)",
      interestShare: "Interest earned: {amount} ({percent}% of final value)",
      growthHeading: "Year-by-year growth",
      growthHint:
        "Each row covers 12 months; the final row may cover a partial year.",
      growthEmpty: "Calculate an investment to see the year-by-year growth.",
      growthScrollLabel: "Scrollable year-by-year growth table",
      tableCaption: "Year-by-year investment growth",
      tableHeaders: {
        year: "Year",
        openingBalance: "Opening balance",
        contributions: "Contributions",
        interest: "Interest earned",
        closingBalance: "Closing balance",
      },
      yearLabel: "Year {year}",
      partialYearLabel: "Year {year} ({duration})",
      monthSingular: "month",
      monthPlural: "months",
      copySummary: "Copy summary",
      copyText:
        "Initial investment: {initial}\nAnnual interest rate: {rate}%\nCompounding: {frequency}\nDuration: {duration}\nFinal value: {final}\nTotal invested: {invested}\nInterest earned: {interest}",
      copyTextWithContributions:
        "Initial investment: {initial}\nMonthly contribution: {contribution}\nTotal contributions: {contributions}\nContribution timing: {timing}\nAnnual interest rate: {rate}%\nCompounding: {frequency}\nDuration: {duration}\nFinal value: {final}\nTotal invested: {invested}\nInterest earned: {interest}",
      caption: "{amount} at {rate}% over {duration}.",
      captionWithContributions:
        "{amount} at {rate}% over {duration}, with {contribution} monthly.",
      formulas: {
        template: "A = P × (1 + r/m)^(m×t)",
        describe:
          "{rate}% nominal = {monthlyRate}% per month after compounding.",
      },
      timingValues: {
        end: "End of month",
        beginning: "Beginning of month",
      },
      errors: {
        principal: "Enter an initial investment of 0 or more.",
        noInvestment:
          "Enter an initial investment or a monthly contribution greater than zero.",
        rate: "Enter an interest rate of 0 or more.",
        duration: "Enter a duration between 1 and 1,200 whole months.",
        fractionalDuration:
          "The duration must resolve to a whole number of months.",
        contribution: "Enter a monthly contribution of 0 or more.",
        frequency: "Choose a supported compounding frequency.",
        timing: "Choose a supported contribution timing.",
        overflow:
          "The result is outside the supported numeric range. Try smaller values.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Enter the initial investment, nominal annual rate, duration, and compounding frequency. Optionally add a monthly contribution and choose whether it is made at the start or end of each month. Select Calculate to see the final value, total invested, interest earned, and a year-by-year growth table.",
            "Everything runs in your browser. Changing any input clears the previous result so the numbers on screen always match the current inputs. For a long-horizon projection that includes ages and inflation, use the [retirement calculator](/retirement-calculator).",
          ],
        },
        {
          heading: "What compound interest means",
          paragraphs: [
            "Compound interest is interest earned on both the original amount and the interest already accumulated. Over time, the balance grows faster than with simple interest because each period's interest becomes part of the base for the next period. To work backwards from a savings target, use the [savings goal calculator](/savings-goal-calculator).",
          ],
        },
        {
          heading: "Compound interest formula",
          paragraphs: [
            "The projection uses `A = P × (1 + r/m)^(m×t)`, where `P` is the initial investment, `r` is the nominal annual rate, `m` is the number of compounding periods per year, and `t` is the duration in years.",
            "The selected compounding frequency defines an equivalent monthly growth factor `g = (1 + r/m)^(m/12)`. Interest is accrued monthly at `i = g − 1`, so monthly contributions and annual rows use the same rate. This is a projection convention, not a bank statement or an exact interest-credit-date model.",
          ],
        },
        {
          heading: "Contributions and timing",
          paragraphs: [
            "Monthly contributions use the future-value formula for an ordinary annuity: `FV = C × ((g^N − 1) ÷ i)`. With beginning-of-month timing, each contribution earns one extra month of growth, so the result is multiplied by `g`.",
            "End-of-month is the default. If you enter no contribution, the result is a pure lump-sum projection.",
          ],
        },
        {
          heading: "Compounding frequency",
          paragraphs: [
            "Annual, semiannual, quarterly, monthly, and daily compounding use `m = 1, 2, 4, 12, and 365`. For the same nominal rate, a higher frequency produces a slightly higher effective annual yield. Daily compounding uses a fixed 365-day year; leap years are intentionally ignored.",
            "Partial years are expressed as whole months. The annual table groups 12 months at a time, and the final row may cover fewer than 12 months.",
          ],
        },
        {
          heading: "Assumptions and limits",
          items: [
            "The annual rate is nominal, fixed for the whole duration, and compounded at the selected frequency.",
            "Contributions are monthly only and are made at the start or end of each month. No withdrawals, step-ups, missed contributions, fees, taxes, insurance, or inflation are modelled.",
            "The calculator is currency-neutral. It does not convert currencies or add a currency symbol.",
            "Results use full precision internally and are rounded to two decimal places only for display, so displayed components may differ from the exact total by a small rounding amount.",
            "The duration must resolve to a whole number of months between 1 and 1,200 (100 years).",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: [
            "Everything is calculated in your browser. Your investment values and growth table are never uploaded, stored in browser storage, or sent to a third-party service.",
          ],
        },
      ],
    },
    savingsGoal: {
      title: "Savings Goal Calculator — AppKitX",
      metaDescription:
        "Free savings goal calculator: find the monthly amount you need to save to reach a target, with optional interest and a year-by-year savings plan.",
      name: "Savings Goal Calculator",
      description:
        "Calculate the monthly savings required to reach a financial goal, with optional interest and a year-by-year plan.",
      cardDescription: "Monthly savings needed to reach a target.",
      keywords: [
        "savings goal calculator",
        "savings target calculator",
        "monthly savings calculator",
        "how much to save monthly",
        "savings plan calculator",
        "reach savings goal",
        "calculate savings target",
        "savings goal",
        "monthly savings",
        "target savings",
        "required monthly savings",
      ],
      targetLabel: "Savings goal",
      targetHint:
        "The amount you want to reach, in any currency. No currency conversion is applied.",
      currentLabel: "Current savings",
      currentHint:
        "What you have already set aside. Leave blank if you are starting from zero.",
      rateLabel: "Annual interest rate (%)",
      rateHint:
        "The nominal annual rate. Leave blank or enter 0 if your savings do not earn interest.",
      durationLabel: "Target duration",
      durationHint:
        "How long you have to reach the goal. It must resolve to a whole number of months between 1 and 1,200.",
      durationUnitLabel: "Duration unit",
      durationUnits: {
        years: "Years",
        months: "Months",
      },
      frequencyLabel: "Compounding frequency",
      frequencyHint:
        "How often interest is compounded. Daily compounding uses a 365-day year.",
      frequencies: {
        annual: "Annually",
        semiannual: "Semiannually",
        quarterly: "Quarterly",
        monthly: "Monthly",
        daily: "Daily",
      },
      timingLabel: "Contribute at the start of each month",
      timingHint: "Off means contributions are added at the end of each month.",
      requiredMonthlyLabel: "Required monthly savings",
      targetResultLabel: "Target amount",
      currentResultLabel: "Current savings",
      contributionsLabel: "Total contributions",
      interestLabel: "Interest earned",
      finalLabel: "Projected final savings",
      remainingLabel: "Remaining amount",
      progressLabel: "Savings progress",
      successAlreadyReached: "Your current savings already meet this goal.",
      successInterestOnly:
        "No monthly savings required — your current savings are projected to reach the goal through interest alone.",
      growthHeading: "Annual savings plan",
      growthHint:
        "Each row covers 12 months; the final row may cover a partial year.",
      growthEmpty: "Calculate a savings plan to see the annual breakdown.",
      growthScrollLabel: "Scrollable annual savings plan table",
      tableCaption: "Annual savings plan",
      tableHeaders: {
        year: "Year",
        openingBalance: "Opening balance",
        contributions: "Contributions",
        interest: "Interest earned",
        closingBalance: "Closing balance",
        progress: "Progress",
      },
      yearLabel: "Year {year}",
      partialYearLabel: "Year {year} ({duration})",
      monthSingular: "month",
      monthPlural: "months",
      copySummary: "Copy summary",
      copyText:
        "Savings goal: {target}\nCurrent savings: {current}\nAnnual interest rate: {rate}%\nCompounding: {frequency}\nDuration: {duration}\nContribution timing: {timing}\nRequired monthly savings: {required}\nTotal contributions: {contributions}\nInterest earned: {interest}\nProjected final savings: {final}",
      caption: "{amount} goal over {duration}.",
      formulas: {
        template: "C = (FV − P × g^N) × i ÷ (g^N − 1)",
        describe:
          "{rate}% nominal = {monthlyRate}% per month after compounding.",
      },
      timingValues: {
        end: "End of month",
        beginning: "Beginning of month",
      },
      errors: {
        target: "Enter a savings goal greater than zero.",
        current: "Enter current savings of 0 or more.",
        rate: "Enter an interest rate of 0 or more.",
        duration: "Enter a target duration between 1 and 1,200 whole months.",
        fractionalDuration:
          "The duration must resolve to a whole number of months.",
        frequency: "Choose a supported compounding frequency.",
        timing: "Choose a supported contribution timing.",
        overflow:
          "The result is outside the supported numeric range. Try smaller values.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Enter your savings goal, current savings, nominal annual rate, target duration, and compounding frequency. Choose whether monthly savings are added at the start or end of each month, then select Calculate. The calculator shows the required monthly savings, the projected final balance, and a year-by-year plan.",
            "Everything runs in your browser. Changing any input clears the previous result so the figures on screen always match the current inputs. If the goal is retirement, the [retirement calculator](/retirement-calculator) adds ages and inflation.",
          ],
        },
        {
          heading: "How required monthly savings are calculated",
          paragraphs: [
            "The target is reduced by the future value of your current savings, `FV_initial = P × g^N`. The remainder is divided by the future-value factor of a monthly annuity. End-of-month savings use `((g^N − 1) ÷ i)`; beginning-of-month savings use the same factor multiplied by `g`.",
            "When the interest rate is zero, the required amount is simply `(FV − P) ÷ N`.",
            "If your current savings already meet the goal, the required monthly amount is zero. If they are projected to reach the goal through interest alone, no monthly savings are required and the annual projection is still shown.",
          ],
        },
        {
          heading: "Interest, compounding, and timing",
          paragraphs: [
            "The selected compounding frequency defines an equivalent monthly growth factor `g = (1 + r/m)^(m/12)`. Interest is accrued monthly at `i = g − 1`, matching the [compound interest calculator](/compound-interest-calculator). Daily compounding uses a fixed 365-day year; leap years are ignored.",
            "Beginning-of-month savings earn interest in the month they are added. End-of-month savings begin earning in the following month.",
          ],
        },
        {
          heading: "Rounding and reaching the target",
          paragraphs: [
            "The required monthly amount is rounded up to the next cent. The annual plan is then rebuilt with that rounded amount, so the projected final balance reaches or slightly exceeds the target. It never falls short because of rounding.",
            "A projected balance above the target is a small surplus from rounding up, not an error.",
          ],
        },
        {
          heading: "Assumptions and limits",
          items: [
            "The annual rate is nominal, fixed for the whole duration, and compounded at the selected frequency.",
            "Savings are monthly only and are made at the start or end of each month. No withdrawals, missed savings, step-ups, fees, taxes, insurance, or inflation are modelled.",
            "The calculator is currency-neutral. It does not convert currencies or add a currency symbol.",
            "Results use full precision internally. Money is shown with two decimal places, so the annual rows can differ from the exact totals by a small rounding amount.",
            "The duration must resolve to a whole number of months between 1 and 1,200 (100 years).",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: [
            "Everything is calculated in your browser. Your savings goal, current savings, and annual plan are never uploaded, stored in browser storage, or sent to a third-party service.",
          ],
        },
      ],
    },
    retirementCalculator: {
      title: "Retirement Calculator — AppKitX",
      metaDescription:
        "Free retirement calculator: project your retirement corpus from current savings and monthly contributions, or find the monthly savings needed to reach a target.",
      name: "Retirement Calculator",
      description:
        "Project your retirement corpus from current savings and monthly contributions, or calculate the monthly savings needed to reach a target.",
      cardDescription:
        "Projected retirement corpus and required monthly savings.",
      keywords: [
        "retirement calculator",
        "retirement corpus calculator",
        "retirement savings calculator",
        "how much to save for retirement",
        "retirement projection",
        "retirement corpus",
        "monthly retirement savings",
        "required retirement savings",
        "retirement planning calculator",
        "projected retirement savings",
        "savings needed for retirement",
        "retirement calculator by age",
      ],
      modeLegend: "Calculation mode",
      modes: {
        projection: {
          optionLabel: "Projected corpus",
          hint: "Estimate the corpus you could accumulate by retirement.",
        },
        required: {
          optionLabel: "Required monthly savings",
          hint: "Find the monthly amount needed to reach a target corpus.",
        },
      },
      currentAgeLabel: "Current age",
      currentAgeHint: "Your age today in whole years, between 18 and 99.",
      retirementAgeLabel: "Retirement age",
      retirementAgeHint:
        "The age you plan to stop saving for retirement, in whole years. It must be later than your current age.",
      currentSavingsLabel: "Current retirement savings",
      currentSavingsHint:
        "What you have already set aside for retirement, in any currency. Leave blank if you are starting from zero.",
      contributionLabel: "Monthly contribution",
      contributionHint:
        "The amount you add each month, in any currency. Leave blank if you do not contribute monthly.",
      targetLabel: "Target retirement corpus",
      targetHint:
        "The nominal amount you want to reach by retirement, in any currency. No currency conversion is applied.",
      rateLabel: "Expected annual return (%)",
      rateHint:
        "A nominal annual return you assume, not a guaranteed rate. Leave blank or enter 0 to assume no growth.",
      inflationLabel: "Expected annual inflation (%)",
      inflationHint:
        "Optional. Adds an inflation-adjusted estimate in today's money; the nominal projection does not change. Leave blank to skip it.",
      assumptionsHeading: "Assumptions",
      frequencyLabel: "Compounding frequency",
      frequencyHint:
        "How often the return is compounded. Daily compounding uses a 365-day year.",
      frequencies: {
        annual: "Annually",
        semiannual: "Semiannually",
        quarterly: "Quarterly",
        monthly: "Monthly",
        daily: "Daily",
      },
      timingLabel: "Contribute at the start of each month",
      timingHint: "Off means contributions are added at the end of each month.",
      projectedCorpusLabel: "Projected retirement corpus",
      requiredMonthlyLabel: "Required monthly savings",
      targetResultLabel: "Nominal target corpus",
      currentResultLabel: "Current retirement savings",
      contributionsLabel: "Total future contributions",
      investedLabel: "Total invested",
      interestLabel: "Projected investment growth",
      projectedResultLabel: "Projected corpus at retirement",
      realValueLabel: "Inflation-adjusted value",
      realTargetLabel: "Inflation-adjusted target",
      yearsLabel: "Years to retirement",
      yearsValue: "{count} years",
      yearValue: "{count} year",
      successAlreadyCovered:
        "Your current retirement savings already meet the target. No monthly contribution is required under these assumptions.",
      successInterestOnly:
        "No monthly contribution required — your current savings are projected to reach the target through growth alone.",
      growthHeading: "Annual retirement projection",
      growthHint:
        "Each row covers 12 months and shows the age reached at the end of that year. Values are nominal.",
      growthEmpty: "Calculate a projection to see the annual breakdown.",
      growthScrollLabel: "Scrollable annual retirement projection table",
      tableCaption: "Annual retirement projection",
      tableHeaders: {
        age: "Age",
        year: "Year",
        openingBalance: "Opening balance",
        contributions: "Contributions",
        interest: "Investment growth",
        closingBalance: "Closing balance",
      },
      ageLabel: "Age {age}",
      copySummary: "Copy summary",
      copyTextProjection:
        "Retirement projection\nCurrent age: {currentAge}\nRetirement age: {retirementAge}\nCurrent retirement savings: {current}\nMonthly contribution: {contribution}\nExpected annual return: {rate}%\nCompounding: {frequency}\nContribution timing: {timing}\nYears to retirement: {duration}\nProjected retirement corpus: {corpus}\nTotal invested: {invested}\nProjected investment growth: {growth}",
      copyTextRequired:
        "Retirement savings plan\nCurrent age: {currentAge}\nRetirement age: {retirementAge}\nCurrent retirement savings: {current}\nNominal target corpus: {target}\nExpected annual return: {rate}%\nCompounding: {frequency}\nContribution timing: {timing}\nYears to retirement: {duration}\nRequired monthly savings: {required}\nTotal future contributions: {contributions}\nTotal invested: {invested}\nProjected investment growth: {growth}\nProjected corpus at retirement: {corpus}",
      copyRealLine: "Inflation-adjusted value: {value}",
      copyRealTargetLine: "Inflation-adjusted target: {value}",
      captionProjection: "Projected corpus of {corpus} at age {age}.",
      captionRequired: "{required} per month to reach {target} by age {age}.",
      formulas: {
        projection: {
          template: "FV = P × g^N + C × ((g^N − 1) ÷ i) × k",
          describe:
            "{rate}% nominal = {monthlyRate}% per month after compounding.",
        },
        required: {
          template: "C = (T − P × g^N) × i ÷ ((g^N − 1) × k)",
          describe:
            "{rate}% nominal = {monthlyRate}% per month after compounding.",
        },
      },
      timingValues: {
        end: "End of month",
        beginning: "Beginning of month",
      },
      errors: {
        currentAge: "Enter a current age between 18 and 99.",
        retirementAge: "Enter a retirement age between 19 and 100.",
        retirementOrder: "Retirement age must be later than current age.",
        savings: "Enter current retirement savings of 0 or more.",
        contribution: "Enter a monthly contribution of 0 or more.",
        target: "Enter a target retirement corpus greater than zero.",
        rate: "Enter an expected annual return of 0 or more.",
        inflation: "Enter an expected annual inflation rate of 0 or more.",
        frequency: "Choose a supported compounding frequency.",
        timing: "Choose a supported contribution timing.",
        noInvestment:
          "Enter current retirement savings or a monthly contribution greater than zero.",
        overflow:
          "The result is outside the supported numeric range. Try smaller values.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Enter your current age, retirement age, and current retirement savings. In projected corpus mode, add a monthly contribution and see what you could accumulate by retirement. In required monthly savings mode, enter a nominal target corpus and see the monthly amount needed to reach it.",
            "Everything runs in your browser. Changing any input clears the previous result so the figures on screen always match the current inputs. For a shorter-term goal, use the [savings goal calculator](/savings-goal-calculator).",
          ],
        },
        {
          heading: "Projected corpus and required monthly savings",
          paragraphs: [
            "The horizon is the whole number of years between your current age and retirement age, converted to months: `N = (retirementAge − currentAge) × 12`. Current savings grow for the full horizon: `FV_existing = P × g^N`.",
            "In projected corpus mode, the corpus is `FV = P × g^N + C × ((g^N − 1) ÷ i) × k`, where `C` is the monthly contribution and `k` is 1 for end-of-month contributions or `g` for beginning-of-month contributions.",
            "In required monthly savings mode, the target is reduced by the future value of current savings and divided by the same annuity factor: `C = (T − P × g^N) × i ÷ ((g^N − 1) × k)`. When the return is zero, the required amount is simply `(T − P) ÷ N`.",
          ],
        },
        {
          heading: "Return, compounding, and timing",
          paragraphs: [
            "The selected compounding frequency defines an equivalent monthly growth factor `g = (1 + r/m)^(m/12)`. Interest is accrued monthly at `i = g − 1`, matching the [compound interest calculator](/compound-interest-calculator). Daily compounding uses a fixed 365-day year; leap years are ignored.",
            "Beginning-of-month contributions earn growth in the month they are added. End-of-month contributions begin earning in the following month.",
          ],
        },
        {
          heading: "Inflation-adjusted values",
          paragraphs: [
            "Inflation-adjusted values are estimates of today's purchasing power. The nominal projection is calculated separately.",
            "Entering an inflation rate does not change the nominal return, the nominal projection, or the target. It only adds `nominal ÷ (1 + inflation)^years` as a second view. The annual table stays nominal.",
            "The target corpus is always nominal. The inflation-adjusted target shows what that nominal amount is worth in today's money, not a target that changes automatically.",
          ],
        },
        {
          heading: "Assumptions and limits",
          items: [
            "The expected annual return is a nominal assumption you enter. It is not a guarantee, a forecast, or personalized investment advice.",
            "Contributions are monthly only and constant for the whole horizon. No annual contribution increases, withdrawals, missed contributions, fees, taxes, insurance, pensions, government benefits, or healthcare costs are modelled.",
            "Ages are whole years. The projection horizon is 1 to 82 years (12 to 984 months).",
            "The required monthly amount is rounded up to the next cent and the projection is rebuilt with that amount, so the final balance reaches or slightly exceeds the target.",
            "The calculator is currency-neutral. It does not convert currencies or add a currency symbol.",
            "Results use full precision internally. Money is shown with two decimal places, so annual rows can differ from exact totals by a small rounding amount.",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: [
            "Everything is calculated in your browser. Your ages, savings, contributions, and annual projection are never uploaded, stored in browser storage, or sent to a third-party service.",
          ],
        },
      ],
    },
    scientificCalculator: {
      title: "Scientific Calculator — AppKitX",
      metaDescription:
        "Free scientific calculator: evaluate expressions with parentheses, powers, roots, logarithms, trigonometry, and constants, in degrees or radians.",
      name: "Scientific Calculator",
      description:
        "Evaluate scientific expressions with parentheses, powers, roots, logarithms, trigonometry, and constants — in degrees or radians.",
      cardDescription: "Expressions, trigonometry, logarithms, and constants.",
      keywords: [
        "scientific calculator",
        "scientific",
        "trigonometry",
        "sine",
        "cosine",
        "tangent",
        "logarithm",
        "factorial",
        "power",
        "root",
        "parentheses",
        "degrees",
        "radians",
        "math calculator",
      ],
      angleModeLegend: "Angle mode",
      angleModes: {
        degrees: "Degrees",
        radians: "Radians",
      },
      angleModeHint:
        "Trigonometric functions and inverse results use the selected angle mode.",
      expressionLabel: "Expression",
      expressionHint:
        "Use + − × ÷, parentheses, functions, and constants. Percent is postfix: 50% = 0.5. ± negates the whole expression.",
      expressionPlaceholder: "e.g. sin(30) + 2^3",
      keypadLabel: "Calculator keypad",
      functionKeys: {
        sin: { label: "sin", ariaLabel: "Sine" },
        cos: { label: "cos", ariaLabel: "Cosine" },
        tan: { label: "tan", ariaLabel: "Tangent" },
        asin: { label: "sin⁻¹", ariaLabel: "Inverse sine" },
        acos: { label: "cos⁻¹", ariaLabel: "Inverse cosine" },
        atan: { label: "tan⁻¹", ariaLabel: "Inverse tangent" },
        sinh: { label: "sinh", ariaLabel: "Hyperbolic sine" },
        cosh: { label: "cosh", ariaLabel: "Hyperbolic cosine" },
        tanh: { label: "tanh", ariaLabel: "Hyperbolic tangent" },
        ln: { label: "ln", ariaLabel: "Natural logarithm" },
        log: { label: "log", ariaLabel: "Base-10 logarithm" },
        exp: { label: "eˣ", ariaLabel: "Exponential" },
        sqrt: { label: "√", ariaLabel: "Square root" },
        cbrt: { label: "∛", ariaLabel: "Cube root" },
        root: { label: "ⁿ√", ariaLabel: "Nth root" },
        abs: { label: "|x|", ariaLabel: "Absolute value" },
        reciprocal: { label: "1/x", ariaLabel: "Reciprocal" },
        square: { label: "x²", ariaLabel: "Square" },
        cube: { label: "x³", ariaLabel: "Cube" },
        power: { label: "xʸ", ariaLabel: "Power" },
        factorial: { label: "n!", ariaLabel: "Factorial" },
        percent: { label: "%", ariaLabel: "Percent" },
        pi: { label: "π", ariaLabel: "Pi" },
        e: { label: "e", ariaLabel: "Euler's number" },
      },
      controlKeys: {
        add: { label: "+", ariaLabel: "Add" },
        subtract: { label: "−", ariaLabel: "Subtract" },
        multiply: { label: "×", ariaLabel: "Multiply" },
        divide: { label: "÷", ariaLabel: "Divide" },
        openParenthesis: { label: "(", ariaLabel: "Open parenthesis" },
        closeParenthesis: { label: ")", ariaLabel: "Close parenthesis" },
        comma: { label: ",", ariaLabel: "Comma" },
        decimal: { label: ".", ariaLabel: "Decimal point" },
        sign: { label: "±", ariaLabel: "Toggle sign" },
        clear: { label: "C", ariaLabel: "Clear" },
        backspace: { label: "⌫", ariaLabel: "Backspace" },
        equals: { label: "=", ariaLabel: "Equals" },
      },
      resultCaption: "{expression} = {result}",
      historyHeading: "History",
      historyHint:
        "Up to 20 calculations, stored only in this browser session.",
      historyEmpty: "No calculations yet.",
      historyResultLabel: "Result",
      useExpression: "Use expression",
      useResult: "Use result",
      keyboardHelp:
        "Type an expression, press Enter to calculate, and press Esc to clear.",
      errors: {
        empty: "Enter an expression.",
        invalid: "Check the expression and try again.",
        limits: "The expression is too long or too deeply nested.",
        "division-by-zero": "Division by zero is undefined.",
        domain: "This operation is undefined for those values.",
        overflow: "The result is outside the supported numeric range.",
        "factorial-range":
          "Factorial is defined only for whole numbers from 0 to 170.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Type an expression or use the keypad. The calculator follows standard precedence: parentheses first, then powers, then multiplication and division, then addition and subtraction.",
            "Press Equals or Enter to evaluate. Successful calculations are added to a history that lasts for this browser session, and any stored result can be reused in a new expression.",
          ],
        },
        {
          heading: "Scientific operations and angle mode",
          paragraphs: [
            "Use powers with `^`, roots with `sqrt`, `cbrt`, or `root(n, x)`, and functions such as `sin`, `ln`, `abs`, and `exp`. Factorial uses the postfix `!`; percent is also postfix, so `50%` means 0.5.",
            "Trigonometric input and inverse trigonometric output follow the selected angle mode. Hyperbolic functions are independent of the angle mode.",
          ],
        },
        {
          heading: "Precision and limits",
          paragraphs: [
            "Calculations use full double precision. Displayed results are rounded to 12 significant digits and switch to scientific notation for very large or very small values; history reuse stores 15 significant digits.",
            "Factorials are limited to whole numbers from 0 to 170. Expressions are limited to 500 characters and 32 nested levels. Division by zero, invalid domains, and non-finite results are rejected with an inline message.",
          ],
        },
        {
          heading: "History and keyboard",
          paragraphs: [
            "History is kept in memory for the current page session only. Reuse a stored expression to edit it, or insert its result into a new calculation.",
            "The expression field accepts keyboard input: Enter evaluates, Esc clears, and Backspace edits as usual.",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: [
            "Everything is calculated in your browser. Expressions and history are never uploaded, stored in browser storage, or sent to a third-party service.",
          ],
        },
      ],
    },
    bmiCalculator: {
      title: "BMI Calculator — AppKitX",
      metaDescription:
        "Free adult BMI calculator for metric and imperial measurements: enter weight and height to see BMI, category and a plain-language explanation. No account needed.",
      name: "BMI Calculator",
      description:
        "Calculate adult BMI from metric or imperial measurements, with a clear category and a screening-only explanation.",
      cardDescription:
        "Calculate adult BMI from metric or imperial measurements.",
      keywords: [
        "bmi",
        "bmi calculator",
        "body mass index",
        "healthy weight",
        "underweight",
        "overweight",
        "obesity",
        "adult bmi",
        "metric",
        "imperial",
      ],
      unitLegend: "Units",
      units: {
        metric: "Metric",
        imperial: "Imperial",
      },
      unitHint:
        "Switching units converts the current measurements when they are complete.",
      unitConverted:
        "Measurements converted to the selected units. Select Calculate to update the result.",
      unitReset: "Units changed. Enter the measurements in the new units.",
      metricWeightLabel: "Weight (kg)",
      metricHeightLabel: "Height (cm)",
      imperialWeightLabel: "Weight (lb)",
      feetLabel: "Feet (ft)",
      inchesLabel: "Inches (in)",
      metricWeightPlaceholder: "70",
      metricHeightPlaceholder: "175",
      imperialWeightPlaceholder: "154",
      feetPlaceholder: "5",
      inchesPlaceholder: "9",
      inputHint:
        "Decimals are allowed. The calculation keeps full precision and rounds only the displayed BMI.",
      imperialHint:
        "Inches must be between 0 and 11; feet must be a whole number.",
      calculate: "Calculate BMI",
      reset: "Clear",
      resultLabel: "Result",
      resultUnit: "BMI",
      emptyTitle: "No result yet",
      emptyHint: "Enter your measurements and calculate to see BMI.",
      categories: {
        underweight: {
          label: "Underweight",
          explanation:
            "Below the standard adult screening range. BMI alone does not explain why.",
        },
        healthy: {
          label: "Healthy weight",
          explanation: "Within the standard adult screening range.",
        },
        overweight: {
          label: "Overweight",
          explanation:
            "Above the standard adult screening range. BMI does not distinguish muscle from fat.",
        },
        obesity: {
          label: "Obesity",
          explanation:
            "In the obesity screening range. A healthcare professional can assess what this means in context.",
        },
      },
      disclaimerTitle: "BMI is a screening tool, not a diagnosis.",
      disclaimerBody:
        "BMI does not measure body fat directly or distinguish fat from muscle. It may be less suitable for athletes, older adults and some other groups, and these adult categories do not apply to children or teenagers, who need age- and sex-specific percentiles. Do not use BMI alone to make medical decisions.",
      errors: {
        weightRequired: "Enter your weight.",
        weightInvalid: "Enter a valid weight.",
        weightRangeMetric: "Enter a weight between 20 and 400 kg.",
        weightRangeImperial: "Enter a weight between 44 and 882 lb.",
        heightRequired: "Enter your height.",
        heightInvalid: "Enter a valid height.",
        heightRangeMetric: "Enter a height between 100 and 250 cm.",
        feetRequired: "Enter the feet part of your height.",
        feetInvalid: "Enter feet as a whole number.",
        inchesRequired: "Enter the inches part of your height.",
        inchesInvalid: "Enter a valid number of inches.",
        inchesRange: "Inches must be between 0 and 11.",
        heightRangeImperial:
          "Enter a height between about 3 ft 3 in and 8 ft 2 in.",
        invalidNumber: "Enter a valid number.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Choose metric or imperial units, enter your weight and height, and select Calculate BMI. The result shows BMI to one decimal place plus the adult screening category.",
            "Metric uses `BMI = weight (kg) / height (m)²`; imperial uses `BMI = 703 × weight (lb) / height (in)²`. The category is based on the unrounded BMI, so a value that displays as 25.0 is still classified from its exact value.",
          ],
        },
        {
          heading: "What the result means",
          paragraphs: ["The standard adult categories are:"],
          items: [
            "Below 18.5 — underweight.",
            "18.5 to below 25 — healthy weight.",
            "25 to below 30 — overweight.",
            "30 or above — obesity.",
          ],
        },
        {
          heading: "Metric and imperial units",
          paragraphs: [
            "Switching units converts complete measurements using 1 kg = 2.20462 lb, 1 in = 2.54 cm and 12 in = 1 ft. The result is cleared so you can confirm the converted values before recalculating.",
            "If the current fields are incomplete or invalid, switching units clears the fields and asks you to enter the measurements in the selected units. For other conversions, use the [unit converter](/unit-converter).",
          ],
        },
        {
          heading: "Health information and limitations",
          paragraphs: [
            "BMI is a screening measure, not a diagnosis. It does not measure body fat directly or distinguish fat from muscle, so it may be less suitable for athletes, older adults and some other populations.",
            "These adult categories are not intended for children or teenagers; pediatric assessment requires age- and sex-specific BMI percentiles. BMI alone should not be used to make medical decisions.",
            "This calculator does not provide treatment, diet or personalized medical advice.",
          ],
        },
        {
          heading: "Examples",
          paragraphs: [
            "70 kg at 175 cm gives BMI 22.9, in the healthy weight category.",
            "154 lb at 5 ft 9 in gives BMI 22.7, also in the healthy weight category.",
            "86.6 kg at 170 cm gives an unrounded BMI of 29.97; it displays as 30.0 but remains in the overweight category because classification uses the unrounded value.",
          ],
        },
      ],
    },
    attendanceCalculator: {
      title: "Attendance Percentage Calculator — AppKitX",
      metaDescription:
        "Free attendance calculator: enter classes attended and held to see your attendance percentage, how many classes you can miss at 75%, and how many to attend to reach your target.",
      name: "Attendance Percentage Calculator",
      description:
        "Check your attendance percentage, how many classes you can miss, and how many classes to attend to reach your target.",
      cardDescription:
        "Attendance percentage, skippable classes, and recovery count.",
      keywords: [
        "attendance",
        "attendance calculator",
        "attendance percentage",
        "attendance percentage calculator",
        "bunk calculator",
        "bunk",
        "75 attendance",
        "classes attended",
        "college attendance",
        "how many classes can i miss",
      ],
      attendedLabel: "Classes attended",
      attendedHint: "Classes you have attended so far.",
      totalLabel: "Classes held",
      totalHint: "Total classes held so far, including the ones you missed.",
      targetLabel: "Required attendance (%)",
      targetHint: "Most colleges require 75%. Check your institution's rule.",
      targetPlaceholder: "75",
      currentLabel: "Current attendance",
      canMissLabel: "Classes you can miss",
      mustAttendLabel: "Classes to reach target",
      unreachableValue: "Not possible",
      summaryCanMiss:
        "You are above the {target}% target. You can miss {count} more {classWord}.",
      summaryNoMiss:
        "You are at or above the {target}% target, but you cannot miss another class.",
      summaryRecover:
        "You are below the {target}% target. Attend {count} {classWord} in a row to reach it.",
      summaryUnreachable:
        "A class has already been missed, so 100% attendance is no longer reachable.",
      classOne: "class",
      classMany: "classes",
      privacyTitle: "Calculated locally",
      privacyBody:
        "Class counts and the target stay in this browser. Nothing is uploaded or stored.",
      errors: {
        attendedRequired: "Enter the classes attended.",
        attendedInvalid: "Enter a whole number of classes.",
        attendedRange: "Enter a number of classes between 0 and 10,000.",
        totalRequired: "Enter the classes held.",
        totalInvalid: "Enter a whole number of classes.",
        totalRange: "Enter a number of classes between 1 and 10,000.",
        targetRequired: "Enter the required attendance.",
        targetInvalid: "Enter a valid percentage.",
        targetRange: "Enter a percentage between 1 and 100.",
        attendedExceedsTotal: "Classes attended cannot exceed classes held.",
      },
      sections: [
        {
          heading: "How attendance percentage is calculated",
          paragraphs: [
            "Attendance = classes attended ÷ classes held × 100. If you attended 38 of 50 classes, your attendance is `38 ÷ 50 = 76%`.",
            "Only classes actually held count. Cancelled classes, holidays, and future classes are not in the denominator.",
          ],
        },
        {
          heading: "How many classes you can miss",
          paragraphs: [
            "Attending a class raises both numbers; missing one adds only to the total. That is why a high percentage can still leave no room to skip.",
            "At 9 attended out of 10 and a 75% target, you can miss 2 classes: `9 ÷ 12 = 75%`. At the same 9 out of 10 with an 80% target, you can miss only 1.",
          ],
        },
        {
          heading: "Worked attendance scenarios",
          paragraphs: [
            "These examples all use a 75% target; enter your own attended and total counts to check a different target.",
          ],
          items: [
            "9 attended out of 10: you can miss 2 more classes — `9 ÷ 12 = 75%`. At an 80% target you can miss only 1.",
            "3 attended out of 4: you can miss 0 classes — missing the next class gives `3 ÷ 5 = 60%`.",
            "7 attended out of 10: you are below target and need to attend 2 classes in a row — `9 ÷ 12 = 75%`.",
            "0 attended out of 10: you need to attend 30 classes in a row — `30 ÷ 40 = 75%`.",
            "30 attended out of 40: you are exactly at `75%` and can miss 0 classes — the next miss gives `30 ÷ 41 = 73.17%`.",
            "24 attended out of 30: you are at `80%` and can miss 2 classes — `24 ÷ 32 = 75%`.",
          ],
        },
        {
          heading: "Getting back to the target",
          paragraphs: [
            "If you are below the target, every future class you attend adds one to both numbers, so the percentage moves gradually.",
            "At 7 attended out of 10 with a 75% target, attending 2 classes in a row gives `9 ÷ 12 = 75%`. From 0 out of 10 you need 30 classes.",
          ],
        },
        {
          heading: "Why 75% is the usual target",
          paragraphs: [
            "Many Indian universities and CBSE require 75% attendance to sit exams. Some colleges set 80% or 85%.",
            "Medical leave, duty leave, and condonation are handled by institution rules this calculator does not know. Use the official number before you rely on the result.",
          ],
        },
        {
          heading: "What this calculator does not do",
          paragraphs: [
            "It does not track attendance per subject, weight some classes more than others, or apply rounding and condonation rules.",
            "If you need a percentage of marks, use the [percentage calculator](/percentage-calculator). To convert a CGPA, use the [CGPA calculator](/cgpa-calculator).",
            "Everything runs in your browser; the class counts and target are not uploaded or stored.",
          ],
        },
      ],
    },
    marksCalculator: {
      title: "Marks Percentage Calculator — AppKitX",
      metaDescription:
        "Free marks percentage calculator: turn exam marks into a percentage from one total, or add each subject's marks and maximums to get the aggregate percentage.",
      name: "Marks Percentage Calculator",
      description:
        "Turn exam marks into a percentage from one total, or add each subject's marks to get the aggregate.",
      cardDescription:
        "Exam marks to a percentage, overall or subject by subject.",
      keywords: [
        "marks percentage",
        "marks percentage calculator",
        "percentage calculator of marks",
        "marks to percentage",
        "calculate percentage of marks",
        "6 subjects",
        "subject wise percentage",
        "exam marks percentage",
        "obtained marks",
        "total marks",
      ],
      modeLegend: "Mode",
      overallOption: "One total",
      subjectsOption: "Subject-wise",
      obtainedLabel: "Marks obtained",
      obtainedHint: "Marks you scored out of the maximum.",
      maxLabel: "Maximum marks",
      maxHint: "The total the exam or term is marked out of.",
      subjectsHint:
        "Add one row per subject, up to {count}. Each subject's maximum starts at 100.",
      subjectLabel: "Subject {count}",
      subjectObtainedLabel: "Marks obtained",
      subjectMaxLabel: "Out of",
      addSubject: "Add subject",
      removeSubject: "Remove subject {count}",
      resultLabel: "Percentage",
      obtainedTotalLabel: "Marks obtained",
      maxTotalLabel: "Maximum marks",
      summary: "You scored {obtained} of {max} marks — {percentage}%.",
      privacyTitle: "Calculated locally",
      privacyBody:
        "Marks and maximums stay in this browser. Nothing is uploaded or stored.",
      errors: {
        obtainedRequired: "Enter the marks obtained.",
        obtainedInvalid: "Enter a valid number of marks.",
        obtainedRange: "Enter marks between 0 and 100,000.",
        maxRequired: "Enter the maximum marks.",
        maxInvalid: "Enter a valid maximum marks value.",
        maxRange: "Enter a maximum between 1 and 100,000.",
        obtainedExceedsMax: "Marks obtained cannot exceed the maximum marks.",
        subjectRequired: "Enter the marks for at least one subject.",
        tooManySubjects: "Use 12 subjects or fewer.",
      },
      sections: [
        {
          heading: "How to calculate percentage of marks",
          paragraphs: [
            "Percentage = marks obtained ÷ maximum marks × 100. If you scored 380 out of 500, that is `380 ÷ 500 = 76%`.",
            "Use the one-total mode when the exam already gives you a single total. Use subject-wise mode when you only have the marks for each subject.",
          ],
        },
        {
          heading: "Adding marks subject by subject",
          paragraphs: [
            "Each row has its own maximum, so a 30-mark practical and a 70-mark theory paper can sit next to a 100-mark subject. The calculator sums every obtained mark and every maximum, then divides the two totals.",
            "Six subjects out of 100 with 78, 85, 92, 67, 88 and 90 give `500 ÷ 600 = 83.33%`.",
          ],
        },
        {
          heading: "Worked percentage examples",
          items: [
            "Single total: `456 ÷ 500 × 100 = 91.2%`.",
            "Six subjects out of 100: `78 + 85 + 92 + 67 + 88 + 90 = 500`; `500 ÷ 600 × 100 = 83.33%`.",
            "Mixed maximums: a practical of 26 out of 30 and a theory paper of 58 out of 70 give `84 ÷ 100 × 100 = 84%`.",
            "Subject-wise with different totals: 45 out of 50, 38 out of 50 and 72 out of 100 give `155 ÷ 200 × 100 = 77.5%`.",
            "Exam out of 750: `612 ÷ 750 × 100 = 81.6%`.",
          ],
        },
        {
          heading: "Percentage, percentile, and CGPA",
          paragraphs: [
            "A percentage is the share of marks you scored. A percentile compares your rank with other candidates, and a CGPA is a grade-point average, not a mark total. The same exam can produce very different percentile and percentage values.",
            "If you already have a CGPA, use the [CGPA to percentage calculator](/cgpa-calculator). For a plain part-of-a-whole percentage, use the [percentage calculator](/percentage-calculator).",
          ],
        },
        {
          heading: "Rounding and board rules",
          paragraphs: [
            "The calculator divides your exact totals and shows two decimals. Boards and universities may round to the nearest whole number, drop decimals, or weight internal assessment before publishing a final result.",
            "Enter the marks the way they appear on your mark sheet. If your institution applies grace marks, moderation, or best-of-five rules, use the adjusted marks rather than the raw ones.",
          ],
        },
        {
          heading: "What this calculator does not do",
          paragraphs: [
            "It does not convert marks into grades, divisions, or GPA, and it does not know your board's rounding, moderation, or subject-weighting rules. It also does not track attendance; use the [attendance calculator](/attendance-calculator) for that.",
            "Everything runs in your browser; the marks and maximums are not uploaded or stored.",
          ],
        },
      ],
    },
    cgpaCalculator: {
      title: "CGPA to Percentage Calculator — AppKitX",
      metaDescription:
        "Free CGPA to percentage calculator: convert a 10-point CGPA to a percentage with the CBSE 9.5 multiplier or a custom multiplier, and convert a percentage back to CGPA.",
      name: "CGPA to Percentage Calculator",
      description:
        "Convert a CGPA to a percentage and back, using the CBSE 9.5 multiplier or the multiplier your university specifies.",
      cardDescription:
        "Convert CGPA to percentage and back with a custom multiplier.",
      keywords: [
        "cgpa",
        "cgpa to percentage",
        "cgpa calculator",
        "percentage to cgpa",
        "cbse cgpa",
        "grade point average",
        "marks percentage",
        "university cgpa",
      ],
      modeLegend: "Mode",
      modes: {
        "cgpa-to-percentage": {
          optionLabel: "CGPA → percentage",
          valueLabel: "CGPA",
          valueHint: "Your cumulative grade point average, for example 8.2.",
        },
        "percentage-to-cgpa": {
          optionLabel: "Percentage → CGPA",
          valueLabel: "Percentage (%)",
          valueHint: "Your percentage, for example 77.9.",
        },
      },
      multiplierLabel: "Multiplier",
      multiplierHint:
        "CBSE uses 9.5. Many universities use 10. Enter the multiplier your institution specifies.",
      multiplierPlaceholder: "9.5",
      unitPercentage: "%",
      unitCgpa: "CGPA",
      captionCgpaToPercentage: "{value} CGPA with a {multiplier} multiplier.",
      captionPercentageToCgpa: "{value}% divided by {multiplier}.",
      formulas: {
        "cgpa-to-percentage": "CGPA × multiplier",
        "percentage-to-cgpa": "Percentage ÷ multiplier",
      },
      errors: {
        valueRequired: "Enter a value.",
        valueInvalid: "Enter a valid number.",
        valueRange: "Enter a value between 0 and 100.",
        multiplierRequired: "Enter a multiplier.",
        multiplierInvalid: "Enter a valid multiplier.",
        multiplierRange: "Enter a multiplier between 1 and 100.",
      },
      sections: [
        {
          heading: "How the conversion works",
          paragraphs: [
            "Percentage = CGPA × multiplier. The multiplier is the only thing that changes between institutions: CBSE and many Indian boards publish 9.5, while a number of universities use 10.",
            "The calculator keeps full precision and rounds only the displayed result to two decimal places. `8.2 × 9.5 = 77.9` and `9.0 × 9.5 = 85.5`.",
            "There is no single national formula. A CGPA from one university is not directly comparable with a CGPA from another unless both use the same scale and the same multiplier.",
          ],
        },
        {
          heading: "Which multiplier should you use",
          paragraphs: [
            "Use the multiplier printed on your marksheet, transcript, or university conversion policy. If the policy does not state one, ask the examination cell before using the result in an application.",
            "Common conventions: CBSE 9.5, many universities 10, and some engineering colleges a formula with a fixed deduction such as `(CGPA − 0.75) × 10`. That last one is not a plain multiplier, so this calculator cannot apply it; use the official formula in that case.",
          ],
        },
        {
          heading: "University and board conversion rules",
          paragraphs: [
            "The rules below are common examples published by the institutions. Always confirm the scheme or regulation year printed on your grade card, because several universities use different formulas for older and newer batches.",
          ],
          items: [
            "CBSE Class X (indicative): `percentage = CGPA × 9.5` — 8.2 CGPA becomes `77.9%`.",
            "VTU B.E./B.Tech 2015, 2017 and 2018 schemes: `percentage = (CGPA − 0.75) × 10` — 8.2 CGPA becomes `74.5%`.",
            "VTU 2021 and 2022 schemes: `percentage = CGPA × 10` — 8.2 CGPA becomes `82%`.",
            "KTU B.Tech 2019 scheme (amended in June 2023): `percentage = CGPA × 10` — 8.2 CGPA becomes `82%`. The earlier KTU rule was `10 × CGPA − 2.5`.",
            "Anna University (R2015, R2018 and R2019 university departments, and R2021 affiliated colleges): `percentage = CGPA × 10` — 8.2 CGPA becomes `82%`.",
            "JNTU Hyderabad B.Tech (R22 and R25 regulations): `percentage = (CGPA − 0.5) × 10` — 8.2 CGPA becomes `77%`. JNTU Kakinada and JNTU Anantapur are separate universities with their own rules.",
            "Delhi University: UGCF-2022 undergraduate programmes use `Grand CGPA × 10`; older CBCS undergraduate and PG programmes use `CGPA × 9.5`.",
          ],
        },
        {
          heading: "When your university uses another formula",
          paragraphs: [
            "Mumbai University's January 2026 circular discontinued formula-based CGPA to percentage conversion for the programmes it covers and moved to a marks-based conversion certificate. Request the current certificate from your college rather than applying an older formula.",
            "Other universities and autonomous colleges can also differ. When no rule is printed on your marksheet or transcript, ask the examination cell before you enter the percentage on an application form.",
          ],
        },
        {
          heading: "Converting percentage back to CGPA",
          paragraphs: [
            "Divide the percentage by the same multiplier: `CGPA = percentage ÷ multiplier`. Using the same multiplier in both directions returns the original CGPA.",
            "A conversion with a different multiplier will not return the original value. That is expected: the multiplier is an institutional policy choice, not a mathematical constant.",
          ],
        },
        {
          heading: "Worked examples",
          items: [
            "`8.2 × 9.5 = 77.9%` — CBSE multiplier.",
            "`9.0 × 9.5 = 85.5%`.",
            "`7.5 × 10 = 75%` — a university that uses 10.",
            "`82 ÷ 9.5 = 8.63 CGPA` — the reverse direction.",
            "`75 ÷ 10 = 7.5 CGPA`.",
          ],
        },
        {
          heading: "What this calculator does not do",
          paragraphs: [
            "It does not know your university's rules. It applies the multiplier you enter and nothing else.",
            "It does not weight courses by credits. For a credit-weighted GPA, use the [GPA calculator](/gpa-calculator).",
            "It does not convert marks to a percentage. If you have scored marks, use the [percentage calculator](/percentage-calculator).",
            "Everything runs in your browser; the CGPA, percentage, and multiplier are not uploaded or stored.",
          ],
        },
      ],
    },
    gpaCalculator: {
      title: "GPA Calculator — AppKitX",
      metaDescription:
        "Free weighted GPA calculator: enter course credits and grades, choose a 4.0 or custom grading scale, and see GPA, total credits and course count. No account needed.",
      name: "GPA Calculator",
      description:
        "Calculate a credit-weighted GPA from course grades and credits, with a configurable grading scale.",
      cardDescription: "Calculate weighted GPA from course credits and grades.",
      keywords: [
        "gpa",
        "gpa calculator",
        "weighted gpa",
        "grade point average",
        "college gpa",
        "university gpa",
        "credit hours",
        "grading scale",
        "semester gpa",
      ],
      coursesHeading: "Courses",
      courseLimit: "Up to 30 courses.",
      emptyRowsHint:
        "Completely empty rows are ignored; any row with a name, credits or grade must be complete.",
      addCourse: "Add course",
      removeCourse: "Remove course {index}",
      courseNameLabel: "Course {index} name (optional)",
      courseNamePlaceholder: "e.g. Biology",
      creditsLabel: "Credits {index}",
      creditsPlaceholder: "3",
      gradeLabel: "Grade {index}",
      gradePlaceholder: "Select grade",
      gradePoints: "{points} points",
      calculate: "Calculate GPA",
      reset: "Reset",
      activeScaleLabel: "Active grading scale",
      activeScaleDisplay: "{name} · maximum {max}",
      defaultScaleName: "4.0 letter scale",
      defaultScaleNote:
        "Common example scale — check your institution's policy.",
      scaleEditorSummary: "Customize grading scale",
      scaleNameLabel: "Scale name",
      scaleNamePlaceholder: "e.g. 4.0 letter scale",
      scaleMaxLabel: "Scale maximum",
      scaleMaxHint:
        "Use the maximum points your institution awards. The default is 4.0.",
      scaleGradesLabel: "Grade mappings",
      scaleGradeLabel: "Grade {index}",
      scalePointsLabel: "Points {index}",
      addGrade: "Add grade",
      removeGrade: "Remove grade {index}",
      applyScale: "Apply scale",
      resetScale: "Reset to default",
      scaleApplied: "Grading scale applied.",
      scaleAppliedInvalidated:
        "Grading scale applied. Re-select the grades marked below.",
      scaleReset: "Default 4.0 scale restored.",
      scaleResetInvalidated:
        "Default 4.0 scale restored. Re-select the grades marked below.",
      resultLabel: "Result",
      gpaUnit: "GPA",
      totalCreditsLabel: "Total credits",
      coursesIncludedLabel: "Courses included",
      scaleUsedLabel: "Grading scale",
      courseCountOne: "{count} course",
      courseCountMany: "{count} courses",
      emptyTitle: "No GPA yet",
      emptyHint: "Add courses and select Calculate GPA.",
      privacyTitle: "Calculated locally",
      privacyBody:
        "Course names, credits, grades and the GPA stay in this browser. Nothing is uploaded or stored.",
      errors: {
        noCourses: "Add at least one course with credits and a grade.",
        creditsRequired: "Enter credit hours.",
        creditsInvalid: "Enter valid credit hours.",
        creditsRange: "Enter credit hours between 0.1 and 30.",
        gradeRequired: "Select a grade.",
        gradeUnknown: "Choose a grade from the active scale.",
        gradeInvalidated:
          "This grade is no longer in the active scale. Select a grade again.",
        scaleNameRequired: "Enter a scale name.",
        scaleMaxInvalid: "Enter a valid scale maximum.",
        scaleMaxRange: "Enter a scale maximum of 100 or less.",
        noGrades: "Add at least one valid grade.",
        scaleGradeRequired: "Enter a grade label.",
        scaleGradeDuplicate: "Grade labels must be unique.",
        scalePointsInvalid: "Enter valid grade points.",
        scalePointsRange:
          "Grade points cannot exceed the scale maximum of {max}.",
      },
      sections: [
        {
          heading: "How weighted GPA works",
          paragraphs: [
            "GPA is a credit-weighted average: each course's grade points are multiplied by its credit hours, the results are added, and the total is divided by the sum of the credits.",
            "The formula is `GPA = Σ(credits × grade points) / Σ(credits)`. The calculation keeps full precision and rounds only the displayed GPA to two decimal places.",
            "For percentage-based marks, the [percentage calculator](/percentage-calculator) can convert values or compare scores before you map them to your institution's grade scale.",
          ],
        },
        {
          heading: "Credits and course rows",
          paragraphs: [
            "Enter 0.1–30 credit hours per course. Course names are optional. Completely empty rows are ignored, but any row with a name, credits or grade must be complete.",
            "Up to 30 courses can be included in one calculation. A partial GPA is never shown: every non-empty row must be valid before a result appears.",
          ],
        },
        {
          heading: "Grading scales differ",
          paragraphs: [
            "The default 4.0 letter scale is a common example, not a universal standard. Institutions and countries use different grade labels, point values, maxima and weighting rules.",
            "Use the scale editor to set the name, maximum and mappings for your institution. Changing the scale updates the grade options; if a selected label no longer exists, the affected course is marked and its grade must be selected again.",
          ],
        },
        {
          heading: "Academic policy",
          paragraphs: [
            "This calculator reports the weighted GPA from the values you enter. It does not apply institution-specific rules such as repeated courses, pass/fail handling, transfer credit, grade replacement, rounding policies or honors weighting.",
            "Check your institution's official policy before using the result for academic decisions.",
          ],
        },
        {
          heading: "Examples",
          paragraphs: [
            "3 credits at A (4.0), 4 credits at B (3.0) and 3 credits at C (2.0) give GPA 3.00 across 10 credits.",
            "1.5 credits at A (4.0) and 2.5 credits at B (3.0) give GPA 3.38 across 4 credits.",
            "A zero-point grade remains in the denominator: 3 credits at A and 3 credits at F give GPA 2.00.",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: [
            "Course names, credits, grades and the calculated GPA are processed in this browser. They are never uploaded, stored in browser storage or included in an analytics event.",
          ],
        },
      ],
    },
    sgpaCalculator: {
      title: "SGPA Calculator — AppKitX",
      metaDescription:
        "Free SGPA calculator: enter semester course credits and grade points on a 10-point or custom scale, and get your credit-weighted SGPA, total credits and course count. No account needed.",
      name: "SGPA Calculator",
      description:
        "Calculate a credit-weighted SGPA for your semester from course grades and credits, with an editable 10-point grading scale.",
      cardDescription:
        "Calculate semester SGPA from course credits and grades.",
      keywords: [
        "sgpa",
        "sgpa calculator",
        "semester gpa",
        "semester grade point average",
        "how to calculate sgpa",
        "credit weighted sgpa",
        "10 point grading scale",
        "college sgpa",
        "university sgpa",
        "semester result calculator",
      ],
      coursesHeading: "Semester courses",
      courseLimit: "Up to 30 courses.",
      emptyRowsHint:
        "Completely empty rows are ignored; any row with a name, credits or grade must be complete.",
      addCourse: "Add course",
      removeCourse: "Remove course {index}",
      courseNameLabel: "Course {index} name (optional)",
      courseNamePlaceholder: "e.g. Data Structures",
      creditsLabel: "Credits {index}",
      creditsPlaceholder: "3",
      gradeLabel: "Grade {index}",
      gradePlaceholder: "Select grade",
      gradePoints: "{points} points",
      calculate: "Calculate SGPA",
      reset: "Reset",
      activeScaleLabel: "Active grading scale",
      activeScaleDisplay: "{name} · maximum {max}",
      defaultScaleName: "10-point example scale",
      defaultScaleNote:
        "Common example mapping — check your institution's policy.",
      scaleEditorSummary: "Customize grading scale",
      scaleNameLabel: "Scale name",
      scaleNamePlaceholder: "e.g. 10-point university scale",
      scaleMaxLabel: "Scale maximum",
      scaleMaxHint:
        "Use the maximum grade points your institution awards. The default example is 10.0.",
      scaleGradesLabel: "Grade mappings",
      scaleGradeLabel: "Grade {index}",
      scalePointsLabel: "Points {index}",
      addGrade: "Add grade",
      removeGrade: "Remove grade {index}",
      applyScale: "Apply scale",
      resetScale: "Reset to default",
      scaleApplied: "Grading scale applied.",
      scaleAppliedInvalidated:
        "Grading scale applied. Re-select the grades marked below.",
      scaleReset: "Default 10.0 scale restored.",
      scaleResetInvalidated:
        "Default 10.0 scale restored. Re-select the grades marked below.",
      resultLabel: "Result",
      gpaUnit: "SGPA",
      totalCreditsLabel: "Total credits",
      coursesIncludedLabel: "Courses included",
      scaleUsedLabel: "Grading scale",
      courseCountOne: "{count} course",
      courseCountMany: "{count} courses",
      emptyTitle: "No SGPA yet",
      emptyHint: "Add courses and select Calculate SGPA.",
      privacyTitle: "Calculated locally",
      privacyBody:
        "Course names, credits, grades and the SGPA stay in this browser. Nothing is uploaded or stored.",
      errors: {
        noCourses: "Add at least one course with credits and a grade.",
        creditsRequired: "Enter credit hours.",
        creditsInvalid: "Enter valid credit hours.",
        creditsRange: "Enter credit hours between 0.1 and 30.",
        gradeRequired: "Select a grade.",
        gradeUnknown: "Choose a grade from the active scale.",
        gradeInvalidated:
          "This grade is no longer in the active scale. Select a grade again.",
        scaleNameRequired: "Enter a scale name.",
        scaleMaxInvalid: "Enter a valid scale maximum.",
        scaleMaxRange: "Enter a scale maximum of 100 or less.",
        noGrades: "Add at least one valid grade.",
        scaleGradeRequired: "Enter a grade label.",
        scaleGradeDuplicate: "Grade labels must be unique.",
        scalePointsInvalid: "Enter valid grade points.",
        scalePointsRange:
          "Grade points cannot exceed the scale maximum of {max}.",
      },
      sections: [
        {
          heading: "How SGPA is calculated",
          paragraphs: [
            "SGPA is a credit-weighted average of the grade points earned in one semester: multiply each course's grade points by its credits, add the results, and divide by the total credits.",
            "The formula is `SGPA = Σ(credits × grade points) / Σ(credits)`. The calculation keeps full precision and rounds only the displayed SGPA to two decimal places.",
          ],
        },
        {
          heading: "Credits, courses and grading scale",
          paragraphs: [
            "Enter 0.1–30 credit hours per course. Course names are optional. Completely empty rows are ignored, but any row with a name, credits or grade must be complete. Up to 30 courses can be included in one calculation, and a partial SGPA is never shown.",
            "The default 10-point scale is a common example, not a universal standard. Universities differ in grade letters, point values, maxima and weighting rules. Use the scale editor to match your institution; changing the scale keeps valid selections and marks grades that must be selected again.",
          ],
        },
        {
          heading: "SGPA vs CGPA and GPA",
          paragraphs: [
            "SGPA covers one semester; CGPA is usually the credit-weighted average of your semester grade points across the programme. This page calculates the semester value only and does not apply your university's own rounding, credit multipliers or CGPA rules.",
            "For a 4.0 or custom-scale course average, use the [GPA calculator](/gpa-calculator); to convert a CGPA to a percentage using your university's official multiplier, use the [CGPA calculator](/cgpa-calculator).",
          ],
        },
        {
          heading: "Examples",
          paragraphs: [
            "Four courses: 4 credits at O (10), 3 credits at A (9), 3 credits at B (8) and 2 credits at P (4) give `(40 + 27 + 24 + 8) ÷ 12 = 8.25 SGPA`.",
            "A zero-point grade stays in the denominator: 3 credits at O (10) and 3 credits at F (0) give `30 ÷ 6 = 5.00 SGPA`.",
            "Decimal credits work the same way: 1.5 credits at O (10) and 2.5 credits at A (9) give `(15 + 22.5) ÷ 4 = 9.375`, displayed as 9.38.",
          ],
        },
        {
          heading: "Academic policy and limits",
          items: [
            "The calculator reports the weighted SGPA from the values you enter. It does not apply institution-specific rules such as repeated courses, pass/fail handling, transfer credit, grace marks, grade replacement, relative grading or rounding policies.",
            "Check your institution's official policy and grade card before using the result for academic decisions.",
            "Negative, zero or fractional invalid credits and unknown grades are rejected rather than silently dropped.",
            "The scale maximum is capped at 100; grade points cannot be negative, non-finite or above the scale maximum, and grade labels must be unique ignoring case.",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: [
            "Course names, credits, grades and the calculated SGPA are processed in this browser. They are never uploaded, stored in browser storage or included in an analytics event.",
          ],
        },
      ],
    },
    unitConverter: {
      title: "Unit Converter — AppKitX",
      metaDescription:
        "Free unit converter for length, weight, temperature, area, and volume: convert metres to feet, kilograms to pounds, square metres to square feet, litres to US gallons, and more.",
      name: "Unit Converter",
      description:
        "Convert length, weight, temperature, area, and volume with precise, browser-based calculations.",
      cardDescription:
        "Length, weight, temperature, area, and volume conversions.",
      keywords: [
        "unit converter",
        "length",
        "weight",
        "mass",
        "temperature",
        "area",
        "volume",
        "metric",
        "imperial",
        "meters",
        "feet",
        "kilograms",
        "pounds",
        "celsius",
        "fahrenheit",
        "inches",
        "miles",
        "ounces",
        "kelvin",
        "square meters",
        "square feet",
        "acres",
        "hectares",
        "liters",
        "milliliters",
        "US gallons",
        "cups",
        "fluid ounces",
      ],
      categoryLegend: "Conversion",
      categories: {
        length: "Length",
        weight: "Weight",
        temperature: "Temperature",
        area: "Area",
        volume: "Volume",
      },
      units: {
        length: {
          mm: "Millimeter",
          cm: "Centimeter",
          m: "Meter",
          km: "Kilometer",
          in: "Inch",
          ft: "Foot",
          yd: "Yard",
          mi: "Mile",
        },
        weight: {
          mg: "Milligram",
          g: "Gram",
          kg: "Kilogram",
          t: "Metric ton",
          oz: "Ounce",
          lb: "Pound",
          st: "Stone",
        },
        temperature: {
          c: "Celsius",
          f: "Fahrenheit",
          k: "Kelvin",
        },
        area: {
          cm2: "Square centimeter",
          m2: "Square meter",
          km2: "Square kilometer",
          ft2: "Square foot",
          yd2: "Square yard",
          ac: "Acre",
          ha: "Hectare",
        },
        volume: {
          ml: "Milliliter",
          l: "Liter",
          m3: "Cubic meter",
          tsp: "US teaspoon",
          tbsp: "US tablespoon",
          floz: "US fluid ounce",
          cup: "US cup",
          pt: "US pint",
          qt: "US quart",
          gal: "US gallon",
        },
      },
      valueLabel: "Value",
      valueHint: "The number you want to convert.",
      fromLabel: "From",
      toLabel: "To",
      errors: {
        belowAbsoluteZero:
          "Temperature must be at or above absolute zero (−273.15 °C, −459.67 °F, or 0 K).",
      },
      caption: "{value} {from} = {result} {to}",
      copyText: "{value} {from} = {result} {to}",
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Choose one of the five conversion categories — length, weight, temperature, area, or volume — enter the value, and pick the units on both sides. Select Calculate to see the converted value and the same conversion written out in full.",
            "Everything runs in your browser. Values are converted as entered, so negative numbers work as expected for differences; for temperature they are checked against absolute zero.",
          ],
        },
        {
          heading: "Length and weight",
          paragraphs: [
            "Length and weight conversions multiply by exact definitions: `1 in = 2.54 cm`, `1 ft = 0.3048 m`, `1 mi = 1.609344 km`, `1 lb = 0.45359237 kg`, and `1 oz = 28.349523125 g`. Metric units use the standard prefixes, and `1 st = 14 lb`.",
          ],
        },
        {
          heading: "Area",
          paragraphs: [
            "Area uses square units, so each factor is the corresponding linear definition squared: `1 ft² = 0.3048² m² = 0.09290304 m²` and `1 yd² = 0.9144² m² = 0.83612736 m²`.",
            "`1 hectare = 10,000 m²`, and `1 acre = 4,840 yd² = 4,046.8564224 m²` using the international yard. Acre and hectare are land measures; neither is a metric prefix of the other.",
          ],
        },
        {
          heading: "Volume",
          paragraphs: [
            "Volume uses cubic metres internally: `1 L = 0.001 m³` and `1 mL = 0.000001 m³`. Litres and millilitres are exact subdivisions of the cubic metre.",
            "The US volume units are US customary, not UK imperial. `1 US gallon = 231 in³ = 3.785411784 L`; the US fluid ounce, cup, pint, quart, tablespoon, and teaspoon are exact fractions of that gallon. A US cup is 236.5882365 mL — not the 240 mL US legal cup or the 250 mL metric cup.",
            "UK imperial gallons, pints, and fluid ounces are not included in this release, and neither are US dry measures. The `US` qualifier appears in every US unit name and symbol so a conversion cannot be read as imperial by mistake.",
          ],
        },
        {
          heading: "Temperature",
          paragraphs: [
            "Temperature is affine, not a simple ratio: `°F = °C × 9/5 + 32` and `K = °C + 273.15`. That is why doubling a Celsius value does not double the heat. Values below absolute zero are rejected instead of producing an impossible result.",
          ],
        },
        {
          heading: "Precision and assumptions",
          items: [
            "Results keep full precision internally and are shown with up to 10 significant digits, so small values stay readable and exact definitions do not collect rounding noise.",
            "Calculations use IEEE-754 floating-point numbers. Displayed values are rounded for readability and are not a claim of exact decimal arithmetic for every result.",
            "The converter handles length, weight, temperature, area, and volume only — for speed, use the [speed converter](/speed-converter). It does not handle pressure, energy, or currency, and it never guesses a unit from the input.",
            "US customary volume units are labelled `US` in both the unit name and the symbol. Unqualified terms such as “gallon” or “cup” are avoided because they mean different volumes in other systems.",
            "Displayed numbers follow the page language: a decimal comma in Spanish and a decimal point in English.",
          ],
        },
      ],
    },
    speedConverter: {
      title: "Speed Converter — AppKitX",
      metaDescription:
        "Free speed converter for kilometers per hour, miles per hour, meters per second, feet per second, and knots — with exact results in your browser.",
      name: "Speed Converter",
      description:
        "Convert speeds between kilometers per hour, miles per hour, meters per second, feet per second, and knots.",
      cardDescription: "Convert between km/h, mph, m/s, ft/s, and knots.",
      keywords: [
        "speed",
        "velocity",
        "speed converter",
        "km/h",
        "kph",
        "mph",
        "m/s",
        "ft/s",
        "knots",
        "kilometers per hour",
        "miles per hour",
        "meters per second",
        "feet per second",
        "convert speed",
      ],
      units: {
        kmh: "Kilometer per hour",
        mph: "Mile per hour",
        ms: "Meter per second",
        fts: "Foot per second",
        kn: "Knot",
      },
      valueLabel: "Speed",
      valueHint: "The speed you want to convert.",
      fromLabel: "From",
      toLabel: "To",
      caption: "{value} {from} = {result} {to}",
      copyText: "{value} {from} = {result} {to}",
      resultOverflow:
        "The converted value is outside the supported numeric range. Try a value closer to zero.",
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Enter the speed, choose the unit it is in and the unit you want, then select Calculate. The result appears with the same conversion written out in full, and you can copy it with one click.",
            "Everything runs in your browser. The converter keeps full precision internally and rounds only the displayed result. For length, weight, temperature, area, and volume, use the [unit converter](/unit-converter).",
          ],
        },
        {
          heading: "Exact definitions",
          paragraphs: [
            "All five units are linear, so each conversion is a single multiplication: `1 m/s = 3.6 km/h`, `1 mph = 1.609344 km/h`, `1 ft/s = 1.09728 km/h`, and `1 kn = 1.852 km/h`.",
            "A knot is one nautical mile per hour, not a statute mile per hour, which is why `1 kn = 1.150779448 mph`.",
          ],
        },
        {
          heading: "Precision and assumptions",
          items: [
            "Results keep full precision internally and are shown with up to 10 significant digits, so small values stay readable and exact definitions do not collect rounding noise.",
            "Negative values are treated as signed velocities: they convert normally instead of being rejected.",
            "Displayed numbers follow the page language: a decimal comma in Spanish and a decimal point in English.",
          ],
        },
      ],
    },
    base64: {
      title: "Base64 Encoder — AppKitX",
      metaDescription:
        "Free Base64 encoder and decoder: convert text to Base64 and decode Base64 back to text, with UTF-8 support — everything runs in your browser.",
      name: "Base64 Encoder",
      description:
        "Convert text to Base64 and decode Base64 back to text — UTF-8 safe, with optional padding and URL-safe input.",
      cardDescription: "Encode text to Base64 and decode Base64 back to text.",
      keywords: [
        "base64",
        "encode",
        "decode",
        "encoder",
        "decoder",
        "convert",
        "text",
      ],
      modeLegend: "Mode",
      modes: {
        encode: {
          optionLabel: "Encode",
          inputLabel: "Text",
          inputHint: "Text is encoded as UTF-8 before converting to Base64.",
          outputLabel: "Base64",
          action: "Encode",
        },
        decode: {
          optionLabel: "Decode",
          inputLabel: "Base64",
          inputHint:
            "Standard or URL-safe Base64; padding is optional and whitespace is ignored.",
          outputLabel: "Text",
          action: "Decode",
        },
      },
      clear: "Clear",
      errors: {
        emptyEncode: "Enter the text you want to encode.",
        emptyDecode: "Enter the Base64 you want to decode.",
        invalid: "This isn't valid Base64 — check the characters and padding.",
      },
      statusIn: "Input: {count} characters",
      statusOut: "Output: {count} characters",
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Paste or type into the input pane, choose Encode or Decode, and select the action. The result appears in the output pane and can be copied with one click.",
            "Everything runs in your browser: the text you paste is never sent to a server.",
          ],
        },
        {
          heading: "What Base64 is",
          paragraphs: [
            "Base64 represents data as 64 printable characters — `A–Z`, `a–z`, `0–9`, `+`, and `/` — so binary content can travel through text-only formats such as JSON, XML, email, and URLs.",
            "Base64 is an encoding, not encryption: anyone can decode it, so it must not be used to protect data. If the encoded content is JSON, the [JSON formatter](/json-formatter) can validate and pretty-print it after decoding, and generated identifiers such as [UUIDs](/uuid-generator) are often carried this way through text-only systems.",
          ],
        },
        {
          heading: "Encoding text safely",
          paragraphs: [
            "Text is first converted to UTF-8 bytes and then to Base64, so accented characters, CJK text, and emoji convert correctly.",
            "Decoding converts the bytes back as UTF-8. Input whose bytes are not valid UTF-8 is rejected instead of producing garbled characters.",
          ],
        },
        {
          heading: "Assumptions and edge cases",
          items: [
            "Whitespace and line breaks in Base64 input are ignored, so wrapped output from other tools decodes as-is.",
            "Padding is optional: both `aGVsbG8=` and `aGVsbG8` decode to the same text.",
            "The URL-safe alphabet replaces `+` and `/` with `-` and `_`; it is accepted when decoding, while encoded output always uses the standard alphabet with padding.",
            "Characters outside the alphabet, misplaced padding, and byte sequences that are not valid UTF-8 are rejected with an inline message.",
            "Nothing is compressed, encrypted, or uploaded: text is converted entirely in your browser.",
            "A short Base64 string is plain text, so it can be carried in a [QR code](/qr-code-generator); longer payloads exceed QR capacity.",
          ],
        },
      ],
    },
    json: {
      title: "JSON Formatter — AppKitX",
      metaDescription:
        "Free JSON formatter: format JSON with two-space indentation, minify it, and get clear errors with line and column when the input is invalid.",
      name: "JSON Formatter",
      description:
        "Format JSON with two-space indentation, minify it, or check it for errors with line and column positions.",
      cardDescription: "Format, minify, and validate JSON in your browser.",
      keywords: [
        "json",
        "format",
        "formatter",
        "minify",
        "validate",
        "pretty print",
        "beautify",
      ],
      modeLegend: "Mode",
      modes: {
        format: { optionLabel: "Format", action: "Format" },
        minify: { optionLabel: "Minify", action: "Minify" },
      },
      inputLabel: "JSON",
      inputHint:
        "Paste or type JSON; invalid input is reported with a position when available.",
      outputLabel: "Output",
      clear: "Clear",
      errors: {
        empty: "Enter JSON to format.",
        invalid:
          "This isn't valid JSON — check for missing quotes, commas, or brackets.",
        invalidAt: "Invalid JSON at line {line}, column {column}.",
      },
      statusIn: "Input: {count} characters",
      statusOut: "Output: {count} characters",
      statusValid: "Valid JSON",
      statusInvalid: "Invalid JSON",
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Paste or type JSON into the input pane, choose Format or Minify, and select the action. The result appears in the output pane, ready to copy.",
            "Everything runs in your browser: the JSON you paste is never sent to a server.",
          ],
        },
        {
          heading: "Formatting",
          paragraphs: [
            "Format re-prints the document with two-space indentation and line breaks, so nested objects and arrays are easy to read. Keys keep their original order.",
          ],
        },
        {
          heading: "Minifying",
          paragraphs: [
            "Minify removes all insignificant whitespace and produces the smallest text that represents the same data — useful before pasting JSON into configuration files or API payloads. If the result has to travel through a text-only channel, encode it with the [Base64 encoder](/base64-encoder).",
          ],
        },
        {
          heading: "Assumptions and edge cases",
          items: [
            "Only whitespace changes: formatting and minifying re-indent the original tokens, so keys, string escapes, number literals, and order stay exact — including 64-bit IDs above JavaScript's safe integer limit.",
            "Any valid JSON value works — objects, arrays, strings, numbers, booleans, and `null`.",
            "Duplicate keys keep the last value, matching `JSON.parse` behavior in browsers.",
            "When the input is invalid, the message shows the line and column where parsing stopped when that position can be determined, and the output pane is cleared with Copy disabled so an older result cannot be copied by mistake.",
            "The input is only parsed as data — never evaluated — and results are rendered as plain text.",
          ],
        },
      ],
    },
    xmlFormatter: {
      title: "XML Formatter — AppKitX",
      metaDescription:
        "Free XML formatter and validator: beautify or minify XML in your browser with 2- or 4-space indentation. Namespaces, comments, CDATA, processing instructions, and mixed content are preserved.",
      name: "XML Formatter",
      description:
        "Format, minify, and validate XML with namespace, comment, CDATA, and mixed-content preservation — entirely in your browser.",
      cardDescription: "Format, minify, and validate XML in your browser.",
      keywords: [
        "xml formatter",
        "format xml",
        "beautify xml",
        "xml validator",
        "minify xml",
        "xml pretty print",
        "xml editor",
        "validate xml",
      ],
      inputLabel: "XML input",
      inputPlaceholder: "<root>\n  <item>value</item>\n</root>",
      inputHint:
        "Paste XML or load the example. Parsing and formatting stay in this browser.",
      outputLabel: "Formatted output",
      outputPlaceholder: "Formatted XML appears here.",
      indentLabel: "Indentation",
      indentTwo: "2 spaces",
      indentFour: "4 spaces",
      format: "Format XML",
      minify: "Minify",
      validate: "Validate",
      loadExample: "Load example",
      copyOutput: "Copy output",
      clear: "Clear",
      statusFormatted: "Formatted · {count} characters",
      statusMinified: "Minified · {count} characters",
      statusValid: "Valid XML · {count} characters",
      statusExample: "Example loaded.",
      copySuccess: "Output copied to your clipboard.",
      copyFailure: "Copy failed — select the output and copy it manually.",
      errorDetailLabel: "Parser detail:",
      errors: {
        empty: "Paste or type XML first.",
        invalid: "Invalid XML.",
        invalidAt: "Invalid XML at line {line}, column {column}.",
        invalidAtLine: "Invalid XML at line {line}.",
        unsafe:
          "This XML could not be safely formatted without changing its content.",
        tooLarge: "This document is nested too deeply to process safely.",
        entity:
          "Documents with custom entity declarations are not supported for safety.",
      },
      exampleXml: `<?xml version="1.0" encoding="UTF-8"?>
<!-- Example order. Edit anything and format it again. -->
<order xmlns="urn:example:shop" xmlns:customer="urn:example:customer" id="A-1042" status="pending">
  <customer:name>Ada Lovelace</customer:name>
  <items>
    <item sku="KB-01" quantity="2">
      <name>Mechanical keyboard</name>
      <price currency="USD">129.00</price>
    </item>
    <item sku="CB-02" quantity="1">
      <name>USB-C cable</name>
      <price currency="USD">19.50</price>
    </item>
  </items>
  <note><![CDATA[Deliver before 5 PM & call on arrival.]]></note>
  <message>Thanks for your <em>order</em>!</message>
  <?source warehouse?>
</order>`,
      privacyTitle: "Processed locally",
      privacyBody:
        "Your XML never leaves this browser. Nothing is uploaded, stored, or sent to analytics.",
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Paste XML into the editor, choose 2- or 4-space indentation, then select Format XML. Minify removes formatting whitespace, and Validate reports whether the document is well-formed without producing output.",
            "The output area is read-only and is cleared when the input changes, so it always reflects the current document. Copy output copies exactly what is shown.",
          ],
        },
        {
          heading: "What is preserved",
          paragraphs: [
            "Namespaces and namespace declarations, attributes and their values, comments, CDATA sections, processing instructions, the XML declaration, and the DOCTYPE are preserved. Empty elements are written as `<a/>`; entity references and attribute quotes may be re-escaped, but the parsed values do not change.",
            "Documents that use custom entities fail to parse because browsers do not expand DTD-declared entities. The parser detail explains the failure instead of guessing.",
          ],
        },
        {
          heading: "Mixed content and whitespace",
          paragraphs: [
            "The formatter only adds line breaks and indentation where an element contains element children and no meaningful text or CDATA. Elements with mixed content are kept inline, and text-only elements keep every space exactly as entered. This prevents indentation from changing the text a program or person reads.",
            "Minification removes whitespace-only text between block children. It never removes text from mixed-content or text-only elements. If the result cannot be proved equivalent by reparsing and comparing the document structure, no output is returned.",
          ],
        },
        {
          heading: "Parser safety and limits",
          paragraphs: [
            "Parsing uses the browser's native XML parser, not HTML and not regular expressions. XML is never executed and external DTDs or entities are not fetched. A document nested more than 2,048 levels deep is rejected rather than risking a stack overflow.",
            "Line and column numbers come from the browser's parser message when available; the technical parser detail is shown separately.",
          ],
        },
        {
          heading: "Privacy and related tools",
          paragraphs: [
            "Everything happens in this page. Your XML is not uploaded, saved in browser storage, or included in an analytics event.",
            "To format JSON instead, use the [JSON formatter](/json-formatter); to move XML through a text-only channel, use the [Base64 encoder](/base64-encoder).",
          ],
        },
      ],
    },
    qrCodeGenerator: {
      title: "QR Code Generator — AppKitX",
      metaDescription:
        "Free client-side QR code generator for links, text, email, phone, SMS, Wi-Fi, and vCard contacts. Customize colors and size, then download PNG or SVG.",
      name: "QR Code Generator",
      description:
        "Generate customizable QR codes for links, text, contacts, Wi-Fi, and more — entirely in your browser.",
      cardDescription:
        "Generate customizable QR codes for links, text, contacts, and Wi-Fi.",
      keywords: [
        "qr",
        "qr code",
        "qr code generator",
        "generate qr",
        "wifi qr",
        "vcard",
        "contact qr",
        "sms qr",
        "url qr",
        "download qr",
      ],
      contentTypeLabel: "Content type",
      contentTypes: {
        url: "URL / Website",
        text: "Plain text",
        email: "Email address",
        phone: "Phone number",
        sms: "SMS",
        wifi: "Wi-Fi network",
        vcard: "vCard contact",
      },
      fields: {
        url: {
          label: "Website URL",
          hint: "Include https://, or we'll add it for you.",
          placeholder: "https://example.com",
        },
        text: {
          label: "Text",
          hint: "Any text, including line breaks.",
          placeholder: "Hello from AppKitX",
        },
        email: {
          label: "Email address",
          hint: "Encodes a mailto: link that opens the visitor's email app.",
          placeholder: "name@example.com",
        },
        phone: {
          label: "Phone number",
          hint: "Digits and an optional leading +. Spaces, dashes, and parentheses are removed.",
          placeholder: "+1 555 123 4567",
        },
        sms: {
          phone: {
            label: "Phone number",
            hint: "Digits and an optional leading +. Spaces, dashes, and parentheses are removed.",
            placeholder: "+1 555 123 4567",
          },
          message: {
            label: "Message (optional)",
            hint: "Leave empty to open the messaging app without a draft.",
            placeholder: "Hello!",
          },
        },
        wifi: {
          ssid: {
            label: "Network name (SSID)",
            hint: "The network name exactly as it appears in your device settings.",
            placeholder: "Studio Wi-Fi",
          },
          password: {
            label: "Password",
            hint: "Encoded in the QR code. Leave empty for an open network.",
            placeholder: "Network password",
          },
          passwordShow: "Show Wi-Fi password",
          passwordHide: "Hide Wi-Fi password",
          securityLabel: "Security",
          securityHint: "WPA covers WPA2 and WPA3.",
          securityOptions: {
            WPA: "WPA/WPA2/WPA3",
            WEP: "WEP",
            nopass: "None (open network)",
          },
          hiddenLabel: "Hidden network",
          hiddenHint: "Turn on if the network does not broadcast its SSID.",
        },
        vcard: {
          name: {
            label: "Name",
            hint: "The contact's display name.",
            placeholder: "Ada Lovelace",
          },
          phone: {
            label: "Phone number (optional)",
            hint: "Digits and an optional leading +.",
            placeholder: "+1 555 123 4567",
          },
          email: {
            label: "Email address (optional)",
            hint: "Adds the contact's email address.",
            placeholder: "ada@example.com",
          },
          organization: {
            label: "Organization (optional)",
            hint: "Company or group name.",
            placeholder: "Analytical Engines",
          },
          website: {
            label: "Website (optional)",
            hint: "Include https://, or we'll add it for you.",
            placeholder: "https://example.com",
          },
        },
      },
      customization: {
        heading: "Customize",
        foregroundLabel: "Foreground color",
        backgroundLabel: "Background color",
        sizeLabel: "Size",
        sizeHint: "PNG and SVG export at 256, 512, or 1024 px.",
        sizeOptions: {
          small: "Small",
          medium: "Medium",
          large: "Large",
        },
        eccLabel: "Error correction",
        eccHint: "Higher levels survive more damage but hold less data.",
        eccOptions: {
          L: "L — Low (7%)",
          M: "M — Medium (15%)",
          Q: "Q — Quartile (25%)",
          H: "H — High (30%)",
        },
        quietZoneLabel: "Include quiet zone",
        quietZoneHint: "Adds the standard 4-module margin scanners expect.",
      },
      preview: {
        heading: "Preview",
        placeholder: "Enter content to generate a QR code.",
        alt: "QR code for the content entered in the form.",
        downloadPng: "Download PNG",
        downloadSvg: "Download SVG",
        copyImage: "Copy image",
        copied: "QR code copied to the clipboard.",
        copyFailed: "Couldn't copy the image. Download the PNG instead.",
        copyUnsupported:
          "This browser can't copy images. Download the PNG instead.",
        capacityError:
          "This content is too long to fit in a QR code. Shorten it or choose a lower error-correction level.",
        privacyTitle: "Generated in your browser",
        privacyBody:
          "Your content is encoded locally and never uploaded, stored, or sent to a QR service.",
        warnings: {
          inverted:
            "This looks inverted. For reliable scanning, use a dark foreground on a light background.",
          lowContrast:
            "Low contrast may make this QR code hard to scan. Choose a darker foreground or a lighter background.",
        },
      },
      validation: {
        required: "This field is required.",
        invalidEmail: "Enter a valid email address.",
        invalidUrl: "Enter a valid URL, such as https://example.com.",
        invalidUrlDomain: "Enter a public website domain, such as example.com.",
        invalidPhone:
          "Enter a valid phone number (3–15 digits, optional leading +).",
        wifiPasswordRequired:
          "Enter the network password, or choose “None” for an open network.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Choose a content type, fill in the fields, and the preview updates as you type. Pick colors, size, and error correction, then download the PNG or SVG.",
            "Everything is generated in your browser. Test the code with your phone before printing or publishing it.",
          ],
        },
        {
          heading: "What each type encodes",
          paragraphs: [
            "URLs become a web address (`https://` is added when missing). Email opens a `mailto:` link, phone numbers use `tel:`, and SMS uses an `sms:` link with an optional encoded message.",
            "Wi-Fi uses the `WIFI:` format with the SSID, security type, and password. vCard contacts use `BEGIN:VCARD` with the name, phone, email, organization, and website you provide. Plain text is encoded exactly as entered; if it must carry binary or structured data, encode it with the [Base64 encoder](/base64-encoder) first.",
          ],
        },
        {
          heading: "Scanning tips",
          items: [
            "Use a dark foreground on a light background. The default slate on white has strong contrast.",
            "Keep the quiet zone on: scanners expect a margin around the modules.",
            "Higher error correction survives more damage but fits less data; M is a good default.",
            "Test the downloaded code with more than one scanner before printing it at scale.",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: [
            "No content is uploaded, stored, or sent to a third-party QR service. The generator runs entirely in this page, and no analytics event includes what you type.",
          ],
        },
      ],
    },
    uuidGenerator: {
      title: "UUID Generator — AppKitX",
      metaDescription:
        "Free UUID v4 generator: create one or up to 100 random identifiers in your browser, switch between uppercase or hyphen-free output, and copy one value or the whole batch.",
      name: "UUID Generator",
      description:
        "Generate standard UUID v4 values, one or up to 100 at a time, with per-value and batch copy — all in your browser.",
      cardDescription:
        "Generate random UUID v4 values and copy them instantly.",
      keywords: [
        "uuid",
        "uuid v4",
        "uuid generator",
        "guid",
        "random uuid",
        "unique identifier",
        "identifier",
        "generate uuid",
      ],
      quantityLabel: "How many UUIDs",
      quantityHint: "Choose from 1 to 100 per batch.",
      optionsHeading: "Formatting",
      uppercaseLabel: "Uppercase",
      uppercaseHint:
        "Show A–F in uppercase. Existing values are not regenerated.",
      compactLabel: "Remove hyphens",
      compactHint:
        "Show the 32 hexadecimal digits without separators. Existing values are not regenerated.",
      generate: "Generate UUIDs",
      copyAll: "Copy all",
      clear: "Clear",
      resultsHeading: "Generated UUIDs",
      countOne: "{count} UUID generated",
      countMany: "{count} UUIDs generated",
      copyUuid: "Copy UUID {index}",
      copied: "Copied to clipboard.",
      copyFailed: "Copy failed — select the value and copy it manually.",
      emptyTitle: "No UUIDs yet",
      emptyBody:
        "Choose how many you need and generate a batch. Everything stays in this browser.",
      privacyTitle: "Generated locally",
      privacyBody:
        "UUIDs come from your browser's cryptographic random number generator. Nothing is sent to a server.",
      errors: {
        quantity: "Enter a whole number from 1 to 100.",
        unsupportedTitle: "Web Crypto is unavailable",
        unsupportedBody:
          "This browser does not provide a cryptographic random number generator, so secure UUIDs cannot be created. Try a current version of Chrome, Firefox, Safari, or Edge.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Choose a quantity from 1 to 100, generate the batch, then copy one value or all of them at once. The formatting switches apply to the values already on screen and never create new ones.",
            "Every UUID comes from your browser's cryptographic random number generator. Nothing is sent to a server, and no value is stored.",
          ],
        },
        {
          heading: "What a UUID is",
          paragraphs: [
            "A UUID is a 128-bit identifier written as 32 hexadecimal digits in five groups: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`. The canonical form is lowercase and hyphenated.",
            "Version 4 UUIDs are random: the 13th hexadecimal digit is always `4`, and the 17th is `8`, `9`, `a`, or `b`. That structure is what makes a value recognizable as a standard UUID. To move one through a text-only system, the [Base64 encoder](/base64-encoder) can encode it, the [JSON formatter](/json-formatter) can validate documents that carry it, and the [hash generator](/hash-generator) can produce a digest for integrity checks.",
          ],
        },
        {
          heading: "Uniqueness and security",
          paragraphs: [
            "UUID v4 values are built from 122 random bits. A collision is negligible in practice, but uniqueness is probabilistic — no central registry guarantees it.",
            "A UUID is an identifier, not a secret: anyone who sees it can reuse it. Do not use one as a password, an API key, or an authentication token.",
          ],
        },
        {
          heading: "Assumptions and edge cases",
          items: [
            "Quantity is limited to 100 per batch; generate another batch when you need more.",
            "Hyphen-free output is the same 32 hexadecimal digits without separators, not a different identifier.",
            "Uppercase output changes presentation only; UUIDs are case-insensitive when compared.",
            "If the browser lacks the Web Crypto API, generation is disabled and an explanation appears instead of a weaker fallback.",
          ],
        },
      ],
    },
    hashGenerator: {
      title: "Hash Generator — AppKitX",
      metaDescription:
        "Free SHA-256, SHA-384 and SHA-512 hash generator: hash text in your browser with Web Crypto and copy lowercase hexadecimal digests. Nothing is uploaded.",
      name: "Hash Generator",
      description:
        "Generate SHA-256, SHA-384 and SHA-512 hashes from text with your browser's Web Crypto API — fast, local and copyable.",
      cardDescription:
        "Generate SHA-256, SHA-384 and SHA-512 hashes from text.",
      keywords: [
        "hash",
        "hash generator",
        "sha-256",
        "sha256",
        "sha-384",
        "sha384",
        "sha-512",
        "sha512",
        "checksum",
        "digest",
        "text hash",
      ],
      algorithmLegend: "Algorithm",
      algorithmHint:
        "Changing the algorithm recalculates the hash from the current text.",
      algorithms: {
        "SHA-256": "SHA-256",
        "SHA-384": "SHA-384",
        "SHA-512": "SHA-512",
      },
      inputLabel: "Text to hash",
      inputHint:
        "UTF-8 input; spaces, line endings and letter case all affect the digest.",
      inputPlaceholder: "Paste or type text…",
      generate: "Generate hash",
      clear: "Clear",
      outputLabel: "Hash",
      outputPlaceholder: "—",
      outputHint: "Lowercase hexadecimal output appears here.",
      copyHash: "Copy hash",
      copied: "Copied to clipboard.",
      copyFailed: "Copy failed — select the hash and copy it manually.",
      digestSummary: "{algorithm} · {count} hexadecimal characters",
      statusGenerating: "Generating {algorithm} hash…",
      errors: {
        empty: "Enter the text you want to hash.",
        unsupportedTitle: "Web Crypto is unavailable",
        unsupportedBody:
          "This browser does not provide crypto.subtle.digest, so hashes cannot be generated. Try a current version of Chrome, Firefox, Safari, or Edge.",
        digestTitle: "Hashing failed",
        digestBody:
          "The browser could not compute the digest. Try again, or reload the page.",
      },
      securityTitle: "Hashing is not encryption",
      securityBody:
        "Hashes are one-way and cannot be reversed. SHA-256, SHA-384 and SHA-512 are general-purpose hashes, not password-storage algorithms. Use Argon2id, scrypt or bcrypt for passwords.",
      privacyTitle: "Computed locally",
      privacyBody:
        "Your text and hashes stay in this browser. Nothing is uploaded, stored or sent to a server.",
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Choose SHA-256, SHA-384 or SHA-512, enter text, and select Generate hash. Changing the algorithm recalculates the digest from the same input without clearing your text.",
            "Copy the lowercase hexadecimal result when you need it. The same text and algorithm always produce the same digest; spaces, line endings and capitalization are part of the input.",
          ],
        },
        {
          heading: "What a hash is",
          paragraphs: [
            "A cryptographic hash maps any input to a fixed-length digest: 64 hexadecimal characters for SHA-256, 96 for SHA-384 and 128 for SHA-512. A small input change produces a completely different digest.",
            "Hashes are one-way: the digest cannot be reversed to recover the text. They are used for integrity checks, content addressing, digital signatures and deduplication, not for hiding readable data.",
          ],
        },
        {
          heading: "Security and passwords",
          paragraphs: [
            "Hashing is not encryption. General-purpose hashes such as SHA-256, SHA-384 and SHA-512 are fast and unsalted by design; those properties make them unsuitable for storing passwords.",
            "Password storage requires a dedicated password-hashing algorithm with a salt and a tunable work factor, such as Argon2id, scrypt or bcrypt. Do not use this tool to store or verify user passwords.",
          ],
        },
        {
          heading: "Assumptions and edge cases",
          items: [
            "Input is encoded as UTF-8 before hashing, so accents, CJK text and emoji produce the expected digest.",
            "Line endings, trailing spaces and letter case are significant: `abc`, `ABC` and `abc ` produce different hashes.",
            "The interface rejects empty input; the underlying SHA-2 functions do have defined digests for the empty string, but this page requires text.",
            "Hexadecimal output is always lowercase. Compare the complete digest, not a shortened prefix, when checking integrity.",
            "To encode a hash for transport, use the [Base64 encoder](/base64-encoder); to create an identifier instead of a digest, use the [UUID generator](/uuid-generator); for a secret such as a password, use the [password generator](/password-generator) rather than a fast hash.",
          ],
        },
      ],
    },
    randomNumberGenerator: {
      title: "Random Number Generator — AppKitX",
      metaDescription:
        "Free random number generator: pick whole numbers in any inclusive range, create up to 100 at once, allow duplicates or draw unique values, and sort the results. Runs in your browser.",
      name: "Random Number Generator",
      description:
        "Generate random whole numbers in an inclusive range, with up to 100 values per batch, unique mode, sorting, and one-click copy.",
      cardDescription:
        "Pick random whole numbers in any range, with unique and sorted options.",
      keywords: [
        "random number",
        "random number generator",
        "random integer",
        "number generator",
        "rng",
        "random pick",
        "lottery numbers",
        "dice roller",
        "random sample",
        "pick a number",
      ],
      rangeHeading: "Range",
      minimumLabel: "Minimum",
      maximumLabel: "Maximum",
      quantityLabel: "How many numbers",
      quantityHint: "Choose from 1 to 100.",
      optionsHeading: "Options",
      uniqueLabel: "Unique numbers",
      uniqueHint: "No repeats. Applies the next time you generate.",
      sortLabel: "Sort ascending",
      sortHint: "Reorders the numbers on screen and in new batches.",
      generate: "Generate numbers",
      clear: "Reset",
      resultsHeading: "Generated numbers",
      countOne: "{count} number generated",
      countMany: "{count} numbers generated",
      copyNumber: "Copy number {index}",
      copyAll: "Copy all",
      copied: "Copied to clipboard.",
      copyFailed: "Copy failed — select the number and copy it manually.",
      emptyTitle: "No numbers yet",
      emptyBody:
        "Set a range and quantity, then generate. Everything stays in this browser.",
      privacyTitle: "Generated locally",
      privacyBody:
        "Numbers come from your browser's random number generator. Nothing is sent to a server or stored.",
      errors: {
        minRequired: "Enter a minimum value.",
        maxRequired: "Enter a maximum value.",
        quantityRequired: "Enter a quantity.",
        integerInvalid: "Enter a whole number.",
        integerUnsafe: "Enter a whole number within the safe integer range.",
        quantityRange: "Enter a whole number from 1 to 100.",
        rangeOrder: "Maximum must be greater than or equal to the minimum.",
        uniqueCapacity:
          "Unique mode needs at least {count} possible values. This range has {available}.",
        unsupportedTitle: "Random generation is unavailable",
        unsupportedBody:
          "This browser does not provide a secure random number source, so numbers cannot be generated. Try a current version of Chrome, Firefox, Safari, or Edge.",
        randomSource:
          "Could not generate numbers — your browser's random source is unavailable.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Set the smallest and largest whole numbers you want, choose how many values to generate, and select Generate numbers. Both endpoints are included, so a range from 1 to 6 can return a 1 or a 6.",
            "Duplicates are allowed by default. Turn on unique numbers when you need a sample without repeats; the tool rejects a quantity larger than the range instead of returning duplicate values.",
          ],
        },
        {
          heading: "Randomness and bias",
          paragraphs: [
            "Numbers come from `crypto.getRandomValues()`, the browser's secure random source, and never from `Math.random()`. Each draw uses rejection sampling: byte patterns beyond the largest exact multiple of the range are discarded, so no value is favoured. Range math uses integers, not floating point.",
            "Unique mode draws without replacement by shuffling only the positions it needs, so it stays efficient even when the range contains trillions of values.",
          ],
        },
        {
          heading: "How to use the results",
          paragraphs: [
            "Sort ascending changes only the display order, so the same batch can be read from lowest to highest without being regenerated. Copy a single value from its row or copy the whole batch with Copy all.",
            "Generated values and the range stay on the page. Nothing is uploaded, stored, or added to analytics. To create identifiers, use the [UUID generator](/uuid-generator); to check downloaded files, use the [hash generator](/hash-generator); to create a strong secret, use the [password generator](/password-generator).",
          ],
        },
        {
          heading: "Assumptions and edge cases",
          items: [
            "Minimum and maximum must be whole numbers within JavaScript's safe integer range: -9,007,199,254,740,991 to 9,007,199,254,740,991.",
            "Zero and negative values are valid; a range may cross zero.",
            "Up to 100 numbers per batch. Generate again for another batch.",
            "If the browser cannot provide a random source, generation is disabled instead of falling back to a weaker method.",
          ],
        },
      ],
    },
    passwordGenerator: {
      title: "Password Generator — AppKitX",
      metaDescription:
        "Free password generator: create random passwords in your browser with Web Crypto, choose length and character sets, exclude ambiguous characters, and copy with an entropy and strength estimate.",
      name: "Password Generator",
      description:
        "Generate random passwords with your browser's cryptographic random source, selectable length and character sets, and an entropy estimate — nothing leaves this page.",
      cardDescription:
        "Generate random passwords with selectable character sets and an entropy estimate.",
      keywords: [
        "password",
        "password generator",
        "strong password",
        "random password",
        "secure password",
        "passphrase",
        "character sets",
        "entropy",
      ],
      lengthLabel: "Password length",
      lengthHint: "Choose from 8 to 64 characters. Default is 16.",
      charsetsLegend: "Character sets",
      lowercaseLabel: "Lowercase letters",
      lowercaseHint: "a–z",
      uppercaseLabel: "Uppercase letters",
      uppercaseHint: "A–Z",
      numbersLabel: "Numbers",
      numbersHint: "0–9",
      symbolsLabel: "Symbols",
      symbolsHint: "Common ASCII punctuation.",
      excludeAmbiguousLabel: "Exclude ambiguous characters",
      excludeAmbiguousHint:
        "Leaves out 0, O, 1, l, and I to make passwords easier to read aloud.",
      generate: "Generate password",
      copy: "Copy password",
      copied: "Copied to clipboard.",
      copyFailed: "Copy failed — select the password and copy it manually.",
      resultsHeading: "Generated password",
      strengthLabel: "Strength",
      strengthLabels: {
        weak: "Weak",
        fair: "Fair",
        strong: "Strong",
        veryStrong: "Very strong",
      },
      entropyValue: "{bits} bits estimated entropy",
      entropyCaption:
        "Estimated from the password length and the size of the selected character pool. A guide, not a guarantee.",
      privacyTitle: "Generated locally",
      privacyBody:
        "Passwords come from your browser's Web Crypto random generator. Nothing is sent to a server, stored, or logged; copy the password before closing or reloading the page.",
      errors: {
        length: "Enter a whole number from 8 to 64.",
        charsets: "Select at least one character set.",
        unsupportedTitle: "Web Crypto is unavailable",
        unsupportedBody:
          "This browser does not provide a cryptographic random number generator, so secure passwords cannot be created. Try a current version of Chrome, Firefox, Safari, or Edge.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Choose a length from 8 to 64, pick at least one character set, and select Generate password. At least one character is drawn from each selected set, the rest come from the combined pool, and the result is shuffled before it appears.",
          ],
        },
        {
          heading: "Entropy and strength",
          paragraphs: [
            "Estimated entropy multiplies the password length by the base-2 logarithm of the character pool size. Adding length usually increases strength faster than adding unusual characters, because every extra character multiplies the number of possible combinations.",
            "The labels are a rough guide, not a guarantee. Real-world safety also depends on using a unique password for every account, keeping it in a password manager, and turning on multi-factor authentication where it is offered. A long passphrase made of unrelated words can also be strong.",
          ],
        },
        {
          heading: "Using passwords safely",
          paragraphs: [
            "Never reuse a password across services, and do not send generated passwords through email or chat. Paste the value straight into the service's password field or your password manager. Account passwords should be stored with a slow, salted password-hashing algorithm such as Argon2, scrypt, or bcrypt; a fast digest from a [hash generator](/hash-generator) is meant for checksums, not password storage. For a random identifier instead of a secret, see the [UUID generator](/uuid-generator), or use the [random number generator](/random-number-generator) to draw unbiased numbers.",
          ],
        },
        {
          heading: "Privacy and assumptions",
          paragraphs: [
            "The generator runs entirely in this page. No password is uploaded, stored in local storage, written to cookies, or included in analytics events. Reloading or closing the page clears the shown value.",
          ],
          items: [
            "Length must be a whole number from 8 to 64; the default is 16.",
            "At least one character set must stay selected, and at least one character from each selected set is included.",
            "Symbols come from a fixed ASCII punctuation set, and passwords contain no spaces.",
            "If Web Crypto is unavailable, generation stops instead of falling back to a weaker random source.",
          ],
        },
      ],
    },
    wordCounter: {
      title: "Word Counter — AppKitX",
      metaDescription:
        "Free word counter: count words, characters, sentences, paragraphs, and lines as you type, with estimated reading and speaking time. Nothing is uploaded.",
      name: "Word Counter",
      description:
        "Count words, characters, sentences, paragraphs, and lines as you type, with estimated reading and speaking time — entirely in your browser.",
      cardDescription:
        "Count words, characters, sentences, and reading time as you type.",
      keywords: [
        "word counter",
        "word count",
        "character counter",
        "character count",
        "count words",
        "count characters",
        "sentence counter",
        "paragraph counter",
        "reading time",
        "speaking time",
        "text statistics",
      ],
      inputLabel: "Your text",
      inputHint: "Paste or type text; the statistics update as you go.",
      inputPlaceholder: "Paste or type your text here…",
      copyText: "Copy text",
      copySuccess: "Text copied to the clipboard.",
      copyFailure: "Couldn't copy the text. Select it and copy manually.",
      statsHeading: "Statistics",
      statsHint:
        "Words count Unicode letter, mark, and number runs; characters count user-perceived characters, not bytes.",
      emptyHint: "Start typing or paste text to see live counts.",
      stats: {
        characters: "Characters",
        charactersNoSpaces: "Characters (no spaces)",
        words: "Words",
        sentences: "Sentences",
        paragraphs: "Paragraphs",
        lines: "Lines",
        readingTime: "Reading time",
        speakingTime: "Speaking time",
      },
      duration: {
        seconds: "{seconds} s",
        minutes: "{minutes} min",
        minutesSeconds: "{minutes} min {seconds} s",
      },
      privacyTitle: "Counted in your browser",
      privacyBody:
        "Your text is analyzed locally and never uploaded, stored, or sent to a third-party service.",
      sections: [
        {
          heading: "How counting works",
          paragraphs: [
            "Words are counted as runs of Unicode letters, combining marks, digits, and numbers. Internal apostrophes and decimal separators stay inside a word; hyphens split words; punctuation-only and emoji-only content counts as zero. Capitalization never changes a count; to change it, use the [case converter](/case-converter).",
            "Characters are user-perceived characters, so an emoji or an accented letter counts once even when it uses several code units. The no-spaces count excludes spaces, tabs, and line breaks. Browsers without `Intl.Segmenter` use a built-in fallback for combining marks, variation selectors, emoji modifiers, zero-width joiner sequences, regional-indicator flags, tag sequences, and CRLF pairs; rare sequences such as Hangul jamo composition may still differ from full Unicode segmentation.",
          ],
        },
        {
          heading: "Sentences, paragraphs, and lines",
          paragraphs: [
            "A sentence ends at `.`, `!`, `?`, `…`, `।`, `॥`, or `۔` when followed by whitespace or the end of a paragraph. CJK full stops and exclamation/question marks (`。`, `！`, `？`) also end a sentence even without a following space. Consecutive endings count once, and decimal points or punctuation inside a URL do not split a sentence. Abbreviations such as `Dr.` are treated as sentence ends because they cannot be detected reliably.",
            "Paragraphs are separated by blank lines; single line breaks stay inside a paragraph. Lines count only non-empty lines.",
          ],
        },
        {
          heading: "Reading and speaking time",
          paragraphs: [
            "Reading time assumes 200 words per minute and speaking time assumes 130 words per minute. Both are rounded to the nearest second, with a one-second minimum for non-empty text. They are estimates for planning, not measurements of a specific reader or speaker.",
          ],
        },
        {
          heading: "Multilingual notes",
          paragraphs: [
            "Spanish accents and inverted punctuation need no special handling. Hindi words separated by spaces are counted individually, and `।` ends a sentence. Scripts that do not separate words with spaces, such as Chinese and Japanese, are counted as runs between spaces and punctuation; exact word boundaries in those scripts are a linguistic judgement, so the count is a consistent approximation rather than a dictionary segmentation.",
            "Emoji are characters but not words. The tool never treats symbols or punctuation as a word just because they are visible.",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: [
            "Counting happens entirely in this page. Nothing you paste is uploaded, saved in browser storage, or included in an analytics event.",
          ],
        },
      ],
    },
    characterCounter: {
      title: "Character Counter — AppKitX",
      metaDescription:
        "Free character counter: count characters with and without spaces, words, sentences, paragraphs, lines, and reading time as you type. Unicode-aware and entirely in your browser.",
      name: "Character Counter",
      description:
        "Count Unicode code points, words, sentences, paragraphs, lines, and reading time live — with no text ever leaving the page.",
      cardDescription:
        "Count characters, words, sentences, paragraphs, and reading time live.",
      keywords: [
        "character counter",
        "character count",
        "count characters",
        "letter counter",
        "character count without spaces",
        "word and character counter",
        "text counter",
        "unicode character counter",
        "character counter with spaces",
        "count letters",
      ],
      inputLabel: "Your text",
      inputPlaceholder: "Type or paste your text here…",
      inputHint: "No length limit. Counts update as you type.",
      copyText: "Copy text",
      clearText: "Clear text",
      copySuccess: "Text copied to your clipboard.",
      copyFailure: "Copy failed — select the text and copy it manually.",
      statsHeading: "Live counts",
      statsHint: "Every count updates as you type.",
      readingNote:
        "Reading time assumes 200 words per minute and rounds up; any non-whitespace text shows at least one minute.",
      countOne: "{count} character",
      countMany: "{count} characters",
      emptyTitle: "Nothing to count yet",
      emptyBody:
        "Start typing or paste text above. The counts appear here as you go.",
      liveSummary: "Characters: {characters}. Words: {words}.",
      stats: {
        characters: "Characters",
        charactersNoSpaces: "Characters without spaces",
        words: "Words",
        sentences: "Sentences",
        paragraphs: "Paragraphs",
        lines: "Lines",
        readingTime: "Reading time",
      },
      readingValue: "{minutes} min",
      privacyTitle: "Counted locally",
      privacyBody:
        "Your text never leaves this browser. Nothing is uploaded, saved, or sent to analytics.",
      sections: [
        {
          heading: "What is counted",
          paragraphs: [
            "The panel updates seven counts as you type: total characters, characters without spaces, words, sentences, paragraphs, lines, and estimated reading time.",
          ],
        },
        {
          heading: "Characters and Unicode",
          paragraphs: [
            "Characters are Unicode code points, not UTF-16 code units and not user-perceived grapheme clusters. A flag is two code points, and a family emoji joined with zero-width joiners is five. A precomposed `é` is one code point; `e` followed by a combining accent is two. This is why the count can differ from what a word processor calls “characters”.",
            "The count without spaces removes every Unicode whitespace code point: spaces, tabs, line breaks, and non-breaking spaces. The original text is never normalized or rewritten.",
          ],
        },
        {
          heading: "Words and sentences",
          paragraphs: [
            "Word and sentence boundaries come from the browser's `Intl.Segmenter`, which is Unicode-aware and handles accented Spanish, mixed-language text, and scripts without spaces. Numbers count as words; punctuation and emoji do not. Abbreviations such as `Dr.` may be treated as sentence ends because ICU segmentation cannot reliably detect every abbreviation.",
            "If the browser has no `Intl.Segmenter`, a built-in Unicode regular-expression fallback is used; rare scripts may segment slightly differently.",
          ],
        },
        {
          heading: "Paragraphs, lines, and reading time",
          paragraphs: [
            "Paragraphs are non-empty blocks separated by one or more blank lines; a single line break stays inside a paragraph. Lines are delimited by LF, CRLF, or CR, and every explicit break counts — `a` followed by a newline is two lines, while an empty editor is zero.",
            "Reading time assumes 200 words per minute, rounds up to a whole minute, and shows at least one minute for any text that is not only whitespace. It is an estimate for planning, not a measurement.",
            "To change capitalization without changing the text, use the [case converter](/case-converter); for word counts and speaking time with grapheme characters, use the [word counter](/word-counter).",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: [
            "Counting happens entirely in this page. Nothing you paste is uploaded, saved in browser storage, or included in an analytics event.",
          ],
        },
      ],
    },
    caseConverter: {
      title: "Case Converter — AppKitX",
      metaDescription:
        "Free case converter: switch text between uppercase, lowercase, title case, sentence case, camelCase, PascalCase, snake_case, kebab-case, and more — in your browser.",
      name: "Case Converter",
      description:
        "Convert text to uppercase, lowercase, title case, sentence case, camelCase, PascalCase, snake_case, kebab-case, and more — instantly, in your browser.",
      cardDescription:
        "Convert text to uppercase, lowercase, title case, camelCase, and more.",
      keywords: [
        "case converter",
        "uppercase",
        "lowercase",
        "title case",
        "sentence case",
        "capitalized case",
        "camelcase",
        "pascalcase",
        "snake case",
        "kebab case",
        "constant case",
        "alternating case",
        "change case",
        "text case",
      ],
      inputLabel: "Your text",
      inputHint: "Paste or type text; the result updates as you go.",
      inputPlaceholder: "Paste or type the text you want to convert…",
      modeLabel: "Conversion",
      modeHint: "Switching modes never changes your input.",
      modes: {
        uppercase: "UPPERCASE",
        lowercase: "lowercase",
        title: "Title Case",
        sentence: "Sentence case",
        capitalized: "Capitalized Case",
        camel: "camelCase",
        pascal: "PascalCase",
        snake: "snake_case",
        kebab: "kebab-case",
        constant: "CONSTANT_CASE",
        alternating: "Alternating case",
      },
      outputLabel: "Converted text",
      outputHint:
        "Read-only output. Copy it or switch modes without changing your input.",
      outputPlaceholder: "Converted text appears here.",
      copyOutput: "Copy output",
      copySuccess: "Output copied to the clipboard.",
      copyFailure: "Couldn't copy the output. Select it and copy manually.",
      privacyTitle: "Converted in your browser",
      privacyBody:
        "Your text is converted locally and never uploaded, stored, or sent to a third-party service.",
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Paste or type into the input pane and choose a conversion. The output updates immediately and stays read-only, so switching modes always starts from your original text. Use Copy output to reuse the result. To measure the result's length or reading time, use the [word counter](/word-counter).",
          ],
        },
        {
          heading: "Text cases",
          paragraphs: [
            "Sentence case lowercases the text and capitalizes the first letter of each line and each sentence. Capitalized Case capitalizes every word, including short words such as “of” and “the”. Title Case keeps a short list of English and Spanish articles, conjunctions, and prepositions lowercase unless they are the first or last word of a line or follow a colon or sentence ending.",
            "Alternating case changes the case of every letter in turn; spaces and punctuation do not count as letters.",
          ],
        },
        {
          heading: "Programming cases",
          paragraphs: [
            "camelCase, PascalCase, snake_case, kebab-case, and CONSTANT_CASE split the text into words, then join them with the chosen convention. Punctuation and line breaks are removed, apostrophes are dropped, and camel/Pascal boundaries such as `helloWorld` or `HTTPServer` are split before converting.",
          ],
        },
        {
          heading: "Unicode and limitations",
          paragraphs: [
            "Casing uses the browser's default Unicode mappings. Accented Spanish letters, Cyrillic, and Greek change case; scripts without case, such as Devanagari, Chinese, and Arabic, are unchanged by the text case modes. Programming modes still remove their spaces when joining words.",
            "Proper nouns and acronyms are not inferred: title and capitalized modes lowercase the rest of each word, so `AppKitX` becomes `Appkitx`. Turkish dotted and dotless `i` follow the default Unicode mapping rather than Turkish locale rules.",
            "Sentence case treats abbreviations such as `Dr.` as sentence ends because abbreviations cannot be detected reliably.",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: [
            "Conversion happens entirely in this page. Nothing you paste is uploaded, saved in browser storage, or included in an analytics event.",
          ],
        },
      ],
    },
    dateCalculator: {
      title: "Date Calculator — AppKitX",
      metaDescription:
        "Free date calculator: count the days between two dates, or add and subtract days, weeks, months, and years — with month-end clamping and the resulting weekday.",
      name: "Date Calculator",
      description:
        "Count the days between two dates, or add and subtract days, weeks, months, and years.",
      cardDescription: "Days between dates, and add or subtract time.",
      keywords: [
        "date",
        "days between",
        "difference",
        "add",
        "subtract",
        "weeks",
        "months",
        "years",
        "duration",
      ],
      modeLegend: "Mode",
      modes: {
        difference: { optionLabel: "Difference" },
        shift: { optionLabel: "Add or subtract" },
      },
      startLabel: "Start date",
      endLabel: "End date",
      dateLabel: "Date",
      amountLabel: "Amount",
      amountHint: "A whole number; negative amounts subtract.",
      unitLabel: "Unit",
      units: {
        days: "Days",
        weeks: "Weeks",
        months: "Months",
        years: "Years",
      },
      daysLabel: "Days between",
      breakdownLabel: "Years, months, days",
      resultDateLabel: "Resulting date",
      weekdayLabel: "Weekday",
      errors: {
        emptyStart: "Enter a start date.",
        emptyEnd: "Enter an end date.",
        emptyDate: "Enter a date.",
        invalidStart: "Enter a valid start date.",
        invalidEnd: "Enter a valid end date.",
        invalidDate: "Enter a valid date.",
        amountRange: "Enter a whole number.",
        resultRange:
          "The resulting date is outside the supported range. Adjust the date or amount.",
      },
      differenceCaption: "From {from} to {to}.",
      shiftAddCaption: "Result of adding {amount} to {date}.",
      shiftSubtractCaption: "Result of subtracting {amount} from {date}.",
      differenceCopy:
        "{days} between {from} and {to}.\nYears, months, days: {breakdown}",
      shiftCopy: "{date} ({weekday})",
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Pick Difference to count the days between two dates, or Add or subtract to shift a date by days, weeks, months, or years. Enter the dates, select Calculate, and the result appears below — everything runs in your browser.",
          ],
        },
        {
          heading: "Counting the days between dates",
          paragraphs: [
            "The difference is an exclusive day count: January 1 to January 2 is one day, and the same date is zero. Reversed dates give the same answer — the count is always absolute.",
            "Below the day count, the result also breaks the span into whole calendar years, months, and days, using the same month arithmetic as the add or subtract mode.",
          ],
        },
        {
          heading: "Adding and subtracting time",
          paragraphs: [
            "Days and weeks add exact day counts, so they are unaffected by month lengths. Months and years move whole calendar months and clamp to the last valid day of the target month: `January 31 + 1 month` is `February 28`, or `February 29` in a leap year.",
            "Enter a negative amount to subtract: `March 31 − 1 month` is `February 28`, or `February 29` in a leap year, with the same clamping applied backwards.",
          ],
        },
        {
          heading: "Assumptions and edge cases",
          items: [
            "Dates are treated as plain calendar dates — `2026-03-01` — with no time of day and no timezone, so daylight-saving changes can never shift a result.",
            "Amounts are whole numbers; negative amounts subtract. Fractional amounts are rejected with an inline message.",
            "The result includes the weekday of the resulting date in the add or subtract mode.",
            "Month-end clamping applies wherever months or years are moved: `August 31 + 1 month` is `September 30`, and `February 29, 2024 + 1 year` is `February 28, 2025`.",
            "Supported dates run from `0001-01-01` to `275759-12-31`; results outside that range are rejected with an inline message instead of an invalid date.",
            "Nothing is uploaded: the calculation runs entirely in your browser.",
          ],
        },
      ],
    },
    timeZoneConverter: {
      title: "Time Zone Converter — AppKitX",
      metaDescription:
        "Free time zone converter: convert a date and time between major IANA time zones, with UTC offsets, date changes, and daylight-saving warnings.",
      name: "Time Zone Converter",
      description:
        "Convert a date and time between time zones, with accurate UTC offsets, date changes, and daylight-saving warnings.",
      cardDescription:
        "Convert a date and time between time zones with UTC offsets and DST warnings.",
      keywords: [
        "time zone converter",
        "timezone converter",
        "time difference between cities",
        "convert time zones",
        "world clock converter",
        "time zone calculator",
        "daylight saving time converter",
        "utc time converter",
        "meeting time across time zones",
        "new york to london time",
        "est to ist",
      ],
      dateLabel: "Date",
      dateHint:
        "The date in the source time zone. Defaults to today on this device.",
      timeLabel: "Time",
      timeHint:
        "The local time in the source time zone. Defaults to the current time on this device.",
      sourceZoneLabel: "From time zone",
      sourceZoneHint: "The time zone the date and time are entered in.",
      targetZoneLabel: "To time zone",
      targetZoneHint: "The time zone to convert to.",
      useCurrentTime: "Use current time",
      convertedTimeLabel: "Converted time",
      convertedDateLabel: "Converted date",
      weekdayLabel: "Weekday",
      sourceOffsetLabel: "Source UTC offset",
      targetOffsetLabel: "Target UTC offset",
      differenceLabel: "Time difference",
      dayChangeLabel: "Day change",
      sourceSummaryLabel: "Source",
      targetSummaryLabel: "Target",
      summaryLine: "{time}, {date} — {label} ({zone})",
      deviceZoneSuffix: "device",
      zoneLabels: {
        UTC: "UTC",
        "America/New_York": "New York",
        "America/Los_Angeles": "Los Angeles",
        "America/Chicago": "Chicago",
        "America/Toronto": "Toronto",
        "Europe/London": "London",
        "Europe/Madrid": "Madrid",
        "Europe/Paris": "Paris",
        "Europe/Berlin": "Berlin",
        "Asia/Kolkata": "Kolkata",
        "Asia/Kathmandu": "Kathmandu",
        "Asia/Dubai": "Dubai",
        "Asia/Singapore": "Singapore",
        "Asia/Tokyo": "Tokyo",
        "Asia/Shanghai": "Shanghai",
        "Australia/Sydney": "Sydney",
        "Pacific/Auckland": "Auckland",
        "Pacific/Chatham": "Chatham",
        "Africa/Johannesburg": "Johannesburg",
        "America/Sao_Paulo": "São Paulo",
      },
      sameDay: "Same day",
      nextDay: "Next day",
      previousDay: "Previous day",
      daysAhead: "{count} days later",
      daysBehind: "{count} days earlier",
      sameTime: "Same time",
      differenceAhead: "{duration} ahead",
      differenceBehind: "{duration} behind",
      durationHours: "{hours} h",
      durationMinutes: "{minutes} min",
      durationHoursMinutes: "{hours} h {minutes} min",
      dstGap:
        "That local time does not exist in {zone} because the clocks move forward by {duration} for daylight saving. Choose a valid local time.",
      dstAmbiguous:
        "That local time occurs twice in {zone} because the clocks move back for daylight saving. The first occurrence ({offset}) was selected.",
      dataNote:
        "Offsets and daylight-saving rules come from your browser's time zone data. Supported dates run from 1900 to 2100.",
      comparisonHeading: "Major time zones",
      comparisonHint:
        "The same instant in fixed reference zones. Times are local and may fall on a different date.",
      comparisonEmpty: "Enter a valid date and time to see the comparison.",
      comparisonScrollLabel: "Scrollable time zone comparison table",
      comparisonCaption: "Time zone comparison",
      comparisonHeaders: {
        zone: "Time zone",
        date: "Date",
        time: "Time",
        offset: "UTC offset",
        day: "Day",
      },
      copySummary: "Copy summary",
      copyText:
        "Time zone conversion\n{sourceTime}, {sourceDate} — {sourceLabel} ({sourceZone})\n→ {targetTime}, {targetDate} — {targetLabel} ({targetZone})\nSource offset: {sourceOffset}\nTarget offset: {targetOffset}\nTime difference: {difference}",
      copyAmbiguousLine:
        "Daylight saving: this local time occurs twice; the first occurrence ({offset}) was selected.",
      caption: "Converted from {sourceTime} on {sourceDate} in {sourceLabel}.",
      errors: {
        date: "Enter a valid date.",
        dateRange: "Enter a date between 1900 and 2100.",
        time: "Enter a valid time.",
        sourceZone: "Choose a supported source time zone.",
        targetZone: "Choose a supported target time zone.",
        unexpected:
          "The conversion could not be completed. Check the date, time, and time zones.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Choose the date, time, and source time zone, then the target time zone. The converter treats the entered date and time as a wall-clock time in the source zone and finds the matching UTC instant. It then shows that instant in the target zone, with both UTC offsets.",
            "Changing any input clears the previous result so the figures on screen always match the current inputs. Everything runs in your browser.",
          ],
        },
        {
          heading: "Daylight saving: gaps and overlaps",
          paragraphs: [
            "When clocks move forward, some local times never occur. For example, 02:30 on 8 March 2026 does not exist in New York. The converter rejects a time inside that gap and asks you to choose a valid local time; it never silently shifts the result.",
            "When clocks move back, some local times occur twice. For example, 01:30 on 1 November 2026 occurs twice in New York. The converter selects the first occurrence, shows which UTC offset was used, and tells you the local time was ambiguous.",
          ],
        },
        {
          heading: "Offsets and the comparison table",
          paragraphs: [
            "Offsets are calculated for the converted instant, not for today, so summer and winter dates can show different offsets. Half-hour and quarter-hour offsets such as UTC+05:30, UTC+05:45, and UTC+12:45 are supported.",
            "The comparison table shows the same instant in fixed reference zones. A row can fall on the previous or next day relative to your source date.",
          ],
        },
        {
          heading: "Assumptions and limits",
          items: [
            "Time zone rules and offsets come from the browser's IANA time zone data. The converter does not ship its own time zone database.",
            "Supported dates run from 1900 to 2100. Historical accuracy before the browser's available data cannot be guaranteed.",
            "The tool converts one instant at a time. It does not plan meetings, highlight working hours, create calendar events, or convert recurring schedules.",
            "The curated list covers major zones plus your device zone. IANA identifiers are used internally; abbreviations such as EST or IST are not treated as unique zone names.",
          ],
        },
        {
          heading: "Privacy",
          paragraphs: [
            "Everything is calculated in your browser. Your dates, times, and selected time zones are never uploaded, stored in browser storage, or sent to a third-party service.",
          ],
        },
      ],
    },
    ageCalculator: {
      title: "Age Calculator — AppKitX",
      metaDescription:
        "Free age calculator: work out age in years, months, and days from a date of birth, plus total days lived — calculated as of your local calendar date.",
      name: "Age Calculator",
      description:
        "Work out age in years, months, and days from a date of birth, plus total days lived.",
      cardDescription: "Age in years, months, and days from a birth date.",
      keywords: [
        "age",
        "birthday",
        "date of birth",
        "how old",
        "years",
        "months",
        "days",
      ],
      birthLabel: "Date of birth",
      birthHint:
        "Age is calculated as of today. Feb 29 birthdays count on Feb 28 in non-leap years.",
      ageLabel: "Age",
      totalDaysLabel: "Total days lived",
      caption: "As of {date}.",
      copyText: "Age: {age}\nTotal days lived: {days}",
      errors: {
        empty: "Enter a date of birth.",
        invalid: "Enter a valid date of birth.",
        future: "Date of birth can't be in the future.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Enter the date of birth and select Calculate. The result shows the age in years, months, and days as of today, plus the total number of days lived — everything runs in your browser.",
          ],
        },
        {
          heading: "How age is counted",
          paragraphs: [
            "The age is measured in whole calendar years, months, and days: it increments on the birthday itself, so the day of birth counts as zero. The total days figure is an exact day count from the date of birth to today.",
            "Today means your device's local calendar date, not a server clock — the caption under the result shows the exact date used.",
          ],
        },
        {
          heading: "Worked example",
          paragraphs: [
            "For a date of birth of 15 May 1990 and a reference date of 2 December 2026, the result is 36 years, 6 months, and 17 days — 13,350 total days.",
            "The arithmetic is: 15 May 1990 to 15 May 2026 is 36 whole years; 15 May 2026 to 15 November 2026 is 6 whole months; 15 November 2026 to 2 December 2026 is 17 days.",
            "The calculator always uses today's local calendar date. The reference date is fixed in this example so the result can be checked; running the same birth date on another day will produce a different result.",
          ],
        },
        {
          heading: "Leap day birthdays",
          paragraphs: [
            "For someone born on February 29, the birthday is counted on February 28 in non-leap years. This is the convention this tool uses — it is not a universal legal rule for official age.",
          ],
        },
        {
          heading: "Assumptions and edge cases",
          items: [
            "The date of birth must not be in the future; it is rejected with an inline message.",
            "Supported dates run from `0001-01-01` to `275759-12-31`; dates outside that range are rejected with an inline message.",
            "Only whole days are counted — no hours, minutes, or timezones are involved, so the result never depends on where you are.",
            "The calculation is done entirely in your browser; the date you enter is never uploaded.",
          ],
        },
      ],
      faq: {
        heading: "Frequently asked questions",
        intro: "These answers describe how this calculator works.",
        items: [
          {
            question: "How is age calculated?",
            answer:
              "The calculator counts whole calendar years first, then whole months, then the remaining days. It does not divide the total number of days by 365. The result increases on the birthday itself, so the day of birth counts as zero. The separate total-days figure is an exact day count between the two dates.",
          },
          {
            question: "How does the calculator handle February 29 birthdays?",
            answer:
              "In a non-leap year, the birthday is counted on February 28; in a leap year, it is counted on February 29. For example, someone born on 29 February 2000 is 26 years, 0 months, and 0 days on 28 February 2026. This is the calculator's convention, not a universal legal rule for official age.",
          },
          {
            question:
              "Can I calculate my age on a specific date instead of today?",
            answer:
              "Not with this calculator. It always uses the local calendar date of the device you are using, and the caption under the result shows the exact date used. To compare a birth date with a specific reference date, use the [Date Calculator](/date-calculator) in Difference mode; it returns the same years, months, and days breakdown.",
          },
        ],
      },
    },
    colorContrastChecker: {
      title: "Color Contrast Checker — AppKitX",
      metaDescription:
        "Free WCAG 2.2 color contrast checker: test foreground and background colors for normal text, large text, and UI components. Runs in your browser.",
      name: "Color Contrast Checker",
      description:
        "Check whether a foreground and background color pair meets WCAG 2.2 AA and AAA contrast thresholds for normal text, large text, and UI components.",
      cardDescription:
        "Check WCAG 2.2 contrast for text, large text, and UI colors.",
      keywords: [
        "color contrast checker",
        "contrast ratio",
        "wcag contrast",
        "wcag 2.2",
        "accessibility checker",
        "web accessibility",
        "aa contrast",
        "aaa contrast",
        "foreground background contrast",
        "ui color contrast",
      ],
      foregroundLabel: "Foreground color",
      foregroundHint: "Text, icons, or graphics you want to check.",
      foregroundPickerLabel: "Pick foreground color",
      backgroundLabel: "Background color",
      backgroundHint: "The solid color behind the foreground.",
      backgroundPickerLabel: "Pick background color",
      swapLabel: "Swap colors",
      previewLabel: "Preview",
      previewNormal: "Normal text sample",
      previewLarge: "Large text sample",
      previewUi: "UI component sample",
      ratioCaption: "Foreground against background",
      thresholdsHeading: "WCAG 2.2 thresholds",
      normalTextLabel: "Normal text",
      largeTextLabel: "Large text",
      nonTextLabel: "UI components and graphics",
      aaLabel: "AA",
      aaaLabel: "AAA",
      passLabel: "Pass",
      failLabel: "Fail",
      privacyTitle: "Checked locally",
      privacyBody:
        "Both colors stay in this browser. Nothing is sent to a server or stored.",
      errors: {
        foregroundRequired: "Enter a foreground hex color.",
        foregroundInvalid: "Use a 3- or 6-digit hex color like #0f766e.",
        backgroundRequired: "Enter a background hex color.",
        backgroundInvalid: "Use a 3- or 6-digit hex color like #0f766e.",
      },
      sections: [
        {
          heading: "How contrast is calculated",
          paragraphs: [
            "The checker computes WCAG 2.2 relative luminance for each sRGB color, then returns the ratio `(lighter + 0.05) / (darker + 0.05)`. A ratio of 1:1 means equal luminance; 21:1 is black against white.",
            "The ratio is symmetric, so swapping the two colors gives the same number. The preview keeps the foreground role visible for normal text, large text, and a sample UI component.",
          ],
        },
        {
          heading: "WCAG 2.2 thresholds",
          paragraphs: [
            "Normal text needs at least 4.5:1 for AA and 7:1 for AAA. Large text — 18pt (about 24px) regular or 14pt (about 18.7px) bold — needs at least 3:1 for AA and 4.5:1 for AAA.",
            "UI components and graphical objects need at least 3:1 for AA under success criterion 1.4.11. These thresholds are minimums; the tool does not audit your HTML, fonts, images, or gradients.",
          ],
        },
        {
          heading: "Limits and related tools",
          paragraphs: [
            "This tool checks one opaque foreground/background pair at a time and accepts only 3- or 6-digit hex values; it does not blend transparency or sample pixels from an image.",
            "Antialiasing, font size, weight, and real screen conditions still affect readability. Use the [color converter](/color-converter) to switch color formats and the [color blindness simulator](/color-blindness-simulator) to compare how colors can appear with color vision differences.",
          ],
        },
      ],
    },
    colorConverter: {
      title: "Color Converter — AppKitX",
      metaDescription:
        "Free color converter: change HEX, RGB, and HSL color values with a live preview. Supports rgb(), rgba(), hsl(), hsla(), and 8-digit hex in your browser.",
      name: "Color Converter",
      description:
        "Convert a color between HEX, RGB, and HSL, including alpha transparency, with a live preview and copyable CSS values.",
      cardDescription:
        "Convert between HEX, RGB, and HSL colors with a live preview.",
      keywords: [
        "color converter",
        "hex to rgb",
        "rgb to hex",
        "hex to hsl",
        "hsl to hex",
        "rgb to hsl",
        "rgba converter",
        "css color converter",
        "color code converter",
        "hex color",
      ],
      inputLabel: "Color value",
      inputPlaceholder: "#0f766e or rgb(15, 118, 110)",
      inputHint: "Paste a hex, rgb(), rgba(), hsl(), or hsla() color.",
      pickerLabel: "Choose color",
      previewLabel: "Preview",
      outputsHeading: "Converted formats",
      hexLabel: "HEX",
      rgbLabel: "RGB",
      hslLabel: "HSL",
      copyLabel: "Copy {format}",
      privacyTitle: "Converted locally",
      privacyBody:
        "The color value stays in this browser. Nothing is sent to a server or stored.",
      errors: {
        required: "Enter a color value.",
        invalid:
          "Use a hex value like #0f766e, rgb(15, 118, 110), or hsl(175, 77%, 26%).",
        range:
          "Color channels, saturation, lightness, or alpha are outside the valid range.",
      },
      sections: [
        {
          heading: "How conversion works",
          paragraphs: [
            "Enter a color as hex, `rgb()`/`rgba()`, or `hsl()`/`hsla()`, or choose one with the color picker. RGB channels are rounded to 0–255, hue wraps around the color wheel, and saturation and lightness use 0–100%.",
            "HEX, RGB, and HSL describe the same sRGB color in different forms. The preview and all three values update as you type.",
          ],
        },
        {
          heading: "Formats and alpha",
          paragraphs: [
            "Hex supports `#rgb`, `#rgba`, `#rrggbb`, and `#rrggbbaa`; the leading `#` is optional. A color with alpha below 1 is shown as 8-digit hex, `rgba(...)`, and `hsla(...)`.",
            "HSL numbers are rounded to at most two decimals for display. Converting a rounded HSL value back can change a channel by 1, so keep the hex or RGB value when you need an exact 8-bit color.",
          ],
        },
        {
          heading: "Limits and related tools",
          paragraphs: [
            "Only sRGB colors in the listed hex, RGB, and HSL formats are converted; named colors, `hwb()`, `lab()`, and other color spaces are not supported.",
            "For WCAG 2.2 contrast checks, use the [color contrast checker](/color-contrast-checker). To preview how colors appear with color vision differences, use the [color blindness simulator](/color-blindness-simulator).",
          ],
        },
      ],
    },
    colorBlindnessSimulator: {
      title: "Color Blindness Simulator — AppKitX",
      metaDescription:
        "Free color blindness simulator: preview a color palette with protanopia, deuteranopia, tritanopia, and achromatopsia simulations in your browser.",
      name: "Color Blindness Simulator",
      description:
        "Preview a four-color palette under simulated protanopia, deuteranopia, tritanopia, and achromatopsia, with simulated hex values and a sample text preview.",
      cardDescription: "Preview a palette with four color-vision simulations.",
      keywords: [
        "color blindness simulator",
        "color blind simulator",
        "color vision deficiency",
        "color vision simulator",
        "protanopia",
        "deuteranopia",
        "tritanopia",
        "achromatopsia",
        "accessible palette",
        "colorblind friendly",
      ],
      paletteHeading: "Your palette",
      paletteHint: "Edit the four colors to see them under each simulation.",
      slots: {
        primary: "Primary",
        secondary: "Secondary",
        text: "Text",
        background: "Background",
      },
      pickerLabel: "Pick {name}",
      originalHeading: "Original colors",
      sampleText: "Sample text on this background",
      updatedStatus: "Palette updated.",
      conditions: {
        protanopia: {
          name: "Protanopia",
          description: "Simulates the absence of working red-sensitive cones.",
        },
        deuteranopia: {
          name: "Deuteranopia",
          description:
            "Simulates the absence of working green-sensitive cones.",
        },
        tritanopia: {
          name: "Tritanopia",
          description: "Simulates the absence of working blue-sensitive cones.",
        },
        achromatopsia: {
          name: "Achromatopsia",
          description:
            "Simulates complete color blindness as a grayscale view.",
        },
      },
      privacyTitle: "Simulated locally",
      privacyBody:
        "Palette colors stay in this browser. Nothing is sent to a server or stored.",
      errors: {
        required: "Enter a hex color.",
        invalid: "Use a 3- or 6-digit hex color like #0f766e.",
      },
      sections: [
        {
          heading: "What the simulation shows",
          paragraphs: [
            "Each palette color is passed through full-severity color-vision-deficiency matrices from Machado et al. (2009) in linear sRGB. Achromatopsia uses linear luminance and returns grayscale values.",
            "The four views are approximations for design checks: protanopia, deuteranopia, tritanopia, and achromatopsia. Real color vision varies, and partial or anomalous forms are not shown.",
          ],
        },
        {
          heading: "Reading the preview",
          paragraphs: [
            "Primary, secondary, text, and background swatches are shown as entered and under each simulation, alongside the simulated hex values. The sample text uses the simulated text and background colors so legibility is easier to compare.",
            "This is not a medical test, diagnosis, or guarantee of accessibility. Use the [color contrast checker](/color-contrast-checker) for numerical contrast checks and the [color converter](/color-converter) to translate between formats.",
          ],
        },
      ],
    },
    imageCompressor: {
      title: "Image Compressor — AppKitX",
      metaDescription:
        "Free image compressor: reduce JPEG, PNG, and WebP file sizes in your browser. Choose WebP, JPEG, or PNG and a quality level; images are never uploaded.",
      name: "Image Compressor",
      description:
        "Reduce image file size in your browser. Choose WebP, JPEG, or PNG and a quality level; files stay on your device.",
      cardDescription: "Compress JPEG, PNG, and WebP images in your browser.",
      keywords: [
        "image compressor",
        "compress image",
        "compress jpeg",
        "compress png",
        "compress webp",
        "reduce image size",
        "image optimizer",
        "photo compressor",
        "offline image compressor",
      ],
      resultHeading: "Compressed image",
      resultPreviewLabel: "Compressed preview",
      emptyCaption: "Choose an image to compress. Nothing leaves this device.",
      largerWarning:
        "The compressed file is larger than the original. Try a lower quality or a different format.",
      sections: [
        {
          heading: "How compression works",
          paragraphs: [
            "Choose a JPEG, PNG, or WebP image. It is decoded and re-encoded in your browser on a canvas; the original width and height are kept.",
            "WebP and JPEG use the quality slider. PNG is lossless and ignores quality, so PNG output may be larger or smaller depending on the source.",
          ],
        },
        {
          heading: "Formats, transparency, and privacy",
          paragraphs: [
            "JPEG has no transparency, so transparent pixels are filled with white. WebP and PNG keep transparency. Re-encoding removes metadata such as EXIF and GPS location.",
            "Files never leave your device, there are no uploads, and results are not stored. Files over 25 MB or images over 40 megapixels are rejected to keep the page responsive.",
          ],
        },
        {
          heading: "Results and related tools",
          paragraphs: [
            "The result panel shows the new size and the change from the original. If the output is larger, try a lower quality or a different format.",
            "To change width and height while converting, use the [image resizer](/image-resizer).",
          ],
        },
      ],
    },
    imageResizer: {
      title: "Image Resizer & Converter — AppKitX",
      metaDescription:
        "Free image resizer and converter: change width and height, lock the aspect ratio, and convert JPEG, PNG, and WebP images in your browser without uploading.",
      name: "Image Resizer & Converter",
      description:
        "Resize and convert JPEG, PNG, and WebP images in your browser. Lock the aspect ratio, set width and height, and download the result without uploading files.",
      cardDescription: "Resize and convert images locally in your browser.",
      keywords: [
        "image resizer",
        "resize image",
        "image converter",
        "change image size",
        "aspect ratio calculator",
        "resize jpeg",
        "resize png",
        "resize webp",
        "scale image",
      ],
      dimensionsHeading: "Dimensions",
      widthLabel: "Width (px)",
      heightLabel: "Height (px)",
      lockLabel: "Lock aspect ratio",
      lockHint: "Keep proportions when width or height changes.",
      resultHeading: "Resized image",
      resultPreviewLabel: "Resized preview",
      emptyCaption: "Choose an image to resize. Nothing leaves this device.",
      errors: {
        widthRequired: "Enter a width.",
        widthInvalid: "Use whole numbers only.",
        widthRange: "Width must be between 1 and 12,000 pixels.",
        heightRequired: "Enter a height.",
        heightInvalid: "Use whole numbers only.",
        heightRange: "Height must be between 1 and 12,000 pixels.",
        tooManyPixels:
          "The image dimensions are too large to process in the browser (maximum 40 megapixels).",
      },
      sections: [
        {
          heading: "How resizing works",
          paragraphs: [
            "Choose a JPEG, PNG, or WebP image, then set the width and height in pixels. With aspect ratio locked, changing one side updates the other to the nearest whole pixel.",
            "The preview and result update automatically. The image is drawn onto a canvas and re-encoded in your browser, so the result keeps the chosen output format.",
          ],
        },
        {
          heading: "Formats, quality, and limits",
          paragraphs: [
            "Keep the original format or choose JPEG, PNG, or WebP. JPEG fills transparency with white; PNG and WebP keep transparency. PNG ignores the quality slider; JPEG and WebP use it.",
            "Side lengths must stay between 1 and 12,000 pixels and within 40 megapixels. Re-encoding removes metadata such as EXIF and GPS location, and upscaling does not add detail that was not in the original.",
          ],
        },
        {
          heading: "Privacy and related tools",
          paragraphs: [
            "The image stays on your device; nothing is uploaded or stored, and results are not saved after you leave the page.",
            "To reduce file size without changing dimensions, use the [image compressor](/image-compressor).",
          ],
        },
      ],
    },
    calorieCalculator: {
      title: "Calorie Calculator — AppKitX",
      metaDescription:
        "Free calorie calculator: estimate adult BMR and daily maintenance calories (TDEE) with the Mifflin-St Jeor equation in metric or imperial units. Runs in your browser.",
      name: "Calorie Calculator",
      description:
        "Estimate your resting energy (BMR) and daily maintenance calories (TDEE) with the Mifflin-St Jeor equation, in metric or imperial units.",
      cardDescription:
        "Estimate daily maintenance calories and BMR from your details.",
      keywords: [
        "calorie calculator",
        "tdee calculator",
        "bmr calculator",
        "maintenance calories",
        "daily calories",
        "mifflin st jeor",
        "calorie needs",
        "energy expenditure",
      ],
      unitsLegend: "Units",
      units: {
        metric: "Metric",
        imperial: "Imperial",
      },
      sexLegend: "Sex used by formula",
      sexes: {
        male: "Male",
        female: "Female",
      },
      sexHint:
        "The Mifflin-St Jeor equation uses sex; results are estimates for adults.",
      ageLabel: "Age (years)",
      ageHint: "Whole years, from 18 to 100.",
      heightCmLabel: "Height (cm)",
      heightCmHint: "Centimetres, from 100 to 250.",
      heightFeetLabel: "Feet",
      heightInchesLabel: "Inches",
      heightImperialHint: "Height (feet and inches)",
      weightKgLabel: "Weight (kg)",
      weightLbLabel: "Weight (lb)",
      activityLegend: "Activity level",
      activities: {
        sedentary: {
          label: "Sedentary",
          hint: "Little or no exercise",
        },
        light: {
          label: "Lightly active",
          hint: "Light exercise 1–3 days a week",
        },
        moderate: {
          label: "Moderately active",
          hint: "Moderate exercise 3–5 days a week",
        },
        very: {
          label: "Very active",
          hint: "Hard exercise 6–7 days a week",
        },
        extra: {
          label: "Extra active",
          hint: "Very hard exercise or a physical job",
        },
      },
      resultHeading: "Estimated maintenance calories",
      resultCaption: "Daily energy estimate for your activity level.",
      bmrLabel: "BMR (at rest)",
      factorLabel: "Activity multiplier",
      unit: "kcal/day",
      emptyCaption: "Enter your details to estimate daily calories.",
      privacyTitle: "Calculated locally",
      privacyBody:
        "Your details stay in this browser. Nothing is sent to a server or stored.",
      disclaimerTitle: "Estimate, not medical advice",
      disclaimerBody:
        "Mifflin-St Jeor estimates adult resting energy. Individual needs vary; consult a qualified health professional before changing your diet.",
      errors: {
        ageRequired: "Enter your age.",
        ageInvalid: "Enter age in whole years.",
        ageRange: "Age must be from 18 to 100.",
        heightCmRequired: "Enter your height in centimetres.",
        heightCmRange: "Height must be from 100 to 250 cm.",
        heightFeetRequired: "Enter your height in feet.",
        heightFeetRange: "Feet must be a whole number from 3 to 8.",
        heightInchesRequired: "Enter the inches part of your height.",
        heightInchesRange: "Inches must be a whole number from 0 to 11.",
        weightRequired: "Enter your weight.",
        weightRange: "Weight must be from 30 to 300 kg (66 to 660 lb).",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "The Mifflin-St Jeor equation estimates resting energy (BMR) from weight in kilograms, height in centimetres, age, and sex: men use 10 × weight + 6.25 × height − 5 × age + 5, and women use the same equation with − 161 instead of + 5.",
            "Daily maintenance calories (TDEE) multiply BMR by an activity factor from 1.2 for sedentary to 1.9 for extra active. The result shows BMR, TDEE, and the multiplier used.",
          ],
        },
        {
          heading: "Worked example",
          paragraphs: [
            "A 30-year-old man at 70 kg and 175 cm has a BMR of 10×70 + 6.25×175 − 5×30 + 5 = 1,648.75 kcal/day. With the moderate activity factor of 1.55, maintenance is about 2,556 kcal/day.",
            "For a 25-year-old woman at 58 kg and 162 cm, BMR is 1,345.5 kcal/day; with light activity (1.375) maintenance is about 1,850 kcal/day. Values are rounded to whole kcal for display.",
          ],
        },
        {
          heading: "Limits and privacy",
          paragraphs: [
            "This calculator is an estimate for adults aged 18–100 only. Pregnancy, lactation, children, athletes, and some medical conditions need individual guidance; this is not medical advice or a diagnosis.",
            "Calculations run in your browser and details are not uploaded or stored. Plan rest with the [sleep calculator](/sleep-calculator).",
          ],
        },
      ],
    },
    sleepCalculator: {
      title: "Sleep Calculator — AppKitX",
      metaDescription:
        "Free sleep calculator: find suggested bedtimes from a wake-up time or wake-up times from a bedtime using 90-minute sleep cycles and a 15-minute fall-asleep estimate.",
      name: "Sleep Calculator",
      description:
        "Plan bedtimes or wake-up times around 4, 5, or 6 complete 90-minute sleep cycles, with a 15-minute estimate for falling asleep.",
      cardDescription:
        "Plan bedtimes or wake-up times around 90-minute sleep cycles.",
      keywords: [
        "sleep calculator",
        "bedtime calculator",
        "wake up time calculator",
        "sleep cycle calculator",
        "what time should i go to bed",
        "sleep cycles",
        "wake up time",
      ],
      modeLegend: "Plan from",
      modes: {
        wake: "Wake-up time",
        bed: "Bedtime",
      },
      timeLabel: {
        wake: "Wake-up time",
        bed: "Bedtime",
      },
      timeHint: {
        wake: "Use the 24-hour clock, for example 07:00.",
        bed: "Use the 24-hour clock, for example 23:00.",
      },
      resultHeading: {
        wake: "Go to bed at",
        bed: "Wake up at",
      },
      resultCaption: {
        wake: "Bedtimes for 4, 5, or 6 complete cycles before your wake-up time.",
        bed: "Wake-up times after 4, 5, or 6 complete cycles from your bedtime.",
      },
      cycleLabel: "{count} cycles",
      durationLabel: "{hours} h {minutes} min",
      dayLabels: {
        previous: "previous day",
        same: "same day",
        next: "next day",
      },
      note: "Assumes 15 minutes to fall asleep and 90-minute sleep cycles. Sleep needs vary between people.",
      privacyTitle: "Planned locally",
      privacyBody:
        "Times stay in this browser. Nothing is sent to a server or stored.",
      errors: {
        timeRequired: "Enter a time.",
        timeInvalid: "Enter a valid 24-hour time such as 07:00.",
      },
      sections: [
        {
          heading: "How it works",
          paragraphs: [
            "Choose whether to plan from a wake-up time or a bedtime, then enter a time. The calculator adds a 15-minute fall-asleep estimate and adds or subtracts 4, 5, or 6 complete 90-minute cycles.",
            "Each result shows the suggested bedtime or wake time, the total time planned in bed, and whether it falls on the previous, same, or next calendar day.",
          ],
        },
        {
          heading: "Worked example",
          paragraphs: [
            "Waking at 07:00: 6 cycles plus 15 minutes is 9 h 15 min, so the suggested bedtime is 21:45 the previous day; 5 cycles gives 23:15 the previous day, and 4 cycles gives 00:45 the same day.",
            "After a 23:00 bedtime: 4 cycles gives 05:15, 5 cycles gives 06:45, and 6 cycles gives 08:15 the next day.",
          ],
        },
        {
          heading: "Limits and privacy",
          paragraphs: [
            "This is a planning estimate, not medical advice or a diagnosis. Sleep cycles vary between people and nights, and many people need 7–9 hours; adjust for how you feel.",
            "Times are local wall-clock times and stay in your browser; nothing is uploaded or stored. Estimate daily energy needs with the [calorie calculator](/calorie-calculator).",
          ],
        },
      ],
    },
  },
};
