import type { Dictionary } from "../dictionary";

export const zh: Dictionary = {
  layout: {
    defaultTitle: "AppKitX — 免费在线工具",
    defaultDescription:
      "免费计算器、单位转换器、开发实用程序、文本工具以及日期和时间工具，全部集中在一处。",
    socialImageAlt:
      "AppKitX — 用于计算器、单位转换器、开发实用程序、文本工具以及日期和时间工具的免费在线工具。",
    skipToContent: "跳到内容",
  },
  consent: {
    title: "Cookie 和分析",
    description:
      "AppKitX 使用 Google Analytics cookie 来了解工具的使用方式。在您接受之前，分析存储将保持关闭状态，并且您可以随时更改您的选择。",
    accept: "接受分析",
    reject: "拒绝分析",
    privacyLink: "阅读隐私政策",
    settings: "Cookie 设置",
  },
  nav: {
    ariaLabel: "全局",
    tools: "工具",
    categories: "类别",
    guides: "指南",
    about: "关于",
    searchLabel: "搜索",
    searchShortcut: "⌘K",
    menuAriaLabel: "菜单",
  },
  language: {
    label: "语言",
    ariaLabel: "语言",
    provisional: "临时翻译",
  },
  footer: {
    columns: {
      tools: {
        heading: "工具",
      },
      categories: {
        heading: "类别",
      },
      company: {
        heading: "公司",
        about: "关于",
        contact: "联系方式",
      },
      legal: {
        heading: "法律",
        privacy: "隐私",
        terms: "条款",
        affiliateDisclosure: "附属公司披露",
      },
    },
    guides: "PC 硬件指南",
    copyright: "© 2026 AppKitX",
  },
  search: {
    label: "搜索工具",
    placeholder: "搜索工具...",
    pagePlaceholder: "搜索免费工具...",
    escapeKey: "Esc",
    resultsLabel: "工具",
    noResults: "没有工具匹配“{query}”",
    noResultsStatus: "没有工具匹配 {query}",
    suggestion: "尝试不同的单词，或者",
    browseAll: "浏览所有工具",
    countOne: "{count} 工具",
    countMany: "{count} 工具",
  },
  notFound: {
    title: "找不到页面 — AppKitX",
    metaDescription: "您正在查找的页面不存在。搜索工具或浏览 AppKitX 计算器。",
    heading: "找不到页面",
    body: "您要查找的页面不存在或可能已移动。",
    goHome: "转到主页",
  },
  home: {
    heroTitle: "用于日常工作的免费工具。",
    heroSubline:
      "计算器、单位转换器、开发实用程序、文本工具以及日期和时间工具 — 全部集中在一处。",
    heroPrivacy: "一切都在您的浏览器中运行 - 无需帐户，也无需上传。",
    browseByCategory: "按类别浏览",
    studentHeading: "学生计算器",
    studentSubline: "百分比、分数、CGPA、GPA 和出勤率 — 免费、无需注册且即时。",
    exploreHeading: "探索工具包。",
  },
  categories: {
    Calculators: {
      name: "计算器",
      page: {
        title: "免费在线计算器 — AppKitX",
        metaDescription:
          "免费计算器，用于计算百分比、折扣、贷款、EMI、复利、储蓄目标、退休预测和科学表达式：百分比变化、摊销、投资增长以及以度或弧度为单位的三角函数。",
        toolsHeading: "免费在线计算器",
        intro: [
          "计算器涵盖日常金钱数学和科学表达式：找到一个数字的 X%，计算出一个值相对于另一个值的百分比，测量增加或减少的百分比，查看折扣节省的金额及其最终价格，估计贷款的每月还款额、总利息和总成本，检查本金和利息余额的逐年 EMI 还款计划，项目投资增长与复利和可选的每月供款，计算达到目标所需的每月储蓄，按年龄预测退休语料库或达到目标所需的每月储蓄，并使用括号、幂、根、对数和三角函数计算表达式。",
          "它们完全在您的浏览器中运行，显示每个结果背后的公式或表达式，并让您一键复制。金额按照您输入的方式进行处理 - 折扣、贷款、EMI、复利、储蓄目标和退休计算器与货币无关 - 并且科学计算器遵循所选的度数或弧度模式。",
        ],
      },
    },
    Converters: {
      name: "转换器",
      page: {
        title: "免费单位和速度转换器 — AppKitX",
        metaDescription:
          "长度、重量、温度、面积、体积和速度的免费在线转换器，并在浏览器中提供准确的结果。",
        toolsHeading: "免费在线转换器",
        intro: [
          "这些转换器涵盖了人们最常切换的测量值：长度和距离、重量、温度、面积、体积和速度。选择源单位和目标单位，并通过完整写出的相同计算得到结果。",
          "一切都在您的浏览器中运行，结果在内部保持完全精度，并且仅在显示时进行舍入，并且每次转换都可以一键复制。数字遵循页面语言，包括小数点分隔符。",
        ],
      },
    },
    "Developer tools": {
      name: "开发者工具",
      page: {
        title: "免费开发者工具 — AppKitX",
        metaDescription:
          "基于浏览器的免费开发者工具：编码和解码 Base64、格式化和验证 JSON，以及生成可自定义的 QR 码。您输入的任何内容都不会上传。",
        toolsHeading: "免费开发者工具",
        intro: [
          "用于日常开发人员工作的基于浏览器的实用程序：将文本转换为 Base64 并返回、格式化、缩小或验证 JSON，并生成链接、文本、联系方式、Wi-Fi 等的 QR 码。",
          "它们完全在您的浏览器中运行 - 您粘贴或输入的任何内容都不会上传到任何地方。每个工具都会记录其行为和边缘情况，并且每个结果都可以复制或下载。",
        ],
      },
    },
    "Date & time": {
      name: "日期和时间",
      page: {
        title: "免费日期和时间工具 — AppKitX",
        metaDescription:
          "免费日期和时间工具：计算日期之间的天数，添加或减去天、周、月和年，计算出您的年龄，以及在时区之间转换日期和时间。",
        toolsHeading: "免费日期和时间工具",
        intro: [
          "基于浏览器的日历数学工具：使用年、月和日细目计算两个日期之间的天数，或使用月末固定来添加和减去天、周、月和年。",
          "年龄计算器将出生日期转换为年、月、日加上总生存天数（从设备的本地日历日期开始计算）。日期和年龄工具使用普通日历日期，而时区转换器则使用实际时刻、UTC 偏移量和夏令时更改。无需上传任何内容，每一个结果都可以一键复制。",
        ],
      },
    },
    "Text tools": {
      name: "文本工具",
      page: {
        title: "免费文本工具 — AppKitX",
        metaDescription:
          "基于浏览器的免费文本工具：统计单词、字符、句子和阅读时间，并在大写、小写、标题、句子和编程案例之间转换文本。您输入的任何内容都不会上传。",
        toolsHeading: "免费文本工具",
        intro: [
          "文本工具涵盖每天出现的写作和编辑工作：测量草稿的单词、字符、句子、段落以及估计的阅读或说话时间，或在大写、小写、标题、句子和编程风格大小写之间切换文本。",
          "它们完全在您的浏览器中运行 - 您粘贴或输入的任何内容都不会上传、存储或发送到第三方服务。每个工具都记录了其计数和转换规则，包括非拉丁文字的更改，并且可以一键复制转换后的文本。",
        ],
      },
    },
    "Color & Accessibility": {
      name: "颜色与无障碍",
      page: {
        title: "颜色与无障碍工具 — AppKitX",
        metaDescription:
          "免费的浏览器颜色与无障碍工具：检查 WCAG 2.2 对比度、转换 HEX、RGB 和 HSL 颜色，并模拟色觉差异。",
        toolsHeading: "免费颜色与无障碍工具",
        intro: [
          "颜色与无障碍工具提供选择或审查颜色时的实用检查：测量前景色与背景色在正文、大号文字和界面组件中的 WCAG 2.2 对比度；在 HEX、RGB 和 HSL 之间转换颜色并支持透明度；以及预览调色板在常见色觉模拟下的效果。",
          "所有功能都在浏览器中运行，无需上传或注册。结果清晰展示，可在需要时复制，并附有每项检查的公式与限制说明。",
        ],
      },
    },
    "Image tools": {
      name: "图片工具",
      page: {
        title: "图片工具 — AppKitX",
        metaDescription:
          "免费浏览器图片工具：压缩 JPEG、PNG 和 WebP 图片，或在本地缩放和转换图片，无需上传，无需注册。",
        toolsHeading: "免费图片工具",
        intro: [
          "图片工具直接在浏览器中完成常见文件任务：选择输出格式和质量来压缩 JPEG、PNG、WebP 图片，或锁定宽高比并按精确像素尺寸缩放和转换图片。",
          "文件使用浏览器画布在本设备上解码和编码，从不上传或保存。每个工具都说明了支持的格式、限制和隐私处理方式。",
        ],
      },
    },
    "Health & Fitness": {
      name: "健康与健身",
      page: {
        title: "健康与健身工具 — AppKitX",
        metaDescription:
          "免费的浏览器健康与健身计算器：使用 Mifflin-St Jeor 公式估算成人基础代谢和每日维持热量，并按 90 分钟睡眠周期规划就寝或起床时间。",
        toolsHeading: "免费健康与健身工具",
        intro: [
          "健康与健身工具提供日常规划估算：使用公制或英制数据，通过 Mifflin-St Jeor 公式计算静息能量和每日维持热量；并按 90 分钟睡眠周期和 15 分钟入睡时间规划就寝或起床时间。",
          "这些工具都在浏览器中运行，无需账号或上传文件；会清楚说明计算假设，并标注结果只是估算，不构成医疗建议。",
        ],
      },
    },
  },
  toolLayout: {
    breadcrumbLabel: "痕迹导航",
    breadcrumbHome: "主页",
    relatedTools: "相关工具",
    seeAll: "查看全部",
  },
  categoryLayout: {
    breadcrumbLabel: "痕迹导航",
  },
  toolCard: {
    openTool: "打开工具",
    comingSoon: "即将推出",
  },
  calculator: {
    calculate: "计算",
    reset: "重置",
    resultLabel: "结果",
    resultsPlaceholder: "结果显示在此处",
    formulaLabel: "公式：",
    invalidNumber: "输入有效数字。",
    ambiguousNumber: "检查数字格式：使用一位小数分隔符，例如 19.99。",
    copyResult: "复制结果",
    copied: "已复制到剪贴板。",
    copyFailed: "复制失败 — 选择结果文本并手动复制。",
    shareResult: "在 WhatsApp 上分享结果",
  },
  imageTools: {
    fileLabel: "图片文件",
    fileHint: "选择不超过 25 MB 的 JPEG、PNG 或 WebP 图片。",
    fileRequired: "请先选择图片。",
    fileType: "请选择 JPEG、PNG 或 WebP 图片。",
    fileTooLarge: "此图片超过 25 MB。",
    decodeError: "无法读取此图片。请尝试其他 JPEG、PNG 或 WebP 文件。",
    imageTooLarge: "此图片太大，无法在浏览器中处理（最大 4000 万像素）。",
    processing: "处理中…",
    encodeError: "无法生成输出图片。请尝试较小的图片或其他格式。",
    formatLabel: "输出格式",
    formatHint: "PNG 保留透明；JPEG 会用白色填充透明区域。",
    types: {
      jpeg: "JPEG",
      png: "PNG",
      webp: "WebP",
    },
    originalFormatOption: "保持原始格式",
    qualityLabel: "质量",
    qualityHint: "质量越高保留的细节越多；质量越低文件越小。",
    qualityValue: "{value}%",
    qualityNotUsed: "PNG 是无损格式，因此不使用质量设置。",
    originalHeading: "原图",
    originalPreviewLabel: "原图预览",
    download: "下载图片",
    privacyTitle: "在浏览器中处理",
    privacyBody: "图片保留在此设备上，不会上传或保存。",
    fileSummary: "{name} · {width} × {height} · {size}",
    sizeSmaller: "缩小了 {percent}%",
    sizeLarger: "增大了 {percent}%",
    sizeSame: "与原文件大小相同",
  },
  tools: {
    percentage: {
      title: "百分比计算器 — AppKitX",
      metaDescription:
        "免费百分比计算器：找到 Y 的 X%，计算出一个数字相对于另一个数字的百分比，并计算增加或减少的百分比。",
      name: "百分比计算器",
      description:
        "查找数字的百分比，计算出一个数字相对于另一个数字的百分比，或测量两个值之间的变化。",
      cardDescription: "百分比、小费、折扣和百分比变化。",
      keywords: [
        "百分比",
        "百分比",
        "小费",
        "增加",
        "减少",
        "改变",
        "份额",
        "的",
      ],
      modeLegend: "模式",
      modes: {
        "percent-of": {
          optionLabel: "Y 的 X%",
          labelA: "百分比 (X%)",
          hintA: "要应用的百分比。",
          labelB: "值 (Y)",
          hintB: "取百分比的数字。",
        },
        "what-percent": {
          optionLabel: "什么%",
          labelA: "(X) 部分",
          hintA: "您正在比较的数字。",
          labelB: "整数 (Y)",
          hintB: "与之比较的数字。",
        },
        "percent-change": {
          optionLabel: "% 变化",
          labelA: "从（原始值） ​​",
          hintA: "起始值。必须大于零。",
          labelB: "至（新值）",
          hintB: "更改后的值。",
        },
      },
      undefinedResult: "未定义",
      captions: {
        percentOf: "{percent}% of {value}。",
        whatPercent: "{part} 来自 {whole}。",
        noChange: "从 {from} 到 {to} 没有变化。",
        change: "从 {from} 到 {to}。",
        divideByZero: "不能除以 0 — 整体不能为零。",
        changeFromZero: "无法计算从 0 开始的百分比变化 — 原始值不能为零。",
        changeFromNegative:
          "对于负的原始值，百分比变化未定义 - 使用正的起始值。",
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
          template: "((至 − 从) ÷ 从) × 100",
          describe: "(({b} − {a}) ÷ {a}) × 100 = {result}",
        },
      },
      results: {
        plain: "{value}",
        percent: "{value}%",
        increase: "{value}% 增加",
        decrease: "{value}% 减少",
        zero: "0%",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "百分比回答三个问题：Y 的 X% 为 `(X ÷ 100) × Y`，Y 中的 X 为`X ÷ Y × 100`%，从 X 到 Y 的变化为 `(Y − X) ÷ X × 100`%。选择匹配方式，输入两个数字，选择计算；结果就地更新，并且可以一键复制。",
          ],
        },
        {
          heading: "查找 Y 的 X%",
          paragraphs: [
            "将值乘以百分比并除以 100 — 获取数字百分比的标准方法。",
            "公式：`(X ÷ 100) × Y`。示例：80 的 25% 是 `(25 ÷ 100) × 80 = 20`。",
          ],
        },
        {
          heading: "X 占 Y 的百分比是多少？",
          paragraphs: [
            "将第一个数字除以第二个数字，然后乘以 100，将其表示为整体的份额。",
            "公式：`(X ÷ Y) × 100`。示例：80 中的 20 是 `(20 ÷ 80) × 100 = 25%`。",
          ],
        },
        {
          heading: "百分比变化",
          paragraphs: [
            "测量从原始值到新值的增加或减少，以原始值的百分比表示。",
            "公式：`((To − From) ÷ From) × 100`。示例：从 80 到 100 是 `((100 − 80) ÷ 80) × 100 = 25%`，增加 25%。",
          ],
        },
        {
          heading: "更多工作示例",
          items: [
            "200 的 15%：`(15 ÷ 100) × 200 = 30`。",
            "60 中的 45：`45 ÷ 60 × 100 = 75%`。",
            "从250到300：`((300 − 250) ÷ 250) × 100 = 20%`增加；从 300 回到 250 会减少 `16.67%`。",
            "考试分数：380 分（满分 500 分）= `380 ÷ 500 × 100 = 76%`。",
            "折扣检查：20% 折扣 1,200 取消 `20 ÷ 100 × 1,200 = 240`，剩下 960。",
          ],
        },
        {
          heading: "假设和边缘情况",
          items: [
            "结果以全精度计算，并仅在显示时四舍五入 - 最多六位小数，并删除尾随零。",
            "允许负数和小数输入并按字面意思应用；没有任何东西被夹紧。",
            "除以零是未定义的：“What %”模式需要非零整数。百分比变化需要正的原始值 - 零基线除以零，负基线会产生误导性的增加或减少。计算器解释了这些情况，而不是显示无穷大、NaN 或误导性的百分比。",
            "相同数量的增加和减少并不对称——从 80 到 100 增加了 25%，但从 100 回到 80 则减少了 20%，因为变化总是相对于原始值。",
          ],
        },
      ],
    },
    discount: {
      title: "折扣计算器 — AppKitX",
      metaDescription:
        "免费折扣计算器：计算出您节省的金额以及百分比折扣后的最终价格（以任何货币表示）。",
      name: "折扣计算器",
      description: "计算出您节省的金额以及折扣后的最终价格（以任何货币表示）。",
      cardDescription: "节省和折扣后的最终价格。",
      keywords: [
        "折扣",
        "促销",
        "节省",
        "价格",
        "折扣",
        "降价",
        "减价",
        "最终",
      ],
      priceLabel: "原价",
      priceHint: "折扣前的价格，以任何货币。",
      percentLabel: "折扣百分比 (%)",
      percentHint: "0 到 100 之间的百分比。",
      finalPriceLabel: "最终价格",
      savingsLabel: "您保存",
      errors: {
        negativePrice: "输入 0 或更多的价格。",
        percentRange: "输入 0 到 100 之间的折扣。",
      },
      caption: "{percent}% 折扣 {price}。",
      copyText: "最终价格：{price}\n您节省：{savings}",
      formulas: {
        template: "折扣 = (价格 × 百分比) ÷ 100 · 最终 = 价格 − 折扣",
        describe:
          "折扣 = ({price} × {percent}) ÷ 100 = {savings} · 最终 = {price} − {savings} = {final}",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "输入原价和折扣百分比，然后选择计算。计算器显示节省的金额和最终价格。两个输出都使用与您输入的价格相同的货币单位 - 计算器从不采用货币。",
          ],
        },
        {
          heading: "公式",
          paragraphs: [
            "折扣金额：`price × percent ÷ 100`。最终价格：`price − discount amount`。",
          ],
        },
        {
          heading: "工作示例",
          paragraphs: [
            "100 件价格可享受 20% 的折扣，可节省 `(100 × 20) ÷ 100 = 20`，因此最终价格为 `100 − 20 = 80`。",
            "19.99的价格打折15%就省了`(19.99 × 15) ÷ 100 ≈ 3`，所以最终价格大概是`16.99`。",
          ],
        },
        {
          heading: "假设和边缘情况",
          items: [
            "原价可以是零个或多个；折扣百分比必须介于 0 到 100 之间（含 0 和 100）。超出这些范围的值将通过内联消息拒绝，而不是静默调整。",
            "完全支持小数价格和百分比。结果以全精度计算，并仅在显示时四舍五入 - 上限为两位小数，并删除尾随零。",
            "100% 折扣使最终价格为零，0% 折扣使价格保持不变。",
            "两个输出使用与输入价格相同的货币单位；该计算器与货币无关，并且不进行货币换算。",
          ],
        },
      ],
    },
    fuelCostCalculator: {
      title: "燃油费用计算器 — AppKitX",
      metaDescription:
        "免费燃油费用计算器：根据行程距离、L/100 km 或美制/英制 mpg 以及任意货币的燃油价格，估算行程油耗和费用。",
      name: "燃油费用计算器",
      description:
        "使用 L/100 km 或美制/英制 mpg 和任意货币的燃油价格，估算一次行程的油耗与费用。",
      cardDescription: "根据距离、油耗和油价估算行程油耗与费用。",
      keywords: [
        "燃油费用",
        "油耗计算器",
        "油费计算",
        "行程费用",
        "汽油费用",
        "mpg",
        "l/100 km",
        "燃油效率",
        "油耗",
        "油价",
      ],
      distanceLabel: "行程距离",
      distanceHint: "行驶距离，可按公里或英里输入。",
      efficiencyLabel: "燃油效率",
      efficiencyHint: "选择与车辆一致的 L/100 km、美制 mpg 或英制 mpg。",
      priceLabel: "燃油价格",
      priceHint: "每升或每加仑的价格，可使用任意货币。",
      distanceUnitLegend: "距离单位",
      efficiencyUnitLegend: "燃油效率单位",
      priceUnitLegend: "油价单位",
      priceUnits: {
        l: "每升",
        galUS: "每美制加仑",
        galUK: "每英制加仑",
      },
      costLabel: "预计燃油费用",
      fuelUsedLabel: "所需燃油",
      caption:
        "{distance} {distanceUnit}，油耗 {efficiency} {efficiencyUnit}，需要 {volume} {volumeUnit}。",
      copyText: "预计燃油费用：{cost}\n所需燃油：{volume} {volumeUnit}",
      errors: {
        distancePositive: "请输入大于 0 的距离。",
        efficiencyPositive: "请输入大于 0 的燃油效率。",
        priceNonNegative: "请输入大于或等于 0 的价格。",
        overflow: "结果过大，无法显示。请尝试更小的数值。",
      },
      sections: [
        {
          heading: "使用方法",
          paragraphs: [
            "输入行程距离、燃油效率和燃油价格，选择对应单位，然后点击“计算”。计算器会显示所需燃油以及与输入价格相同货币下的预计费用，不会假定任何货币符号。若想估算家庭用电费用，请使用[电费计算器](/electricity-cost-calculator)。",
          ],
        },
        {
          heading: "公式与换算",
          paragraphs: [
            "使用 L/100 km 时，燃油升数 = 公里数 × L/100 km ÷ 100。使用 mpg 时，燃油量 = 英里数 ÷ mpg，美制 mpg 得到美制加仑，英制 mpg 得到英制加仑。计算器通过升统一换算，采用精确定义：1 英里 = 1.609344 公里，1 美制加仑 = 3.785411784 升，1 英制加仑 = 4.54609 升。",
            "如果价格按美制或英制加仑计，燃油体积会先换算成该加仑单位，再乘以价格。当距离与燃油效率使用不同体系时（例如公里和 mpg），计算燃油前会把距离换算为英里。",
          ],
        },
        {
          heading: "计算示例",
          paragraphs: [
            "行驶 500 公里、油耗 6 L/100 km，耗油 500 × 6 ÷ 100 = 30 升。若每升 1.80，费用为 30 × 1.80 = 54。",
            "行驶 100 英里、油耗 30 mpg（美制），耗油 100 ÷ 30 = 3.33 美制加仑。若每美制加仑 3.50，费用约为 11.67。",
          ],
        },
        {
          heading: "假设与边界情况",
          items: [
            "距离必须大于 0，燃油效率必须大于 0，价格可以为 0 或更大。无效输入会在字段旁显示错误，而不会自动猜测。",
            "计算器不依赖特定货币：它只用燃油量乘以输入价格，不会查询汇率或地区油价。",
            "油价、油耗和距离均来自您的输入，属于估算；驾驶习惯、交通、载重、天气和四舍五入都会影响实际油耗。",
            "美制 mpg 使用美制液体加仑，英制 mpg 使用英制加仑；两者是不同单位，不能互换。",
          ],
        },
      ],
    },
    electricityCostCalculator: {
      title: "电费计算器 — AppKitX",
      metaDescription:
        "免费电费计算器：根据电器功率（瓦或千瓦）、每日使用小时数、天数和电价，估算耗电量（kWh）和运行费用。",
      name: "电费计算器",
      description:
        "使用任意货币电价，估算电器在任意天数内的耗电量（kWh）和运行费用。",
      cardDescription:
        "根据功率、使用小时数和电价估算电器耗电量（kWh）与费用。",
      keywords: [
        "电费",
        "电费计算器",
        "用电费用",
        "kwh 计算器",
        "电器电费",
        "电费账单",
        "耗电量",
        "功率费用",
        "运行费用",
      ],
      powerLabel: "额定功率",
      powerHint: "可在电器标签或说明书中查找瓦特或千瓦数。",
      powerUnitLegend: "功率单位",
      powerUnits: {
        w: "瓦特（W）",
        kw: "千瓦（kW）",
      },
      hoursLabel: "每日小时数",
      hoursHint: "电器每天运行的时间，范围为 0 到 24。",
      daysLabel: "天数",
      daysHint: "例如 1 天、一个月 30 天或一年 365 天。",
      rateLabel: "电价",
      rateHint: "每 kWh 的价格，可使用任意货币；不会假定货币符号。",
      costLabel: "预计电费",
      energyUsedLabel: "耗电量",
      caption:
        "{power} {powerUnit}，每天 {hours} 小时，共 {days} 天，耗电 {energy} kWh。",
      copyText: "预计电费：{cost}\n耗电量：{energy} kWh",
      errors: {
        powerPositive: "请输入大于 0 的功率。",
        hoursRange: "请输入大于 0 且不超过 24 的每日小时数。",
        daysPositive: "请输入大于 0 的天数。",
        rateNonNegative: "请输入大于或等于 0 的电价。",
        overflow: "结果过大，无法显示。请尝试更小的数值。",
      },
      sections: [
        {
          heading: "使用方法",
          paragraphs: [
            "输入电器功率、每天使用小时数、要计算的天数以及每 kWh 电价。点击“计算”查看耗电量（kWh）和与电价相同货币下的预计费用，不会假定货币符号。若想估算行车费用，请使用[燃油费用计算器](/fuel-cost-calculator)。",
          ],
        },
        {
          heading: "公式与示例",
          paragraphs: [
            "功率除以 1000 换算为千瓦。耗电量（kWh）= 千瓦 × 每日小时数 × 天数，费用 = 耗电量（kWh）× 每 kWh 电价。",
            "100 W 的电器每天运行 10 小时、共 30 天，耗电 0.1 kW × 10 × 30 = 30 kWh。若每 kWh 0.20，费用为 6。2000 W 的电器每天运行 2 小时、共 30 天，耗电 2 kW × 2 × 30 = 120 kWh；若每 kWh 0.15，费用为 18。",
          ],
        },
        {
          heading: "假设与限制",
          items: [
            "功率必须大于 0，每日小时数必须大于 0 且不超过 24，天数必须大于 0，电价可以为 0 或更大。",
            "额定功率通常表示最大功率。会间歇运行的电器（如取暖器、冰箱或空调）平均耗电可能更低；如需更准确的估算，请使用平均功率或插座式电量计。",
            "计算器只使用单一电价和一台电器，不包含阶梯电价、分时电价、税费、固定费用或货币换算。",
            "结果是根据输入得到的估算值，数据只保留在浏览器中；不会上传或存储任何内容。",
          ],
        },
      ],
    },
    tipCalculator: {
      title: "小费计算器 — AppKitX",
      metaDescription:
        "免费小费计算器：向任何账单添加小费，选择 10–25% 预设或自定义费率，然后将总额分摊给任意人数。在您的浏览器中运行。",
      name: "小费计算器",
      description:
        "计算出小费、总账单和每个人的份额 - 使用预设百分比或任何自定义费率。",
      cardDescription: "添加小费并将总额分摊给任意人数。",
      keywords: [
        "小费计算器",
        "小费",
        "小费",
        "账单分摊",
        "分摊账单",
        "餐厅小费",
        "服务小费",
        "小费百分比",
        "小费多少",
        "每人小费",
      ],
      billLabel: "账单金额",
      billHint: "在小费之前输入账单。金额使用帐单的货币。",
      tipLabel: "小费百分比",
      tipHint: "选择预设或输入任何自定义费率，包括小数。",
      presetsLabel: "快速提示",
      presetLabel: "{percent}%",
      peopleLabel: "人数",
      peopleHint: "整数，1 或更多。",
      resultLabel: "每人总计",
      resultSingleLabel: "一人总计",
      resultCaption: "包含小费，并在 {count} 人之间平分。",
      resultSingleCaption: "一人支付全额账单加小费。",
      emptyCaption: "输入帐单金额以查看每人的总金额。",
      breakdownHeading: "明细",
      billRow: "账单",
      tipRow: "小费 ({percent}%)",
      totalRow: "总计",
      peopleRow: "人数",
      roundingNote:
        "金额显示为两位小数。为了便于显示，每人的份额会进行四舍五入，因此将其乘以聚会人数可能会与总数相差一美分。",
      privacyTitle: "本地计算",
      privacyBody:
        "账单、小费和聚会人数保留在此浏览器中。没有任何内容发送到服务器或存储。",
      errors: {
        billRequired: "输入帐单金额。",
        billNegative: "账单金额不能为负数。",
        tipRequired: "输入小费百分比。",
        tipNegative: "小费百分比不能为负数。",
        peopleRequired: "输入人数。",
        peopleInvalid: "输入整数。",
        peopleFractional: "输入整数，而不是分数。",
        peopleRange: "必须至少有一个人。",
        peopleTooLarge: "这个人数太多了。",
        tooLarge: "这些值太大而无法计算。输入较小的账单或小费。",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "输入账单，选择或输入小费百分比，然后设置有多少人分担。计算器显示小费、总额以及每人的总额。",
            "第一次计算后，更改任何有效输入都会立即更新结果。 “计算”按钮检查表单并标记任何需要修复的内容。",
          ],
        },
        {
          heading: "四舍五入",
          paragraphs: [
            "小费为`bill × percentage ÷ 100`，总计为`bill + tip`，每人分享为`total ÷ people`。在显示之前一直保持完整的精度。",
            "金额显示为两位小数。每人份额经过四舍五入仅用于显示，因此将显示的份额乘以聚会人数可能与显示的总数相差一美分。小费和总数永远不会根据圆形部分相加。",
          ],
        },
        {
          heading: "分割和货币",
          paragraphs: [
            "当聚会人数为 1 时，结果显示完整总数，而不意味着分割。如果人数较多，则无论每个人点了什么，总数都会平均分配。",
            "没有货币选择器，也没有汇率查找：金额是账单货币的普通数字。使用[百分比计算器](/percentage-calculator) 计算没有帐单的百分比，或使用[折扣计算器](/discount-calculator) 计算价格的百分比。",
          ],
        },
        {
          heading: "假设和边缘情况",
          items: [
            "账单可能为零；小费可以是零或小数；聚会规模必须是至少为 1 的整数。",
            "负账单或小费以及分数派对规模会被拒绝，而不是默默地进行调整。",
            "如果结果不再是有限数，则拒绝非常大的值。",
            "没有保存任何内容，因此新账单从空表单开始。",
          ],
        },
      ],
    },
    loanCalculator: {
      title: "贷款计算器 — AppKitX",
      metaDescription:
        "免费贷款计算器：估算任何贷款金额、年利率和期限的每月还款额、总利息和应付总额。",
      name: "贷款计算器",
      description:
        "根据金额、年利率和期限估算贷款的每月还款额、总利息和总成本。",
      cardDescription: "每月付款、利息和总成本。",
      keywords: [
        "贷款",
        "按揭",
        "还款",
        "利息",
        "月还款",
        "本金",
        "住房贷款",
        "汽车贷款",
        "个人贷款",
      ],
      amountLabel: "贷款金额",
      amountHint: "未计利息的借入金额，以任何货币表示。",
      rateLabel: "年利率 (%)",
      rateHint: "对余额收取的年利率。输入 0 表示无息贷款。",
      termLabel: "贷款期限",
      termHint: "您需要还款多长时间。该期限必须在 1 个月到 100 年之间。",
      termUnitLabel: "期限单位",
      termUnits: {
        years: "年",
        months: "月",
      },
      monthlyLabel: "每月付款",
      interestLabel: "利息总额",
      totalLabel: "应付总额",
      errors: {
        amount: "输入大于零的贷款金额。",
        rate: "输入 0 或更大的利率。",
        term: "输入 1 个月到 1,200 个月（100 年）之间的期限。",
      },
      caption: "{amount} 在 {months} 个月内达到 {rate}%。",
      copyText:
        "每月还款额：{monthly}\n利息总额：{interest}\n应付总额：{total}",
      formulas: {
        template: "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)",
        describe: "{rate}% ÷ 12 = {monthlyRate}% 每月",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "输入借款金额、年利率，以及还款期限。选择期限是年还是月，然后选择计算。计算器显示每月固定还款额、贷款期限内的总利息以及还款总额。",
            "计算器与货币无关：它使用输入金额所用的任何货币，并且从不在货币之间进行转换。如果您还想了解每笔付款如何在本金和利息之间分配的逐年细目，[EMI 计算器](/emi-calculator) 会添加该时间表。一切都在您的浏览器中运行。",
          ],
        },
        {
          heading: "公式",
          paragraphs: [
            "月缴费率为标准年金公式：`EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)`，其中 `P` 为本金，`r` 为年利率除以 12 再除以 100，`n` 为每月缴费次数。",
            "零利率单独处理：每月还款额仅为`principal ÷ months`，总利息为零。",
          ],
        },
        {
          heading: "工作示例",
          paragraphs: [
            "一笔 100,000 美元的贷款，年利率为 6%，为期 30 年，每月还款额为 `r = 6 ÷ 12 ÷ 100 = 0.005` 和 `n = 30 × 12 = 360`。每月还款额约为`599.55`，还款总额约为`215,838`，利息总额约为`115,838`。",
          ],
        },
        {
          heading: "假设和边缘情况",
          items: [
            "利率在整个期限内保持固定，并按月对未清余额收取利息。不包括浮动利率贷款、费用、保险和税费。对于增长的储蓄而不是偿还的债务，请使用[复利计算器](/compound-interest-calculator)。",
            "期限必须介于 1 个月到 1,200 个月（100 年）之间。超出该范围的术语将通过内联消息拒绝，而不是静默调整。",
            "结果以全精度计算，并四舍五入至小数点后两位，仅供显示之用。实际贷款的最后一次付款可能会存在几美分的差异，因为贷方会对每期分期付款进行舍入。",
            "该计算器与货币无关，不会对货币、付款日期或贷方自己的舍入规则做出任何假设。",
          ],
        },
      ],
    },
    emiCalculator: {
      title: "EMI 计算器 — AppKitX",
      metaDescription:
        "免费 EMI 计算器，具有完整的摊销时间表：每月付款、本金和利息明细、未偿余额和年度还款总额。",
      name: "EMI 计算器",
      description: "计算每月 EMI、本金和利息分割、未偿余额以及逐年还款计划。",
      cardDescription: "每月 EMI、本金/利息分割和摊销时间表。",
      keywords: [
        "emi",
        "emi 计算器",
        "贷款 emi",
        "摊销时间表",
        "还款时间表",
        "本金和利息",
        "未偿还余额",
        "每月分期付款",
        "贷款还款",
        "住房贷款",
        "汽车贷款",
      ],
      amountLabel: "贷款金额",
      amountHint: "以任何货币表示的借入金额。不应用货币换算。",
      rateLabel: "年利率 (%)",
      rateHint: "对递减余额收取的名义年利率。输入 0 表示无息贷款。",
      tenureLabel: "贷款期限",
      tenureHint: "还款期限。它必须解析为 1 到 1,200 之间的整数月份。",
      tenureUnitLabel: "保有权单位",
      tenureUnits: {
        years: "年",
        months: "月",
      },
      emiLabel: "每月 EMI",
      principalLabel: "本金",
      interestLabel: "利息总额",
      totalLabel: "还款总额",
      breakdownHeading: "本金与利息",
      principalShare: "{amount}（总的 {percent}%）",
      interestShare: "{amount}（总的 {percent}%）",
      scheduleHeading: "还款时间表",
      scheduleHint: "按贷款年份分组。展开一年以查看每月分期付款和未偿余额。",
      scheduleEmpty: "计算贷款以查看逐年还款计划。",
      yearLabel: "年份 {year}",
      openingBalanceLabel: "期初余额",
      principalPaidLabel: "已付本金",
      interestPaidLabel: "已付利息",
      totalPaidLabel: "已付总额",
      closingBalanceLabel: "期末余额",
      monthlyTableCaption: "当年每月分期付款 {year}",
      scheduleScrollLabel: "可滚动年份 {year}",
      tableHeaders: {
        paymentNumber: "付款",
        openingBalance: "期初余额",
        payment: "EMI / 付款",
        interest: "利息",
        principal: "本金",
        closingBalance: "期末余额",
      },
      copySummary: "复制摘要",
      copyText:
        "贷款金额: {amount}\n每月 EMI: {emi}\n本金: {principal}\n利息总额：{interest}\n还款总额：{total}\n任期：{months} 月",
      caption: "{amount} 在 {months} 个月内达到 {rate}%。",
      formulas: {
        template: "EMI = P × r ÷ (1 − (1 + r)⁻ⁿ)",
        describe: "{rate}% ÷ 12 = {monthlyRate}% 每月",
      },
      errors: {
        amount: "输入大于零的贷款金额。",
        rate: "输入 0 或更大的利率。",
        tenure: "输入 1 到 1,200 个整月的任期。",
        fractionalTenure: "任期必须解析为整数个月。",
        overflow: "结果超出了支持的数值范围。尝试较小的值。",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "输入借款金额、名义年利率和还款期限。选择任期以年还是月为单位，然后选择计算。摘要显示每月固定 EMI、本金、总利息、总还款额以及本金与利息的分割。",
            "还款计划按贷款年份对分期付款进行分组。展开任意年份即可查看每笔每月付款、其利息和本金组成部分，以及付款后的未清余额。如果您只需要每月付款和总利息，[贷款计算器](/loan-calculator)是一个更短的路线。一切都在您的浏览器中运行。",
          ],
        },
        {
          heading: "递减余额 EMI 公式",
          paragraphs: [
            "此计算器仅使用递减余额 EMI：`EMI = P × r ÷ (1 − (1 + r)⁻ⁿ)`，其中 `P` 是本金，`r` 是名义年利率除以 12 再除以 100，`n` 是每月分期付款的总数。",
            "对于零利率，EMI 仅为 `principal ÷ months`，总利息为零。固定利息贷款没有建模：利息始终根据未偿余额收取，而不是在整个期限内根据原始本金收取。",
          ],
        },
        {
          heading: "时间表和舍入",
          paragraphs: [
            "每个月，对期初余额收取利息，应用 EMI，剩余部分减少本金。最后的分期付款进行调整，使未清余额完全为零；它可能与常规 EMI 相差几美分。",
            "计算在内部保持完全精度。摘要、年度总计和月度表四舍五入到小数点后两位仅用于显示，因此显示的行可能与精确总计存在较小的舍入量差异。",
          ],
        },
        {
          heading: "假设和限制",
          items: [
            "年利率是名义利率，在整个期限内固定，并除以 12。不包括有效年利率、可变利率、日计数惯例、费用、保险和税费。",
            "任期必须解析为 1 到 1,200（100 年）之间的整数月数。月份总数的小数部分将被拒绝，而不是四舍五入。",
            "没有对预付款、错过付款、延期付款或付款频率变化进行建模。",
            "金额与货币无关，并且永远不会转换。结果使用页面区域设置的小数点和千位分隔符。",
          ],
        },
        {
          heading: "隐私",
          paragraphs: [
            "一切都在您的浏览器中计算。贷款金额和时间表永远不会上传、存储在浏览器存储中或发送到第三方服务。",
          ],
        },
      ],
    },
    compoundInterest: {
      title: "复利计算器 — AppKitX",
      metaDescription:
        "免费复利计算器：通过可选的每月供款预测投资增长，比较复利频率，并查看逐年利息和余额。",
      name: "复利计算器",
      description:
        "计算投资的未来价值、总贡献以及通过年度、季度、每月或每日复利赚取的利息。",
      cardDescription: "投资以复利和月度缴款增长。",
      keywords: [
        "复利",
        "复利计算器",
        "复利增长",
        "投资增长",
        "未来价值",
        "储蓄增长",
        "每月供款",
        "复利频率",
        "赚取的利息",
        "年增长率",
        "每日复利",
        "季度复利",
      ],
      principalLabel: "初始投资",
      principalHint: "起始金额，以任何货币表示。不应用货币换算。",
      rateLabel: "年利率 (%)",
      rateHint: "名义年利率。输入 0 表示无利息。",
      durationLabel: "投资期限",
      durationHint: "预测期限。它必须解析为 1 到 1,200 之间的整数月份。",
      durationUnitLabel: "持续时间单位",
      durationUnits: {
        years: "年",
        months: "月",
      },
      frequencyLabel: "复利频率",
      frequencyHint: "利息的复利频率。每日复利使用一年 365 天。",
      frequencies: {
        annual: "每年",
        semiannual: "每半年",
        quarterly: "每季度",
        monthly: "每月",
        daily: "每日",
      },
      contributionLabel: "每月捐款",
      contributionHint: "可选。留空或输入 0 表示没有每月供款。",
      timingLabel: "在每个月初贡献",
      timingHint: "关闭意味着贡献在每个月末添加。",
      finalValueLabel: "最终价值",
      initialLabel: "初始投资",
      contributionsLabel: "出资总额",
      investedLabel: "投资总额",
      interestLabel: "赚取利息",
      breakdownHeading: "投资与利息",
      investedShare: "投资总额：{amount}（最终价值的 {percent}%）",
      interestShare: "赚取利息：{amount} （{percent}% 最终值）",
      growthHeading: "逐年增长",
      growthHint: "每行涵盖 12 个月；最后一行可能涵盖部分年份。",
      growthEmpty: "计算投资以查看逐年增长。",
      growthScrollLabel: "可滚动逐年增长表",
      tableCaption: "逐年投资增长",
      tableHeaders: {
        year: "年",
        openingBalance: "期初余额",
        contributions: "缴款",
        interest: "赚取利息",
        closingBalance: "期末余额",
      },
      yearLabel: "年份 {year}",
      partialYearLabel: "年 {year} ({duration})",
      monthSingular: "月",
      monthPlural: "月",
      copySummary: "复制摘要",
      copyText:
        "初始投资: {initial}\n年利率: {rate}%\n复利: {frequency}\n期限: {duration}\n最终价值: {final}\n投资总额: {invested}\n赚取的利息：{interest}",
      copyTextWithContributions:
        "初始投资: {initial}\n每月捐款：{contribution}\n捐款总额：{contributions}\n捐款时间：{timing}\n年利率: {rate}%\n复利: {frequency}\n期限: {duration}\n最终价值: {final}\n投资总额: {invested}\n赚取的利息：{interest}",
      caption: "{amount} at {rate}% over {duration}.",
      captionWithContributions:
        "{amount} 的增长率为 {rate}%，超过 {duration}，每月 {contribution}。复利后每月",
      formulas: {
        template: "A = P × (1 + r/m)^(m×t)",
        describe: "{rate}% 名义值 = {monthlyRate}%。",
      },
      timingValues: {
        end: "月末",
        beginning: "月初",
      },
      errors: {
        principal: "输入 0 或更多的初始投资。",
        noInvestment: "输入大于零的初始投资或每月供款。",
        rate: "输入 0 或更大的利率。",
        duration: "输入 1 到 1,200 个整月之间的持续时间。",
        fractionalDuration: "持续时间必须解析为整数月。",
        contribution: "输入 0 或更多的每月捐款。",
        frequency: "选择支持的复合频率。",
        timing: "选择支持的贡献时间。",
        overflow: "结果超出了支持的数值范围。尝试较小的值。",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "输入初始投资、名义年利率、期限和复利频率。您可以选择添加每月供款，并选择是在月初还是月底进行。选择计算以查看最终价值、投资总额、赚取的利息和逐年增长表。",
            "一切都在您的浏览器中运行。更改任何输入都会清除以前的结果，因此屏幕上的数字始终与当前输入匹配。对于包括年龄和通货膨胀的长期预测，请使用[退休计算器](/retirement-calculator)。",
          ],
        },
        {
          heading: "复利是什么意思",
          paragraphs: [
            "复利是原始金额和已累积利息所赚取的利息。随着时间的推移，余额的增长速度比单利增长得更快，因为每个期间的利息都会成为下一期间基础的一部分。要从储蓄目标开始倒推，请使用[储蓄目标计算器](/savings-goal-calculator)。",
          ],
        },
        {
          heading: "复利公式",
          paragraphs: [
            "预测使用 `A = P × (1 + r/m)^(m×t)`，其中 `P` 是初始投资，`r` 是名义年利率，`m` 是每年的复利期数，`t` 是持续时间（以年为单位）。",
            "选定的复利频率定义了等效的每月增长因子 `g = (1 + r/m)^(m/12)`。利息按 `i = g − 1` 每月累积，因此每月供款和年度行使用相同的利率。这是一个预测惯例，而不是银行对账单或确切的利息信用日期模型。",
          ],
        },
        {
          heading: "缴款和时间",
          paragraphs: [
            "每月缴款使用普通年金的未来价值公式：`FV = C × ((g^N − 1) ÷ i)`。在月初计时，每项贡献都会获得一个月的额外增长，因此结果乘以 `g`。",
            "默认为月底。如果您不输入任何贡献，则结果是纯粹的一次性预测。",
          ],
        },
        {
          heading: "复利频率",
          paragraphs: [
            "年度、半年度、季度、每月和每日复利使用`m = 1, 2, 4, 12, and 365`。对于相同的名义利率，较高的频率会产生略高的有效年收益率。每日复利使用固定的一年 365 天；闰年被故意忽略。",
            "部分年份表示为完整月份。年度表一次分组 12 个月，最后一行可能涵盖少于 12 个月。",
          ],
        },
        {
          heading: "假设和限制",
          items: [
            "年利率是名义利率，在整个存续期间固定，并按选定的频率复利。",
            "捐款仅每月一次，并在每个月初或月底进行。没有对提款、加息、错过缴款、费用、税收、保险或通货膨胀进行建模。",
            "该计算器与货币无关。它不会转换货币或添加货币符号。",
            "结果在内部使用全精度，并且仅在显示时四舍五入到小数点后两位，因此显示的分量可能与精确总数略有不同。",
            "持续时间必须解析为 1 到 1,200（100 年）之间的整数月数。",
          ],
        },
        {
          heading: "隐私",
          paragraphs: [
            "一切都在您的浏览器中计算。您的投资价值和增长表永远不会上传、存储在浏览器存储中或发送到第三方服务。",
          ],
        },
      ],
    },
    savingsGoal: {
      title: "储蓄目标计算器 — AppKitX",
      metaDescription:
        "免费储蓄目标计算器：找到您需要储蓄以达到目标的每月金额，以及可选利息和逐年储蓄计划。",
      name: "储蓄目标计算器",
      description: "计算达到财务目标所需的每月储蓄，包括可选利息和逐年计划。",
      cardDescription: "达到目标所需的每月储蓄。",
      keywords: [
        "储蓄目标计算器",
        "储蓄目标计算器",
        "每月储蓄计算器",
        "每月储蓄多少",
        "储蓄计划计算器",
        "达到储蓄目标",
        "计算储蓄目标",
        "储蓄目标",
        "每月储蓄",
        "目标储蓄",
        "每月所需储蓄",
      ],
      targetLabel: "储蓄目标",
      targetHint: "您想要达到的金额，以任何货币表示。不应用货币换算。",
      currentLabel: "当前储蓄",
      currentHint: "您已经预留的金额。如果您从零开始，请保留空白。",
      rateLabel: "年利率 (%)",
      rateHint: "名义年利率。如果您的储蓄不赚取利息，请留空或输入 0。",
      durationLabel: "目标持续时间",
      durationHint:
        "您需要多长时间才能达到目标。它必须解析为 1 到 1,200 之间的整数月份。",
      durationUnitLabel: "持续时间单位",
      durationUnits: {
        years: "年",
        months: "月",
      },
      frequencyLabel: "复利频率",
      frequencyHint: "利息的复利频率。每日复利使用一年 365 天。",
      frequencies: {
        annual: "每年",
        semiannual: "每半年",
        quarterly: "每季度",
        monthly: "每月",
        daily: "每日",
      },
      timingLabel: "在每个月初贡献",
      timingHint: "关闭意味着贡献在每个月末添加。",
      requiredMonthlyLabel: "每月所需储蓄",
      targetResultLabel: "目标金额",
      currentResultLabel: "当前储蓄",
      contributionsLabel: "出资总额",
      interestLabel: "赚取利息",
      finalLabel: "预计最终储蓄",
      remainingLabel: "剩余金额",
      progressLabel: "储蓄进度",
      successAlreadyReached: "您当前的储蓄已达到此目标。",
      successInterestOnly:
        "无需每月储蓄 — 您当前的储蓄预计仅通过利息即可达到目标。",
      growthHeading: "年度储蓄计划",
      growthHint: "每行涵盖 12 个月；最后一行可能涵盖部分年份。",
      growthEmpty: "计算储蓄计划以查看年度细目。",
      growthScrollLabel: "可滚动年度储蓄计划表",
      tableCaption: "年度储蓄计划",
      tableHeaders: {
        year: "年",
        openingBalance: "期初余额",
        contributions: "缴款",
        interest: "赚取利息",
        closingBalance: "期末余额",
        progress: "进度",
      },
      yearLabel: "年份 {year}",
      partialYearLabel: "年 {year} ({duration})",
      monthSingular: "月",
      monthPlural: "月",
      copySummary: "复制摘要",
      copyText:
        "储蓄目标： {target}\n当前储蓄： {current}\n年利率: {rate}%\n复利: {frequency}\n期限: {duration}\n捐款时间：{timing}\n每月所需储蓄： {required}\n捐款总额：{contributions}\n赚取的利息：{interest}\n预计最终储蓄： {final}",
      caption: "{amount} 进球超过 {duration}。",
      formulas: {
        template: "C = (FV − P × g^N) × i ÷ (g^N − 1)",
        describe: "{rate}% 名义值 = {monthlyRate}%。",
      },
      timingValues: {
        end: "月末",
        beginning: "月初",
      },
      errors: {
        target: "输入大于零的储蓄目标。",
        current: "输入 0 或更多的当前储蓄。",
        rate: "输入 0 或更大的利率。",
        duration: "输入 1 到 1,200 个整月之间的目标持续时间。",
        fractionalDuration: "持续时间必须解析为整数月。",
        frequency: "选择支持的复合频率。",
        timing: "选择支持的贡献时间。",
        overflow: "结果超出了支持的数值范围。尝试较小的值。",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "输入您的储蓄目标、当前储蓄、名义年利率、目标期限和复利频率。选择每月节省是在每月开始还是每月结束时添加，然后选择计算。计算器显示所需的每月储蓄、预计的最终余额以及逐年计划。",
            "一切都在您的浏览器中运行。更改任何输入都会清除之前的结果，因此屏幕上的数字始终与当前输入匹配。如果目标是退休，[退休计算器](/retirement-calculator) 会添加年龄和通货膨胀。",
          ],
        },
        {
          heading: "每月所需储蓄的计算方式",
          paragraphs: [
            "目标减去当前储蓄的未来价值，`FV_initial = P × g^N`。余数除以每月年金的未来价值因子。月底储蓄使用`((g^N − 1) ÷ i)`；月初储蓄使用相同的系数乘以 `g`。",
            "当利率为零时，所需金额仅为`(FV − P) ÷ N`。",
            "如果您当前的储蓄已经达到目标，则每月所需金额为零。如果他们预计仅通过利息即可实现目标，则不需要每月储蓄，并且仍会显示年度预测。",
          ],
        },
        {
          heading: "利息、复利和时间安排",
          paragraphs: [
            "选定的复利频率定义了等效的每月增长因子 `g = (1 + r/m)^(m/12)`。利息按月在 `i = g − 1` 累积，与 [复利计算器](/compound-interest-calculator) 相匹配。每日复利使用固定的一年 365 天；闰年被忽略。",
            "月初储蓄在添加的当月赚取利息。月末储蓄将在下个月开始赚取。",
          ],
        },
        {
          heading: "四舍五入并达到目标",
          paragraphs: [
            "所需的每月金额四舍五入到下一个美分。然后用该四舍五入的金额重建年度计划，因此预计的最终余额达到或略超过目标。它永远不会因为四舍五入而不足。",
            "高于目标的预计余额是四舍五入后的小额盈余，而不是错误。",
          ],
        },
        {
          heading: "假设和限制",
          items: [
            "年利率是名义利率，在整个存续期间固定，并按选定的频率复利。",
            "储蓄仅按月计算，并在每个月初或月底进行。没有对提款、错过的储蓄、加息、费用、税收、保险或通货膨胀进行建模。",
            "该计算器与货币无关。它不会转换货币或添加货币符号。",
            "结果在内部使用全精度。金额显示为小数点后两位，因此年度行数可能与准确总数存在较小的舍入金额差异。",
            "持续时间必须解析为 1 到 1,200（100 年）之间的整数月数。",
          ],
        },
        {
          heading: "隐私",
          paragraphs: [
            "一切都在您的浏览器中计算。您的储蓄目标、当前储蓄和年度计划永远不会上传、存储在浏览器存储中或发送到第三方服务。",
          ],
        },
      ],
    },
    retirementCalculator: {
      title: "退休计算器 — AppKitX",
      metaDescription:
        "免费退休计算器：根据当前储蓄和每月缴款预测您的退休金，或找到达到目标所需的每月储蓄。",
      name: "退休计算器",
      description:
        "根据当前储蓄和每月缴款来预测您的退休金库，或计算达到目标所需的每月储蓄。",
      cardDescription: "预计退休金和所需的每月储蓄。",
      keywords: [
        "退休计算器",
        "退休语料库计算器",
        "退休储蓄计算器",
        "为退休储蓄多少",
        "退休预测",
        "退休语料库",
        "每月退休储蓄",
        "所需退休储蓄",
        "退休计划计算器",
        "预计退休储蓄",
        "退休所需储蓄",
        "按年龄划分的退休计算器",
      ],
      modeLegend: "计算模式",
      modes: {
        projection: {
          optionLabel: "预计语料库",
          hint: "估计您退休时可以积累的语料库。",
        },
        required: {
          optionLabel: "每月所需储蓄",
          hint: "查找达到目标语料库所需的每月金额。",
        },
      },
      currentAgeLabel: "当前年龄",
      currentAgeHint: "您今天的年龄，以整年为单位，在 18 到 99 岁之间。",
      retirementAgeLabel: "退休年龄",
      retirementAgeHint:
        "您计划停止为退休储蓄的年龄，以整年表示。一定要晚于你现在的年龄。",
      currentSavingsLabel: "当前退休储蓄",
      currentSavingsHint:
        "您已经为退休预留的金额，以任何货币表示。如果您从零开始，请保留空白。",
      contributionLabel: "每月捐款",
      contributionHint:
        "您每月添加的金额（以任何货币表示）。如果您不每月供款，请留空。",
      targetLabel: "目标退休语料库",
      targetHint:
        "您希望退休时达到的名义金额，以任何货币表示。不应用货币换算。",
      rateLabel: "预期年回报率 (%)",
      rateHint:
        "您假设的名义年回报率，而不是保证率。留空或输入 0 假设没有增长。",
      inflationLabel: "预期年通货膨胀率 (%)",
      inflationHint:
        "可选。添加按今天货币计算的通货膨胀调整后的估计值；标称投影不会改变。留空以跳过它。",
      assumptionsHeading: "假设",
      frequencyLabel: "复利频率",
      frequencyHint: "回报复利的频率。每日复利使用一年 365 天。",
      frequencies: {
        annual: "每年",
        semiannual: "每半年",
        quarterly: "每季度",
        monthly: "每月",
        daily: "每日",
      },
      timingLabel: "在每个月初贡献",
      timingHint: "关闭意味着贡献在每个月末添加。",
      projectedCorpusLabel: "预计退休语料库",
      requiredMonthlyLabel: "每月所需储蓄",
      targetResultLabel: "名义目标语料库",
      currentResultLabel: "当前退休储蓄",
      contributionsLabel: "未来缴款总额",
      investedLabel: "投资总额",
      interestLabel: "预计投资增长",
      projectedResultLabel: "预计退休时语料库",
      realValueLabel: "通胀调整值",
      realTargetLabel: "通胀调整目标",
      yearsLabel: "退休年数",
      yearsValue: "{count} 年",
      yearValue: "{count} 年",
      successAlreadyCovered:
        "您目前的退休储蓄已达到目标。在这些假设下，不需要每月缴款。",
      successInterestOnly:
        "无需每月缴款——您当前的储蓄预计仅通过增长即可达到目标。",
      growthHeading: "年度退休预测",
      growthHint: "每行涵盖 12 个月，并显示当年年底达到的年龄。数值为名义值。",
      growthEmpty: "计算预测以查看年度细分。",
      growthScrollLabel: "可滚动年度退休预测表",
      tableCaption: "年度退休预测",
      tableHeaders: {
        age: "年龄",
        year: "年",
        openingBalance: "期初余额",
        contributions: "缴款",
        interest: "投资增长",
        closingBalance: "期末余额",
      },
      ageLabel: "年龄 {age}",
      copySummary: "复制摘要",
      copyTextProjection:
        "退休预测\n当前年龄：{currentAge}\n退休年龄：{retirementAge}\n当前退休储蓄：{current}\n每月捐款：{contribution}\n预期年回报率：{rate}%\n复利: {frequency}\n捐款时间：{timing}\n退休年数：{duration}\n预计退休金：{corpus}\n投资总额: {invested}\n预计投资增长：{growth}",
      copyTextRequired:
        "退休储蓄计划\n当前年龄：{currentAge}\n退休年龄：{retirementAge}\n当前退休储蓄：{current}\n名义目标语料库：{target}\n预期年回报率：{rate}%\n复利: {frequency}\n捐款时间：{timing}\n退休年数：{duration}\n每月所需储蓄： {required}\n未来缴款总额：{contributions}\n投资总额: {invested}\n预计投资增长：{growth}\n预计退休时语料库：{corpus}",
      copyRealLine: "通货膨胀调整值：{value}",
      copyRealTargetLine: "通货膨胀调整目标：{value}",
      captionProjection: "{corpus} 在 {age} 岁的预计语料库。",
      captionRequired: "{required} 每月达到 {target} 年龄 {age}。",
      formulas: {
        projection: {
          template: "FV = P × g^N + C × ((g^N − 1) ÷ i) × k",
          describe: "{rate}% 名义值 = {monthlyRate}%。",
        },
        required: {
          template: "C = (T − P × g^N) × i ÷ ((g^N − 1) × k)",
          describe: "{rate}% 名义值 = {monthlyRate}%。",
        },
      },
      timingValues: {
        end: "月末",
        beginning: "月初",
      },
      errors: {
        currentAge: "输入 18 到 99 之间的当前年龄。",
        retirementAge: "输入 19 到 100 之间的退休年龄。",
        retirementOrder: "退休年龄必须晚于当前年龄。",
        savings: "输入 0 或更多的当前退休储蓄。",
        contribution: "输入 0 或更多的每月捐款。",
        target: "输入大于零的目标退休语料库。",
        rate: "输入 0 或以上的预期年回报率。",
        inflation: "输入 0 或更高的预期年通货膨胀率。",
        frequency: "选择支持的复合频率。",
        timing: "选择支持的贡献时间。",
        noInvestment: "输入当前退休储蓄或大于零的每月缴款。",
        overflow: "结果超出了支持的数值范围。尝试较小的值。",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "输入您当前的年龄、退休年龄和当前的退休储蓄。在预计语料库模式下，添加每月的贡献，看看退休后可以积累什么。在所需的每月储蓄模式下，输入名义目标语料库并查看达到该目标所需的每月金额。",
            "一切都在您的浏览器中运行。更改任何输入都会清除之前的结果，因此屏幕上的数字始终与当前输入匹配。对于短期目标，请使用[储蓄目标计算器](/savings-goal-calculator)。",
          ],
        },
        {
          heading: "预计语料库和每月所需储蓄",
          paragraphs: [
            "范围是您当前年龄与退休年龄之间的整数年数，转换为月份：`N = (retirementAge − currentAge) × 12`。当前储蓄在整个范围内增长：`FV_existing = P × g^N`。",
            "在预计语料库模式下，语料库为 `FV = P × g^N + C × ((g^N − 1) ÷ i) × k`，其中 `C` 是每月贡献，`k` 为 1（表示月末贡献）或 `g`（表示月初贡献）。",
            "在要求的每月储蓄模式下，目标减去当前储蓄的未来值并除以相同的年金系数：`C = (T − P × g^N) × i ÷ ((g^N − 1) × k)`。当回报为零时，所需金额仅为`(T − P) ÷ N`。",
          ],
        },
        {
          heading: "回报、复利和时机",
          paragraphs: [
            "选定的复利频率定义了等效的每月增长因子 `g = (1 + r/m)^(m/12)`。利息按月在 `i = g − 1` 累积，与 [复利计算器](/compound-interest-calculator) 相匹配。每日复利使用固定的一年 365 天；闰年被忽略。",
            "月初捐款在添加的当月获得增长。月末捐款将在下个月开始赚取。",
          ],
        },
        {
          heading: "通货膨胀调整值",
          paragraphs: [
            "通货膨胀调整值是对当今购买力的估计。名义投影是单独计算的。",
            "输入通货膨胀率不会改变名义回报、名义预测或目标。它仅添加 `nominal ÷ (1 + inflation)^years` 作为第二个视图。年度表保持名义不变。",
            "目标语料库始终是名义语料库。通货膨胀调整后的目标显示了名义金额以今天的货币计算的价值，而不是自动变化的目标。",
          ],
        },
        {
          heading: "假设和限制",
          items: [
            "预期年回报率是您输入的名义假设。它不是保证、预测或个性化的投资建议。",
            "捐款仅每月一次，并且在整个范围内保持不变。没有对年度缴款增加、提款、错过缴款、费用、税收、保险、养老金、政府福利或医疗费用进行建模。",
            "年龄是整年。预测范围为 1 至 82 年（12 至 984 个月）。",
            "所需的每月金额四舍五入到下一个美分，并用该金额重新构建预测，因此最终余额达到或略超过目标。",
            "该计算器与货币无关。它不会转换货币或添加货币符号。",
            "结果在内部使用全精度。金额显示为小数点后两位，因此年度行数可能与精确总数存在较小的舍入金额差异。",
          ],
        },
        {
          heading: "隐私",
          paragraphs: [
            "一切都在您的浏览器中计算。您的年龄、储蓄、捐款和年度预测永远不会上传、存储在浏览器存储中或发送到第三方服务。",
          ],
        },
      ],
    },
    scientificCalculator: {
      title: "科学计算器 — AppKitX",
      metaDescription:
        "免费科学计算器：计算带括号、幂、根、对数、三角函数和常数的表达式（以度或弧度为单位）。",
      name: "科学计算器",
      description:
        "使用括号、幂、根、对数、三角函数和常量（以度或弧度为单位）计算科学表达式。",
      cardDescription: "表达式、三角函数、对数和常数。",
      keywords: [
        "科学计算器",
        "科学",
        "三角函数",
        "正弦",
        "余弦",
        "正切",
        "对数",
        "阶乘",
        "幂",
        "根",
        "括号",
        "度",
        "弧度",
        "数学计算器",
      ],
      angleModeLegend: "角度模式",
      angleModes: {
        degrees: "度",
        radians: "弧度",
      },
      angleModeHint: "三角函数和反演结果使用所选角度模式。",
      expressionLabel: "表达式",
      expressionHint:
        "使用 + − × ÷、括号、函数和常数。百分比是后缀：50% = 0.5。 ± 否定整个表达式。",
      expressionPlaceholder: "例如sin(30) + 2^3",
      keypadLabel: "计算器键盘",
      functionKeys: {
        sin: {
          label: "sin",
          ariaLabel: "正弦",
        },
        cos: {
          label: "cos",
          ariaLabel: "余弦",
        },
        tan: {
          label: "tan",
          ariaLabel: "正切",
        },
        asin: {
          label: "sin⁻¹",
          ariaLabel: "反正弦",
        },
        acos: {
          label: "cos⁻¹",
          ariaLabel: "反余弦",
        },
        atan: {
          label: "tan⁻¹",
          ariaLabel: "反正切",
        },
        sinh: {
          label: "sinh",
          ariaLabel: "双曲正弦",
        },
        cosh: {
          label: "cosh",
          ariaLabel: "双曲余弦",
        },
        tanh: {
          label: "tanh",
          ariaLabel: "双曲正切",
        },
        ln: {
          label: "ln",
          ariaLabel: "自然对数",
        },
        log: {
          label: "log",
          ariaLabel: "以 10 为底的对数",
        },
        exp: {
          label: "eˣ",
          ariaLabel: "指数",
        },
        sqrt: {
          label: "√",
          ariaLabel: "平方根",
        },
        cbrt: {
          label: "∛",
          ariaLabel: "立方根",
        },
        root: {
          label: "ⁿ√",
          ariaLabel: "N 次方根",
        },
        abs: {
          label: "|x|",
          ariaLabel: "绝对值",
        },
        reciprocal: {
          label: "1/x",
          ariaLabel: "倒数",
        },
        square: {
          label: "x²",
          ariaLabel: "平方",
        },
        cube: {
          label: "x³",
          ariaLabel: "立方",
        },
        power: {
          label: "xʸ",
          ariaLabel: "幂",
        },
        factorial: {
          label: "n!",
          ariaLabel: "阶乘",
        },
        percent: {
          label: "%",
          ariaLabel: "百分比",
        },
        pi: {
          label: "π",
          ariaLabel: "Pi",
        },
        e: {
          label: "e",
          ariaLabel: "欧拉数",
        },
      },
      controlKeys: {
        add: {
          label: "+",
          ariaLabel: "加",
        },
        subtract: {
          label: "−",
          ariaLabel: "减",
        },
        multiply: {
          label: "×",
          ariaLabel: "乘",
        },
        divide: {
          label: "÷",
          ariaLabel: "除",
        },
        openParenthesis: {
          label: "(",
          ariaLabel: "左括号",
        },
        closeParenthesis: {
          label: ")",
          ariaLabel: "右括号",
        },
        comma: {
          label: ",",
          ariaLabel: "逗号",
        },
        decimal: {
          label: ".",
          ariaLabel: "小数点",
        },
        sign: {
          label: "±",
          ariaLabel: "切换符号",
        },
        clear: {
          label: "C",
          ariaLabel: "清除",
        },
        backspace: {
          label: "⌫",
          ariaLabel: "退格",
        },
        equals: {
          label: "=",
          ariaLabel: "等于",
        },
      },
      resultCaption: "{expression} = {result}",
      historyHeading: "历史记录",
      historyHint: "最多 20 个计算，仅存储在此浏览器会话中。",
      historyEmpty: "尚未计算。",
      historyResultLabel: "结果",
      useExpression: "使用表达式",
      useResult: "使用结果",
      keyboardHelp: "输入表达式，按 Enter 进行计算，按 Esc 进行清除。",
      errors: {
        empty: "输入表达式。",
        invalid: "检查表达式并重试。",
        limits: "表达式太长或嵌套太深。",
        "division-by-zero": "除以零是未定义的。",
        domain: "对于这些值，此操作未定义。",
        overflow: "结果超出了支持的数值范围。",
        "factorial-range": "阶乘仅针对 0 到 170 之间的整数定义。",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "键入表达式或使用键盘。计算器遵循标准优先顺序：先是括号，然后是幂，然后是乘法和除法，最后是加法和减法。",
            "按等于或 Enter 进行计算。成功的计算将添加到持续此浏览器会话的历史记录中，并且任何存储的结果都可以在新表达式中重用。",
          ],
        },
        {
          heading: "科学运算和角度模式",
          paragraphs: [
            "使用 `^` 的幂，`sqrt`、`cbrt` 或 `root(n, x)` 的根，以及 `sin`、`ln`、`abs` 和 `exp` 等函数。阶乘使用后缀 `!`；百分比也是后缀，因此 `50%` 表示 0.5。",
            "三角输入和反三角输出遵循所选的角度模式。双曲函数与角度模式无关。",
          ],
        },
        {
          heading: "精度和限制",
          paragraphs: [
            "计算使用全双精度。显示的结果四舍五入到 12 位有效数字，并且对于非常大或非常小的值切换为科学记数法；历史重用存储 15 位有效数字。",
            "阶乘仅限于 0 到 170 之间的整数。表达式仅限于 500 个字符和 32 个嵌套级别。除以零、无效域和非有限结果将通过内联消息拒绝。",
          ],
        },
        {
          heading: "历史记录和键盘",
          paragraphs: [
            "历史记录仅针对当前页面会话保留在内存中。重用存储的表达式进行编辑，或将其结果插入新的计算中。",
            "表达式字段接受键盘输入：Enter 计算，Esc 清除，Backspace 照常编辑。",
          ],
        },
        {
          heading: "隐私",
          paragraphs: [
            "一切都在您的浏览器中计算。表达式和历史记录永远不会上传、存储在浏览器存储中或发送到第三方服务。",
          ],
        },
      ],
    },
    bmiCalculator: {
      title: "BMI 计算器 — AppKitX",
      metaDescription:
        "用于公制和英制测量的免费成人 BMI 计算器：输入体重和身高以查看 BMI、类别和简单语言说明。无需帐户。",
      name: "BMI 计算器",
      description:
        "根据公制或英制测量值计算成人 BMI，具有明确的类别和仅供筛选的解释。",
      cardDescription: "根据公制或英制测量值计算成人 BMI。",
      keywords: [
        "bmi",
        "bmi 计算器",
        "体重指数",
        "健康体重",
        "体重不足",
        "超重",
        "肥胖",
        "成人 Bmi",
        "公制",
        "英制",
      ],
      unitLegend: "单位",
      units: {
        metric: "公制",
        imperial: "英制",
      },
      unitHint: "切换单位在当前测量完成后进行转换。",
      unitConverted: "测量值转换为所选单位。选择计算以更新结果。",
      unitReset: "单位已更改。以新单位输入测量值。",
      metricWeightLabel: "重量 (kg)",
      metricHeightLabel: "高度 (cm)",
      imperialWeightLabel: "重量 (lb)",
      feetLabel: "英尺 (ft)",
      inchesLabel: "英寸 (in)",
      metricWeightPlaceholder: "70",
      metricHeightPlaceholder: "175",
      imperialWeightPlaceholder: "154",
      feetPlaceholder: "5",
      inchesPlaceholder: "9",
      inputHint: "允许使用小数。计算保持完全精度并仅对显示的 BMI 进行舍入。",
      imperialHint: "英寸必须介于 0 到 11 之间；英尺必须是整数。",
      calculate: "计算 BMI",
      reset: "清除",
      resultLabel: "结果",
      resultUnit: "BMI",
      emptyTitle: "尚无结果",
      emptyHint: "输入您的测量值并计算以查看 BMI。",
      categories: {
        underweight: {
          label: "体重不足",
          explanation: "低于标准成人筛查范围。 BMI 本身并不能解释原因。",
        },
        healthy: {
          label: "健康体重",
          explanation: "在标准成人筛查范围内。",
        },
        overweight: {
          label: "超重",
          explanation: "高于标准成人筛查范围。 BMI 不能区分肌肉和脂肪。",
        },
        obesity: {
          label: "肥胖",
          explanation:
            "在肥胖筛查范围内。医疗保健专业人员可以评估这在上下文中意味着什么。",
        },
      },
      disclaimerTitle: "BMI 是一种筛查工具，而不是诊断。",
      disclaimerBody:
        "BMI 不直接测量身体脂肪或区分脂肪和肌肉。它可能不太适合运动员、老年人和其他一些群体，并且这些成人类别不适用于需要特定年龄和性别的百分位的儿童或青少年。不要单独使用 BMI 来做出医疗决定。",
      errors: {
        weightRequired: "输入您的体重。",
        weightInvalid: "输入有效的重量。",
        weightRangeMetric: "输入 20 到 400 公斤之间的重量。",
        weightRangeImperial: "输入 44 到 882 磅之间的体重。",
        heightRequired: "输入您的身高。",
        heightInvalid: "输入有效高度。",
        heightRangeMetric: "输入 100 到 250 厘米之间的高度。",
        feetRequired: "输入您身高的脚部部分。",
        feetInvalid: "输入英尺作为整数。",
        inchesRequired: "输入您身高的英寸部分。",
        inchesInvalid: "输入有效的英寸数。",
        inchesRange: "英寸必须介于 0 和 11 之间。",
        heightRangeImperial:
          "输入大约 3 英尺 3 英寸到 8 英尺 2 英寸之间的高度。",
        invalidNumber: "输入有效数字。",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "选择公制或英制单位，输入您的体重和身高，然后选择计算 BMI。结果显示 BMI 精确到小数点后一位加上成人筛查类别。",
            "指标使用 `BMI = weight (kg) / height (m)²`；帝国使用`BMI = 703 × weight (lb) / height (in)²`。该类别基于未四舍五入的 BMI，因此显示为 25.0 的值仍根据其准确值进行分类。",
          ],
        },
        {
          heading: "结果意味着什么",
          paragraphs: ["标准成人类别为："],
          items: [
            "低于 18.5 — 体重不足。",
            "18.5 至低于 25 — 健康体重。",
            "25 至 30 以下 — 超重。",
            "30 或以上 — 肥胖。",
          ],
        },
        {
          heading: "公制和英制单位",
          paragraphs: [
            "切换单位使用 1 kg = 2.20462 lb、1 in = 2.54 cm 和 12 in = 1 ft 转换完整的测量值。结果将被清除，以便您可以在重新计算之前确认转换后的值。",
            "如果当前字段不完整或无效，切换单位会清除字段并要求您以所选单位输入测量值。对于其他转换，请使用[单位转换器](/unit-converter)。",
          ],
        },
        {
          heading: "健康信息和限制",
          paragraphs: [
            "BMI 是一种筛查措施，而不是诊断。它不直接测量身体脂肪或区分脂肪和肌肉，因此它可能不太适合运动员、老年人和其他一些人群。",
            "这些成人类别不适合儿童或青少年；儿科评估需要特定年龄和性别的 BMI 百分位数。 BMI 不应单独用于做出医疗决定。",
            "该计算器不提供治疗、饮食或个性化医疗建议。",
          ],
        },
        {
          heading: "示例",
          paragraphs: [
            "175 厘米处 70 公斤的体重指数为 22.9，属于健康体重类别。",
            "154 磅（5 英尺 9 英寸）的体重指数为 22.7，也属于健康体重类别。",
            "86.6 公斤 (170 厘米) 得出的未舍入 BMI 为 29.97；它显示为 30.0，但仍属于超重类别，因为分类使用未舍入的值。",
          ],
        },
      ],
    },
    attendanceCalculator: {
      title: "出勤率计算器 — AppKitX",
      metaDescription:
        "免费出勤计算器：输入已参加和参加的课程，以查看您的出勤率、在 75% 时可以缺席多少门课程，以及需要参加多少门课程才能达到目标。",
      name: "出勤率计算器",
      description:
        "检查您的出勤率、您可以缺席的课程以及需要参加多少课程才能达到您的目标。",
      cardDescription: "出勤率、可跳过的课程和恢复计数。",
      keywords: [
        "出勤率",
        "出勤计算器",
        "出勤百分比",
        "出勤百分比计算器",
        "下铺计算器",
        "下铺",
        "75 出勤率",
        "就读课程",
        "大学出勤率",
        "我可以错过多少节课",
      ],
      attendedLabel: "参加过的课程",
      attendedHint: "您到目前为止参加过的课程。",
      totalLabel: "已举办的课程",
      totalHint: "迄今为止已举办的课程总数，包括您错过的课程。",
      targetLabel: "出勤率要求 (%)",
      targetHint: "大多数大学要求 75%。检查您所在机构的规则。",
      targetPlaceholder: "75",
      currentLabel: "当前出勤率",
      canMissLabel: "您可以缺席的课程",
      mustAttendLabel: "达到目标的课程",
      unreachableValue: "不可能",
      summaryCanMiss:
        "您已超出 {target}% 目标。你可能会错过{count}更多{classWord}。",
      summaryNoMiss: "您已达到或超过 {target}% 目标，但您不能错过其他课程。",
      summaryRecover:
        "您低于 {target}% 目标。连续参加{count}{classWord}即可到达。",
      summaryUnreachable: "一节课已经缺席，因此无法再达到 100% 的出勤率。",
      classOne: "类",
      classMany: "类",
      privacyTitle: "本地计算",
      privacyBody: "类计数和目标停留在此浏览器中。没有上传或存储任何内容。",
      errors: {
        attendedRequired: "输入参加的课程。",
        attendedInvalid: "输入班级总数。",
        attendedRange: "输入 0 到 10,000 之间的类别数。",
        totalRequired: "输入所举办的课程。",
        totalInvalid: "输入班级总数。",
        totalRange: "输入 1 到 10,000 之间的类数。",
        targetRequired: "输入所需的出勤率。",
        targetInvalid: "输入有效的百分比。",
        targetRange: "输入 1 到 100 之间的百分比。",
        attendedExceedsTotal: "参加的课程不能超过已举办的课程。",
      },
      sections: [
        {
          heading: "出勤率的计算方法",
          paragraphs: [
            "出勤率 = 参加的课程数 ÷ 参加的课程数 × 100。如果您参加了 50 节课中的 38 节课，则您的出勤率为 `38 ÷ 50 = 76%`。",
            "只有班级才真正有效。取消的课程、假期和未来的课程不包含在分母中。",
          ],
        },
        {
          heading: "您可以错过多少节课",
          paragraphs: [
            "参加课程会增加这两个数字；缺少一项只会增加总数。这就是为什么高百分比仍然可以没有跳过的余地。",
            "10 人中有 9 人出席，目标达到 75%，您可以错过 2 节课：`9 ÷ 12 = 75%`。同样，十分之九的目标为 80%，您只能错过 1 个。",
          ],
        },
        {
          heading: "工作出勤场景",
          paragraphs: [
            "这些示例均使用 75% 的目标；输入您自己的出席人数和总人数以检查不同的目标。",
          ],
          items: [
            "10 人中有 9 人参加：您可以再错过 2 节课 — `9 ÷ 12 = 75%`。在 80% 的目标下，您只能错过 1 节课。",
            "4 节课中有 3 人参加：您可以错过 0 节课 — 错过下一节课则为 `3 ÷ 5 = 60%`。",
            "10 人中有 7 人参加：您低于目标，需要连续参加 2 门课程 - `9 ÷ 12 = 75%`。",
            "0 参加了 10 节课：您需要连续参加 30 节课 — `30 ÷ 40 = 75%`。",
            "40 人中有 30 人出席：您恰好在 `75%`，可以缺席 0 节课 — 下一次缺课给出 `30 ÷ 41 = 73.17%`。",
            "30 人中有 24 人参加：您在 `80%`，可能缺席 2 节课 — `24 ÷ 32 = 75%`。",
          ],
        },
        {
          heading: "回到目标",
          paragraphs: [
            "如果您低于目标，您以后参加的每一门课程都会在这两个数字上加一，因此百分比会逐渐变化。",
            "10 人中，有 7 人参加了 75% 的目标，连续参加 2 节课的成绩为 `9 ÷ 12 = 75%`。从 0 分（满分 10 分）开始，您需要 30 门课程。",
          ],
        },
        {
          heading: "为什么 75% 是通常的目标",
          paragraphs: [
            "许多印度大学和 CBSE 要求 75% 的出勤率才能参加考试。有的大学规定80%或85%。",
            "病假、值班假和慰问是按该计算器不知道的机构规则处理的。在依赖结果之前，请使用官方数字。",
          ],
        },
        {
          heading: "此计算器不执行的操作",
          paragraphs: [
            "它不会跟踪每个科目的出勤情况，不会对某些课程的权重高于其他课程，也不会应用舍入和宽恕规则。",
            "如果您需要分数百分比，请使用[百分比计算器](/percentage-calculator)。要转换 CGPA，请使用 [CGPA 计算器](/cgpa-calculator)。",
            "一切都在您的浏览器中运行；班级计数和目标不会上传或存储。",
          ],
        },
      ],
    },
    marksCalculator: {
      title: "分数百分比计算器 — AppKitX",
      metaDescription:
        "免费分数百分比计算器：将考试分数转换为总分数的百分比，或将每个科目的分数和最高分数相加以获得总百分比。",
      name: "分数百分比计算器",
      description:
        "将考试分数转换为总分的百分比，或将每个科目的分数相加以获得总分。",
      cardDescription: "考试分数以百分比、总体分数或逐科目分数表示。",
      keywords: [
        "分数百分比",
        "分数百分比计算器",
        "分数百分比计算器",
        "分数百分比",
        "计算分数百分比",
        "6 个科目",
        "科目百分比",
        "考试分数百分比",
        "获得的分数",
        "总分",
      ],
      modeLegend: "模式",
      overallOption: "总分",
      subjectsOption: "科目",
      obtainedLabel: "获得的分数",
      obtainedHint: "您在最高分之外的分数。",
      maxLabel: "最高分",
      maxHint: "考试或学期的评分总分。",
      subjectsHint:
        "每个主题添加一行，最多 {count}。每个科目的最大值从 100 开始。",
      subjectLabel: "科目 {count}",
      subjectObtainedLabel: "获得的分数",
      subjectMaxLabel: "超出",
      addSubject: "添加科目",
      removeSubject: "删除科目 {count}",
      resultLabel: "百分比",
      obtainedTotalLabel: "获得的分数",
      maxTotalLabel: "最高分",
      summary: "您获得了 {obtained} 分，共 {max} 分 — {percentage}%。",
      privacyTitle: "本地计算",
      privacyBody: "标记和最大值保留在此浏览器中。没有上传或存储任何内容。",
      errors: {
        obtainedRequired: "输入获得的分数。",
        obtainedInvalid: "输入有效的分数。",
        obtainedRange: "输入 0 到 100,000 之间的分数。",
        maxRequired: "输入最大分数。",
        maxInvalid: "输入有效的最大分数值。",
        maxRange: "输入 1 到 100,000 之间的最大值。",
        obtainedExceedsMax: "获得的分数不能超过最高分数。",
        subjectRequired: "输入至少一门科目的分数。",
        tooManySubjects: "使用 12 个或更少的科目。",
      },
      sections: [
        {
          heading: "如何计算分数百分比",
          paragraphs: [
            "百分比 = 获得的分数 ÷ 最高分 × 100。如果您的得分为 380 分（满分 500 分），即为 `380 ÷ 500 = 76%`。",
            "当考试已经给出单一总计时，请使用单一总计模式。当您只有每个科目的分数时，请使用按科目模式。",
          ],
        },
        {
          heading: "按科目添加分数",
          paragraphs: [
            "每行都有自己的最大值，因此 30 分的实践论文和 70 分的理论论文可以放在 100 分的科目旁边。计算器将每个获得的分数和每个最大值相加，然后将两个总数相除。",
            "100 名受试者中，有 6 名受试者（78、85、92、67、88 和 90）给出了 `500 ÷ 600 = 83.33%`。",
          ],
        },
        {
          heading: "工作百分比示例",
          items: [
            "单个总计：`456 ÷ 500 × 100 = 91.2%`。",
            "100 名科目中有 6 名：`78 + 85 + 92 + 67 + 88 + 90 = 500`； `500 ÷ 600 × 100 = 83.33%`。",
            "混合最大值：实践 30 分中的 26 分，理论论文 70 分中的 58 分给出 `84 ÷ 100 × 100 = 84%`。",
            "按主题划分，总分不同：50 分中的 45 分、50 分中的 38 分和 100 分中的 72 分给出 `155 ÷ 200 × 100 = 77.5%`。",
            "750 门考试：`612 ÷ 750 × 100 = 81.6%`。",
          ],
        },
        {
          heading: "百分比、百分位数和 CGPA",
          paragraphs: [
            "百分比是您得分的比例。百分位数将您的排名与其他考生进行比较，而 CGPA 是平均绩点，而不是总分。相同的考试可能会产生截然不同的百分位数和百分比值。",
            "如果您已有 CGPA，请使用 [CGPA 百分比计算器](/cgpa-calculator)。对于简单的整体部分百分比，请使用[百分比计算器](/percentage-calculator)。",
          ],
        },
        {
          heading: "舍入和棋盘规则",
          paragraphs: [
            "计算器会除以您的精确总数并显示两位小数。在发布最终结果之前，委员会和大学可能会四舍五入到最接近的整数、去掉小数或对内部评估进行加权。",
            "按照标记表上显示的方式输入标记。如果您的机构应用宽限标记、适度标记或五局三胜制规则，请使用调整后的标记而不是原始标记。",
          ],
        },
        {
          heading: "此计算器不执行的操作",
          paragraphs: [
            "它不会将分数转换为成绩、分部或 GPA，并且不知道董事会的舍入、审核或科目加权规则。它也不跟踪出勤情况；使用[出勤计算器](/attendance-calculator)。",
            "一切都在您的浏览器中运行；标记和最大值不会上传或存储。",
          ],
        },
      ],
    },
    cgpaCalculator: {
      title: "CGPA 到百分比计算器 — AppKitX",
      metaDescription:
        "免费 CGPA 到百分比计算器：使用 CBSE 9.5 乘数或自定义乘数将 10 点 CGPA 转换为百分比，然后将百分比转换回 CGPA。",
      name: "CGPA 到百分比计算器",
      description:
        "使用 CBSE 9.5 乘数或您所在大学指定的乘数，将 CGPA 与百分比相互转换。",
      cardDescription: "使用自定义乘数将 CGPA 转换为百分比并返回。",
      keywords: [
        "cgpa",
        "cgpa 百分比",
        "cgpa 计算器",
        "cgpa 百分比",
        "cbse cgpa",
        "平均绩点",
        "分数百分比",
        "大学 cgpa",
      ],
      modeLegend: "模式",
      modes: {
        "cgpa-to-percentage": {
          optionLabel: "CGPA → 百分比",
          valueLabel: "CGPA",
          valueHint: "您的累积平均绩点，例如 8.2。",
        },
        "percentage-to-cgpa": {
          optionLabel: "百分比 → CGPA",
          valueLabel: "百分比 (%)",
          valueHint: "您的百分比，例如 77.9。",
        },
      },
      multiplierLabel: "乘数",
      multiplierHint:
        "CBSE 使用 9.5。许多大学使用 10。输入您所在机构指定的乘数。",
      multiplierPlaceholder: "9.5",
      unitPercentage: "%",
      unitCgpa: "CGPA",
      captionCgpaToPercentage: "{value} CGPA 与 {multiplier} 乘数。",
      captionPercentageToCgpa: "{value}% 除以 {multiplier}。",
      formulas: {
        "cgpa-to-percentage": "CGPA × 乘数",
        "percentage-to-cgpa": "百分比 ÷ 乘数",
      },
      errors: {
        valueRequired: "输入一个值。",
        valueInvalid: "输入有效数字。",
        valueRange: "输入 0 到 100 之间的值。",
        multiplierRequired: "输入乘数。",
        multiplierInvalid: "输入有效的乘数。",
        multiplierRange: "输入 1 到 100 之间的乘数。",
      },
      sections: [
        {
          heading: "转换原理",
          paragraphs: [
            "百分比 = CGPA × 乘数。乘数是机构之间唯一变化的东西：CBSE 和许多印度委员会发布 9.5，而许多大学使用 10。",
            "计算器保持完全精度，仅将显示的结果四舍五入到小数点后两位。 `8.2 × 9.5 = 77.9` 和 `9.0 × 9.5 = 85.5`。",
            "没有单一的国家公式。一所大学的 CGPA 不能与另一所大学的 CGPA 直接比较，除非两者使用相同的比例和相同的乘数。",
          ],
        },
        {
          heading: "您应该使用哪个乘数",
          paragraphs: [
            "使用印在成绩单、成绩单或大学转换政策上的乘数。如果政策没有规定，请在申请中使用结果之前询问考试单元。",
            "通用约定：CBSE 9.5，许多大学为10，一些工程学院采用固定扣除额的公式，例如`(CGPA − 0.75) × 10`。最后一个不是普通的乘数，因此该计算器无法应用它；在这种情况下请使用官方公式。",
          ],
        },
        {
          heading: "大学和董事会转换规则",
          paragraphs: [
            "以下规则是机构发布的常见示例。请务必确认成绩卡上打印的计划或规定年份，因为几所大学对旧批次和新批次使用不同的公式。",
          ],
          items: [
            "CBSE X 级（指示性）：`percentage = CGPA × 9.5` — 8.2 CGPA 变为 `77.9%`。",
            "VTU B.E./B.Tech 2015、2017 和 2018 年方案：`percentage = (CGPA − 0.75) × 10` — 8.2 CGPA 变为 `74.5%`。",
            "VTU 2021 和 2022 方案：`percentage = CGPA × 10` — 8.2 CGPA 变为 `82%`。",
            "KTU B.Tech 2019 计划（2023 年 6 月修订）：`percentage = CGPA × 10` — 8.2 CGPA 变为 `82%`。早期的 KTU 规则是 `10 × CGPA − 2.5`。",
            "安娜大学（R2015、R2018和R2019大学系，以及R2021附属学院）：`percentage = CGPA × 10` - 8.2 CGPA变为`82%`。",
            "JNTU Hyderabad B.Tech（R22 和 R25 规定）：`percentage = (CGPA − 0.5) × 10` — 8.2 CGPA 变为 `77%`。 JNTU Kakinada 和 JNTU Anantapur 是独立的大学，有自己的规则。",
            "德里大学：UGCF-2022本科课程使用`Grand CGPA × 10`；较早的 CBCS 本科生和 PG 课程使用 `CGPA × 9.5`。",
          ],
        },
        {
          heading: "当您的大学使用另一个公式时",
          paragraphs: [
            "孟买大学 2026 年 1 月的通知停止了基于公式的 CGPA 对其所涵盖课程的百分比转换，并转为基于分数的转换证书。向您的大学索取当前的证书，而不是应用旧的公式。",
            "其他大学和自治学院也可能有所不同。如果您的评分表或成绩单上没有打印任何规则，请在申请表上输入百分比之前询问考试单元。",
          ],
        },
        {
          heading: "将百分比转换回 CGPA",
          paragraphs: [
            "将百分比除以相同的乘数：`CGPA = percentage ÷ multiplier`。在两个方向上使用相同的乘数将返回原始 CGPA。",
            "使用不同乘数的转换将不会返回原始值。这是预料之中的：乘数是一种制度政策选择，而不是一个数学常数。",
          ],
        },
        {
          heading: "工作示例",
          items: [
            "`8.2 × 9.5 = 77.9%` — CBSE 乘数。",
            "`9.0 × 9.5 = 85.5%`.",
            "`7.5 × 10 = 75%` — 使用 10 的大学。",
            "`82 ÷ 9.5 = 8.63 CGPA` — 相反方向。",
            "`75 ÷ 10 = 7.5 CGPA`.",
          ],
        },
        {
          heading: "此计算器不执行的操作",
          paragraphs: [
            "它不知道你们大学的规则。它应用您输入的乘数，而不应用其他任何内容。",
            "它不按学分对课程进行加权。对于学分加权 GPA，请使用 [GPA 计算器](/gpa-calculator)。",
            "它不会将分数转换为百分比。如果您已得分，请使用[百分比计算器](/percentage-calculator)。",
            "一切都在您的浏览器中运行； CGPA、百分比和乘数不会上传或存储。",
          ],
        },
      ],
    },
    gpaCalculator: {
      title: "GPA 计算器 — AppKitX",
      metaDescription:
        "免费加权 GPA 计算器：输入课程学分和成绩，选择 4.0 或自定义评分标准，然后查看 GPA、总学分和课程数。无需帐户。",
      name: "GPA 计算器",
      description:
        "根据课程成绩和学分计算学分加权 GPA，并具有可配置的评分标准。",
      cardDescription: "根据课程学分和成绩计算加权 GPA。",
      keywords: [
        "gpa",
        "gpa 计算器",
        "加权 gpa",
        "平均绩点",
        "大学 gpa",
        "大学 gpa",
        "学分",
        "评分标准",
        "学期 gpa",
      ],
      coursesHeading: "课程",
      courseLimit: "最多 30 门课程。",
      emptyRowsHint:
        "完全空的行将被忽略；任何包含姓名、学分或成绩的行都必须完整。",
      addCourse: "添加课程",
      removeCourse: "删除课程 {index}",
      courseNameLabel: "课程 {index} 名称（可选）",
      courseNamePlaceholder: "例如生物学",
      creditsLabel: "学分 {index}",
      creditsPlaceholder: "3",
      gradeLabel: "年级 {index}",
      gradePlaceholder: "选择年级",
      gradePoints: "{points} 分",
      calculate: "计算 GPA",
      reset: "重置",
      activeScaleLabel: "有效评分标准",
      activeScaleDisplay: "{name} · 最大{max}",
      defaultScaleName: "4.0 字母比例",
      defaultScaleNote: "常见比例示例 - 检查您所在机构的政策。",
      scaleEditorSummary: "自定义评分等级",
      scaleNameLabel: "等级名称",
      scaleNamePlaceholder: "例如4.0 字母刻度",
      scaleMaxLabel: "刻度最大值",
      scaleMaxHint: "使用您所在机构授予的最高分数。默认值为 4.0。",
      scaleGradesLabel: "等级映射",
      scaleGradeLabel: "年级 {index}",
      scalePointsLabel: "点 {index}",
      addGrade: "添加等级",
      removeGrade: "删除等级 {index}",
      applyScale: "应用比例",
      resetScale: "重置为默认值",
      scaleApplied: "应用分级比例。",
      scaleAppliedInvalidated: "应用评分标准。重新选择下面标记的成绩。",
      scaleReset: "恢复默认 4.0 比例。",
      scaleResetInvalidated: "恢复默认 4.0 比例。重新选择下面标记的成绩。",
      resultLabel: "结果",
      gpaUnit: "GPA",
      totalCreditsLabel: "总学分",
      coursesIncludedLabel: "包含的课程",
      scaleUsedLabel: "评分标准",
      courseCountOne: "{count} 课程",
      courseCountMany: "{count} 课程",
      emptyTitle: "尚无 GPA",
      emptyHint: "添加课程并选择计算平均绩点。",
      privacyTitle: "本地计算",
      privacyBody:
        "课程名称、学分、成绩和 GPA 保留在此浏览器中。没有上传或存储任何内容。",
      errors: {
        noCourses: "添加至少一门带有学分和成绩的课程。",
        creditsRequired: "输入学时。",
        creditsInvalid: "输入有效的学时。",
        creditsRange: "输入 0.1 到 30 之间的学分。",
        gradeRequired: "选择成绩。",
        gradeUnknown: "从活动等级中选择一个等级。",
        gradeInvalidated: "该等级不再处于有效等级中。再次选择等级。",
        scaleNameRequired: "输入比例名称。",
        scaleMaxInvalid: "输入有效的最大刻度。",
        scaleMaxRange: "输入 100 或更小的刻度最大值。",
        noGrades: "添加至少一个有效成绩。",
        scaleGradeRequired: "输入成绩标签。",
        scaleGradeDuplicate: "成绩标签必须是唯一的。",
        scalePointsInvalid: "输入有效的绩点。",
        scalePointsRange: "绩点不能超过 {max} 的等级上限。",
      },
      sections: [
        {
          heading: "加权 GPA 的工作原理",
          paragraphs: [
            "GPA 是学分加权平均值：每门课程的绩点乘以其学分，结果相加，然后将总分除以学分总和。",
            "公式为`GPA = Σ(credits × grade points) / Σ(credits)`。计算保持完全精度，并且仅将显示的 GPA 四舍五入到小数点后两位。",
            "对于基于百分比的分数，[百分比计算器](/percentage-calculator) 可以在将分数映射到机构的成绩等级之前转换值或比较分数。",
          ],
        },
        {
          heading: "学分和课程行",
          paragraphs: [
            "输入每门课程 0.1–30 学分。课程名称是可选的。完全空的行将被忽略，但任何包含姓名、学分或成绩的行都必须完整。",
            "一次计算中最多可包含 30 门课程。绝不会显示部分 GPA：在结果出现之前，每个非空行都必须有效。",
          ],
        },
        {
          heading: "分级比例不同",
          paragraphs: [
            "默认 4.0 字母比例是一个常见示例，而不是通用标准。机构和国家使用不同的等级标签、分值、最大值和权重规则。",
            "使用比例编辑器设置您机构的名称、最大值和映射。更改比例会更新等级选项；如果选定的标签不再存在，则受影响的课程将被标记，并且必须重新选择其成绩。",
          ],
        },
        {
          heading: "学术政策",
          paragraphs: [
            "此计算器根据您输入的值报告加权 GPA。它不适用机构特定的规则，例如重复课程、通过/失败处理、转学分、成绩替换、舍入政策或荣誉权重。",
            "在将结果用于学术决策之前，请检查您所在机构的官方政策。",
          ],
        },
        {
          heading: "示例",
          paragraphs: [
            "A 处的 3 个学分 (4.0)、B 处的 4 个学分 (3.0) 和 C 处的 3 个学分 (2.0) 使 10 个学分的 GPA 达到 3.00。",
            "A 的 1.5 学分 (4.0) 和 B 的 2.5 学分 (3.0) 的 4 个学分的 GPA 为 3.38。",
            "分母中保留零分成绩：A 处的 3 个学分和 F 处的 3 个学分的 GPA 为 2.00。",
          ],
        },
        {
          heading: "隐私",
          paragraphs: [
            "课程名称、学分、成绩和计算的 GPA 均在此浏览器中处理。它们永远不会上传、存储在浏览器存储中或包含在分析事件中。",
          ],
        },
      ],
    },
    sgpaCalculator: {
      title: "SGPA 计算器 — AppKitX",
      metaDescription:
        "免费 SGPA 计算器：输入 10 分制或自定义等级的学期课程学分和成绩分，并获得您的学分加权 SGPA、总学分和课程数。无需帐户。",
      name: "SGPA 计算器",
      description:
        "根据课程成绩和学分计算您学期的学分加权 SGPA，并采用可编辑的 10 分评分标准。",
      cardDescription: "根据课程学分和成绩计算学期 SGPA。",
      keywords: [
        "sgpa",
        "平均绩点计算器",
        "学期 gpa",
        "学期平均绩点",
        "如何计算sgpa",
        "信用加权SGPA",
        "10 分评分标准",
        "大学平均绩点",
        "大学平均绩点",
        "学期成绩计算器",
      ],
      coursesHeading: "学期课程",
      courseLimit: "最多 30 门课程。",
      emptyRowsHint:
        "完全空的行将被忽略；任何包含姓名、学分或成绩的行都必须完整。",
      addCourse: "添加课程",
      removeCourse: "删除课程 {index}",
      courseNameLabel: "课程 {index} 名称（可选）",
      courseNamePlaceholder: "例如数据结构",
      creditsLabel: "学分 {index}",
      creditsPlaceholder: "3",
      gradeLabel: "年级 {index}",
      gradePlaceholder: "选择年级",
      gradePoints: "{points} 分",
      calculate: "计算SGPA",
      reset: "重置",
      activeScaleLabel: "有效评分标准",
      activeScaleDisplay: "{name} · 最大{max}",
      defaultScaleName: "10 点示例量表",
      defaultScaleNote: "常见映射示例 — 检查您所在机构的政策。",
      scaleEditorSummary: "自定义评分等级",
      scaleNameLabel: "等级名称",
      scaleNamePlaceholder: "例如大学10分制",
      scaleMaxLabel: "刻度最大值",
      scaleMaxHint: "使用您所在机构授予的最高绩点。默认示例是 10.0。",
      scaleGradesLabel: "等级映射",
      scaleGradeLabel: "年级 {index}",
      scalePointsLabel: "点 {index}",
      addGrade: "添加等级",
      removeGrade: "删除等级 {index}",
      applyScale: "应用比例",
      resetScale: "重置为默认值",
      scaleApplied: "应用分级比例。",
      scaleAppliedInvalidated: "应用评分标准。重新选择下面标记的成绩。",
      scaleReset: "恢复默认 10.0 比例。",
      scaleResetInvalidated: "恢复默认 10.0 比例。重新选择下面标记的成绩。",
      resultLabel: "结果",
      gpaUnit: "SGPA",
      totalCreditsLabel: "总学分",
      coursesIncludedLabel: "包含的课程",
      scaleUsedLabel: "评分标准",
      courseCountOne: "{count} 课程",
      courseCountMany: "{count} 课程",
      emptyTitle: "还没有SGPA",
      emptyHint: "添加课程并选择计算 SGPA。",
      privacyTitle: "本地计算",
      privacyBody:
        "课程名称、学分、成绩和 SGPA 保留在此浏览器中。没有上传或存储任何内容。",
      errors: {
        noCourses: "添加至少一门带有学分和成绩的课程。",
        creditsRequired: "输入学时。",
        creditsInvalid: "输入有效的学时。",
        creditsRange: "输入 0.1 到 30 之间的学分。",
        gradeRequired: "选择成绩。",
        gradeUnknown: "从活动等级中选择一个等级。",
        gradeInvalidated: "该等级不再处于有效等级中。再次选择等级。",
        scaleNameRequired: "输入比例名称。",
        scaleMaxInvalid: "输入有效的最大刻度。",
        scaleMaxRange: "输入 100 或更小的刻度最大值。",
        noGrades: "添加至少一个有效成绩。",
        scaleGradeRequired: "输入成绩标签。",
        scaleGradeDuplicate: "成绩标签必须是唯一的。",
        scalePointsInvalid: "输入有效的绩点。",
        scalePointsRange: "绩点不能超过 {max} 的等级上限。",
      },
      sections: [
        {
          heading: "SGPA 是如何计算的",
          paragraphs: [
            "SGPA 是一学期获得的学分加权平均值：将每门课程的学分乘以其学分，将结果相加，然后除以总学分。",
            "公式为`SGPA = Σ(credits × grade points) / Σ(credits)`。计算保持全精度，并且仅将显示的 SGPA 舍入到小数点后两位。",
          ],
        },
        {
          heading: "学分、课程和评分标准",
          paragraphs: [
            "输入每门课程 0.1–30 学分。课程名称是可选的。完全空的行将被忽略，但任何包含姓名、学分或成绩的行都必须完整。一次计算中最多可以包含 30 门课程，并且从不显示部分 SGPA。",
            "默认的 10 分制是一个常见的示例，而不是通用标准。大学的等级字母、分值、最大值和权重规则各不相同。使用比例编辑器来匹配您的机构；更改比例会保留有效的选择并标记必须重新选择的等级。",
          ],
        },
        {
          heading: "SGPA 与 CGPA 和 GPA",
          paragraphs: [
            "SGPA涵盖一学期； CGPA 通常是整个课程的学期绩点的学分加权平均值。此页面仅计算学期值，不应用您所在大学自己的舍入、学分乘数或 CGPA 规则。",
            "对于 4.0 或自定义比例的课程平均值，请使用 [GPA 计算器](/gpa-calculator)；要使用大学的官方乘数将 CGPA 转换为百分比，请使用 [CGPA 计算器](/cgpa-calculator)。",
          ],
        },
        {
          heading: "示例",
          paragraphs: [
            "四门课程：O (10) 4 个学分、A (9) 3 个学分、B (8) 3 个学分和 P (4) 2 个学分给出 `(40 + 27 + 24 + 8) ÷ 12 = 8.25 SGPA`。",
            "零分成绩保留在分母中：O (10) 处的 3 个学分和 F (0) 处的 3 个学分给出 `30 ÷ 6 = 5.00 SGPA`。",
            "十进制学分的工作方式相同：O (10) 处的 1.5 个学分和 A (9) 处的 2.5 个学分给出 `(15 + 22.5) ÷ 4 = 9.375`，显示为 9.38。",
          ],
        },
        {
          heading: "学术政策和限制",
          items: [
            "计算器根据您输入的值报告加权 SGPA。它不适用特定于机构的规则，例如重复课程、通过/失败处理、转学分、宽限分数、成绩替换、相对评分或舍入政策。",
            "在将结果用于学术决策之前，请检查您所在机构的官方政策和成绩卡。",
            "负数、零分或分数无效学分和未知成绩将被拒绝，而不是默默地放弃。",
            "规模最大上限为 100；成绩分不能为负、非有限或高于等级最大值，并且成绩标签必须是唯一的，忽略大小写。",
          ],
        },
        {
          heading: "隐私",
          paragraphs: [
            "课程名称、学分、成绩和计算出的 SGPA 在此浏览器中处理。它们永远不会上传、存储在浏览器存储中或包含在分析事件中。",
          ],
        },
      ],
    },
    unitConverter: {
      title: "单位换算 — AppKitX",
      metaDescription:
        "长度、重量、温度、面积和体积的免费单位转换器：将米转换为英尺、将千克转换为磅、将平方米转换为平方英尺、将升转换为美制加仑等。",
      name: "单位换算",
      description:
        "通过基于浏览器的精确计算来转换长度、重量、温度、面积和体积。",
      cardDescription: "长度、重量、温度、面积和体积转换。",
      keywords: [
        "单位转换器",
        "长度",
        "重量",
        "质量",
        "温度",
        "面积",
        "体积",
        "公制",
        "英制",
        "米",
        "英尺",
        "千克",
        "磅",
        "摄氏度",
        "华氏度",
        "英寸",
        "英里",
        "盎司",
        "开尔文",
        "平方米",
        "平方英尺",
        "英亩",
        "公顷",
        "升",
        "毫升",
        "美制加仑",
        "杯",
        "液量盎司",
      ],
      categoryLegend: "换算",
      categories: {
        length: "长度",
        weight: "重量",
        temperature: "温度",
        area: "面积",
        volume: "体积",
      },
      units: {
        length: {
          mm: "毫米",
          cm: "厘米",
          m: "米",
          km: "公里",
          in: "英寸",
          ft: "英尺",
          yd: "码",
          mi: "英里",
        },
        weight: {
          mg: "毫克",
          g: "克",
          kg: "公斤",
          t: "公吨",
          oz: "盎司",
          lb: "磅",
          st: "石",
        },
        temperature: {
          c: "摄氏度",
          f: "华氏度",
          k: "开尔文",
        },
        area: {
          cm2: "平方厘米",
          m2: "平方米",
          km2: "平方公里",
          ft2: "平方英尺",
          yd2: "平方码",
          ac: "英亩",
          ha: "公顷",
        },
        volume: {
          ml: "毫升",
          l: "升",
          m3: "立方米",
          tsp: "美式茶匙",
          tbsp: "美式汤匙",
          floz: "美式液量盎司",
          cup: "美式杯",
          pt: "美式品脱",
          qt: "美式夸脱",
          gal: "美式加仑",
        },
      },
      valueLabel: "值",
      valueHint: "要转换的数字。",
      fromLabel: "从",
      toLabel: "到",
      errors: {
        belowAbsoluteZero:
          "温度必须等于或高于绝对零（−273.15 °C、−459.67 °F 或 0 K）。",
      },
      caption: "{value} {from} = {result} {to}",
      copyText: "{value} {from} = {result} {to}",
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "选择五个转换类别之一 - 长度、重量、温度、面积或体积 - 输入值，然后选择两侧的单位。选择“计算”以查看转换后的值以及完整写出的相同转换。",
            "一切都在您的浏览器中运行。值按照输入的值进行转换，因此负数可以按预期处理差异；对于温度，它们根据绝对零进行检查。",
          ],
        },
        {
          heading: "长度和重量",
          paragraphs: [
            "长度和重量转换乘以精确定义：`1 in = 2.54 cm`、`1 ft = 0.3048 m`、`1 mi = 1.609344 km`、`1 lb = 0.45359237 kg` 和 `1 oz = 28.349523125 g`。公制单位使用标准前缀和 `1 st = 14 lb`。",
          ],
        },
        {
          heading: "面积",
          paragraphs: [
            "面积使用平方单位，因此每个因子都是相应的线性定义的平方：`1 ft² = 0.3048² m² = 0.09290304 m²` 和 `1 yd² = 0.9144² m² = 0.83612736 m²`。",
            "`1 hectare = 10,000 m²` 和 `1 acre = 4,840 yd² = 4,046.8564224 m²` 使用国际码。英亩和公顷是土地计量单位；两者都不是另一个的公制前缀。",
          ],
        },
        {
          heading: "体积",
          paragraphs: [
            "体积在内部使用立方米：`1 L = 0.001 m³` 和 `1 mL = 0.000001 m³`。升和毫升是立方米的精确细分。",
            "美国体积单位是美国习惯单位，而不是英国英制单位。 `1 US gallon = 231 in³ = 3.785411784 L`;美国液量盎司、杯、品脱、夸脱、汤匙和茶匙是加仑的精确分数。美制杯的容量为 236.5882365 毫升，而不是 240 毫升美制法定杯或 250 毫升公制杯。",
            "英国英制加仑、品脱和液量盎司不包含在此版本中，美国干量单位也不包含在其中。 `US` 限定符出现在每个美国单位名称和符号中，因此转换不会被错误地读取为英制。",
          ],
        },
        {
          heading: "温度",
          paragraphs: [
            "温度是仿射的，不是简单的比率：`°F = °C × 9/5 + 32` 和 `K = °C + 273.15`。这就是为什么摄氏度值加倍并不会使热量加倍的原因。低于绝对零的值将被拒绝，而不是产生不可能的结果。",
          ],
        },
        {
          heading: "精度和假设",
          items: [
            "结果在内部保持完全精度，并以最多 10 位有效数字显示，因此小值保持可读性，并且精确的定义不会收集舍入噪声。",
            "计算使用 IEEE-754 浮点数。为了便于阅读，显示的值进行了四舍五入，并不要求每个结果都采用精确的十进制算术。",
            "转换器仅处理长度、重量、温度、面积和体积 - 对于速度，请使用 [速度转换器](/speed-converter)。它不处理压力、能量或货币，也从不根据输入猜测单位。",
            "美国惯用体积单位在单位名称和符号中均标记为 `US`。避免使用“加仑”或“杯”等不合格术语，因为它们在其他系统中表示不同的体积。",
            "显示的数字遵循页面语言：西班牙语为小数点逗号，英语为小数点。",
          ],
        },
      ],
    },
    speedConverter: {
      title: "速度转换器 — AppKitX",
      metaDescription:
        "免费速度转换器，用于公里每小时、英里每小时、米每秒、英尺每秒和节 - 在浏览器中提供准确的结果。",
      name: "速度转换器",
      description:
        "在公里每小时、英里每小时、米每秒、英尺每秒和节之间转换速度。",
      cardDescription:
        "在公里/小时、英里/小时、米/秒、英尺/秒和节之间进行转换。",
      keywords: [
        "速度",
        "速度",
        "速度转换器",
        "公里/小时",
        "公里/小时",
        "英里/小时",
        "米/秒",
        "英尺/秒",
        "节",
        "公里每小时",
        "英里每小时",
        "米每秒",
        "英尺每秒",
        "转换速度",
      ],
      units: {
        kmh: "公里每小时",
        mph: "英里每小时",
        ms: "米每秒",
        fts: "英尺每秒",
        kn: "节",
      },
      valueLabel: "速度",
      valueHint: "您要转换的速度。",
      fromLabel: "从",
      toLabel: "到",
      caption: "{value} {from} = {result} {to}",
      copyText: "{value} {from} = {result} {to}",
      resultOverflow: "转换后的值超出支持的数值范围。尝试一个接近于零的值。",
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "输入速度，选择其所在单位和所需单位，然后选择计算。结果显示为完整写出的相同转换，您可以一键复制它。",
            "一切都在您的浏览器中运行。转换器在内部保持完全精度并仅对显示结果进行舍入。对于长度、重量、温度、面积和体积，请使用[单位转换器](/unit-converter)。",
          ],
        },
        {
          heading: "精确定义",
          paragraphs: [
            "所有五个单位都是线性的，因此每次转换都是一次乘法：`1 m/s = 3.6 km/h`、`1 mph = 1.609344 km/h`、`1 ft/s = 1.09728 km/h` 和 `1 kn = 1.852 km/h`。",
            "节是每小时一海里，而不是每小时法定英里，这就是为什么 `1 kn = 1.150779448 mph`。",
          ],
        },
        {
          heading: "精度和假设",
          items: [
            "结果在内部保持完全精度，并以最多 10 位有效数字显示，因此小值保持可读性，并且精确的定义不会收集舍入噪声。",
            "负值被视为带符号的速度：它们正常转换而不是被拒绝。",
            "显示的数字遵循页面语言：西班牙语为小数点逗号，英语为小数点。",
          ],
        },
      ],
    },
    base64: {
      title: "Base64 编码器 — AppKitX",
      metaDescription:
        "免费 Base64 编码器和解码器：将文本转换为 Base64 并将 Base64 解码回文本，支持 UTF-8 — 一切都在您的浏览器中运行。",
      name: "Base64 编码器",
      description:
        "将文本转换为 Base64 并将 Base64 解码回文本 — UTF-8 安全，具有可选填充和 URL 安全输入。",
      cardDescription: "将文本编码为 Base64 并将 Base64 解码回文本。",
      keywords: ["base64", "编码", "解码", "编码器", "解码器", "转换", "文本"],
      modeLegend: "模式",
      modes: {
        encode: {
          optionLabel: "编码",
          inputLabel: "文本",
          inputHint: "文本编码为转换为 Base64 之前的 UTF-8。",
          outputLabel: "Base64",
          action: "编码",
        },
        decode: {
          optionLabel: "解码",
          inputLabel: "Base64",
          inputHint: "标准或 URL 安全 Base64；填充是可选的，并且空白将被忽略。",
          outputLabel: "文本",
          action: "解码",
        },
      },
      clear: "清除",
      errors: {
        emptyEncode: "输入您要编码的文本。",
        emptyDecode: "输入您要解码的 Base64。",
        invalid: "这不是有效的 Base64 — 检查字符和填充。",
      },
      statusIn: "输入：{count} 个字符",
      statusOut: "输出：{count} 个字符",
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "粘贴或键入到输入窗格中，选择编码或解码，然后选择操作。结果显示在输出窗格中，并且可以一键复制。",
            "一切都在您的浏览器中运行：您粘贴的文本永远不会发送到服务器。",
          ],
        },
        {
          heading: "Base64 是什么",
          paragraphs: [
            "Base64 将数据表示为 64 个可打印字符 — `A–Z`、`a–z`、`0–9`、`+` 和 `/` — 因此二进制内容可以通过纯文本格式（例如 JSON、XML、电子邮件和 URL）传输。",
            "Base64 是一种编码，而不是加密：任何人都可以对其进行解码，因此不得使用它来保护数据。如果编码内容是 JSON，[JSON 格式化程序](/json-formatter) 可以在解码后对其进行验证和漂亮打印，并且生成的标识符（例如 [UUID](/uuid-generator) 通常通过纯文本系统以这种方式进行传输。",
          ],
        },
        {
          heading: "安全地编码文本",
          paragraphs: [
            "文本首先转换为 UTF-8 字节，然后转换为 Base64，因此重音字符、CJK 文本和表情符号可以正确转换。",
            "解码将字节转换回 UTF-8。字节不是有效 UTF-8 的输入将被拒绝，而不是产生乱码。",
          ],
        },
        {
          heading: "假设和边缘情况",
          items: [
            "Base64 输入中的空格和换行符将被忽略，因此其他工具的包装输出将按原样解码。",
            "填充是可选的：`aGVsbG8=` 和 `aGVsbG8` 解码为相同的文本。",
            "URL 安全字母表将 `+` 和 `/` 替换为 `-` 和 `_`；它在解码时被接受，而编码输出始终使用带填充的标准字母表。",
            "字母表之外的字符、错误的填充以及不是有效 UTF-8 的字节序列将被内联消息拒绝。",
            "没有任何内容被压缩、加密或上传：文本完全在您的浏览器中转换。",
            "Base64短字符串是纯文本，因此可以用[二维码](/qr-code-generator)携带；更长的有效载荷超出了 QR 容量。",
          ],
        },
      ],
    },
    json: {
      title: "JSON 格式化程序 — AppKitX",
      metaDescription:
        "免费 JSON 格式化程序：使用两个空格缩进格式化 JSON，缩小它，并在输入无效时清除行和列错误。",
      name: "JSON 格式化程序",
      description:
        "使用两个空格缩进格式化 JSON、缩小它或检查行和列位置是否有错误。",
      cardDescription: "在浏览器中格式化、缩小并验证 JSON。",
      keywords: [
        "json",
        "格式",
        "格式化程序",
        "缩小",
        "验证",
        "漂亮打印",
        "美化",
      ],
      modeLegend: "模式",
      modes: {
        format: {
          optionLabel: "格式",
          action: "格式",
        },
        minify: {
          optionLabel: "缩小",
          action: "缩小",
        },
      },
      inputLabel: "JSON",
      inputHint: "粘贴或输入 JSON；可用时会报告无效输入和位置。",
      outputLabel: "输出",
      clear: "清除",
      errors: {
        empty: "输入 JSON 进行格式化。",
        invalid: "这不是有效的 JSON — 检查是否缺少引号、逗号或括号。",
        invalidAt: "行 {line}、列 {column} 处的 JSON 无效。",
      },
      statusIn: "输入：{count} 个字符",
      statusOut: "输出：{count} 个字符",
      statusValid: "有效 JSON",
      statusInvalid: "无效 JSON",
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "将 JSON 粘贴或输入到输入窗格中，选择“格式化”或“缩小”，然后选择操作。结果出现在输出窗格中，可供复制。",
            "一切都在您的浏览器中运行：您粘贴的 JSON 永远不会发送到服务器。",
          ],
        },
        {
          heading: "格式设置",
          paragraphs: [
            "格式会重新打印带有两个空格缩进和换行符的文档，因此嵌套对象和数组易于阅读。按键保持原来的顺序。",
          ],
        },
        {
          heading: "缩小",
          paragraphs: [
            "Minify 会删除所有无关紧要的空格并生成表示相同数据的最小文本 - 在将 JSON 粘贴到配置文件或 API 有效负载之前非常有用。如果结果必须通过纯文本通道传输，请使用 [Base64 编码器](/base64-encoder) 对其进行编码。",
          ],
        },
        {
          heading: "假设和边缘情况",
          items: [
            "只有空格发生变化：格式化和缩小重新缩进原始标记，因此键、字符串转义、数字文字和顺序保持准确 - 包括高于 JavaScript 安全整数限制的 64 位 ID。",
            "任何有效的 JSON 值都可以 — 对象、数组、字符串、数字、布尔值和 `null`。",
            "重复的键保留最后一个值，与浏览器中的 `JSON.parse` 行为匹配。",
            "当输入无效时，当可以确定该位置时，该消息会显示解析停止的行和列，并且输出窗格会在禁用复制的情况下被清除，因此不会错误地复制较旧的结果。",
            "输入仅解析为数据 - 从未评估 - 并且结果呈现为纯文本。",
          ],
        },
      ],
    },
    xmlFormatter: {
      title: "XML 格式化程序 — AppKitX",
      metaDescription:
        "免费的 XML 格式化程序和验证器：使用 2 或 4 个空格缩进美化或缩小浏览器中的 XML。命名空间、注释、CDATA、处理指令和混合内容都会被保留。",
      name: "XML 格式化程序",
      description:
        "使用命名空间、注释、CDATA 和混合内容保存来格式化、缩小和验证 XML — 完全在浏览器中进行。",
      cardDescription: "在浏览器中格式化、缩小和验证 XML。",
      keywords: [
        "xml 格式化程序",
        "格式化 xml",
        "美化 xml",
        "xml 验证器",
        "缩小 xml",
        "xml 漂亮打印",
        "xml 编辑器",
        "验证 xml",
      ],
      inputLabel: "XML 输入",
      inputPlaceholder: "<root>\n<item>value</item>\n</root>",
      inputHint: "粘贴 XML 或加载示例。解析和格式化保留在该浏览器中。",
      outputLabel: "格式化输出",
      outputPlaceholder: "格式化 XML 出现在此处。",
      indentLabel: "缩进",
      indentTwo: "2 个空格",
      indentFour: "4 个空格",
      format: "格式 XML",
      minify: "缩小",
      validate: "验证",
      loadExample: "加载示例",
      copyOutput: "复制输出",
      clear: "清除",
      statusFormatted: "格式化 · {count} 字符",
      statusMinified: "缩小 · {count} 字符",
      statusValid: "有效 XML · {count} 字符",
      statusExample: "已加载示例。",
      copySuccess: "输出已复制到剪贴板。",
      copyFailure: "复制失败 — 选择输出并手动复制。",
      errorDetailLabel: "解析器详细信息：",
      errors: {
        empty: "首先粘贴或键入 XML。",
        invalid: "XML 无效。",
        invalidAt: "行 {line}、列 {column} 处的 XML 无效。",
        invalidAtLine: "第 {line} 行的 XML 无效。",
        unsafe: "在不更改其内容的情况下，无法安全地格式化此 XML。",
        tooLarge: "该文档嵌套太深，无法安全处理。",
        entity: "为了安全起见，不支持带有自定义实体声明的文档。",
      },
      exampleXml:
        '<?xml version="1.0" encoding="UTF-8"?>\n<!-- Example order. Edit anything and format it again. -->\n<order xmlns="urn:example:shop" xmlns:customer="urn:example:customer" id="A-1042" status="pending">\n  <customer:name>Ada Lovelace</customer:name>\n  <items>\n    <item sku="KB-01" quantity="2">\n      <name>Mechanical keyboard</name>\n      <price currency="USD">129.00</price>\n    </item>\n    <item sku="CB-02" quantity="1">\n      <name>USB-C cable</name>\n      <price currency="USD">19.50</price>\n    </item>\n  </items>\n  <note><![CDATA[Deliver before 5 PM & call on arrival.]]></note>\n  <message>Thanks for your <em>order</em>!</message>\n  <?source warehouse?>\n</order>',
      privacyTitle: "在本地处理",
      privacyBody:
        "您的 XML 永远不会离开此浏览器。不会上传、存储或发送任何内容进行分析。",
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "将 XML 粘贴到编辑器中，选择 2 或 4 空格缩进，然后选择“设置 XML 格式”。 Minify 会删除格式化空白，而 Validate 会报告文档的格式是否正确，但不会生成输出。",
            "输出区域是只读的，并且在输入更改时被清除，因此它始终反映当前文档。复制输出准确复制显示的内容。",
          ],
        },
        {
          heading: "保留的内容",
          paragraphs: [
            "保留命名空间和命名空间声明、属性及其值、注释、CDATA 部分、处理指令、XML 声明和 DOCTYPE。空元素写为`<a/>`；实体引用和属性引号可以重新转义，但解析的值不会改变。",
            "使用自定义实体的文档无法解析，因为浏览器不会扩展 DTD 声明的实体。解析器详细信息解释了失败而不是猜测。",
          ],
        },
        {
          heading: "混合内容和空白",
          paragraphs: [
            "格式化程序仅在元素包含子元素且没有有意义的文本或 CDATA 的情况下添加换行符和缩进。具有混合内容的元素保持内联，纯文本元素保持每个空格与输入的完全相同。这可以防止缩进改变程序或人读取的文本。",
            "缩小会删除子块之间的纯空白文本。它永远不会从混合内容或纯文本元素中删除文本。如果通过重新解析和比较文档结构无法证明结果相等，则不返回任何输出。",
          ],
        },
        {
          heading: "解析器安全性和限制",
          paragraphs: [
            "解析使用浏览器的本机 XML 解析器，而不是 HTML 和正则表达式。 XML 永远不会被执行，并且外部 DTD 或实体也不会被获取。嵌套深度超过 2,048 层的文档将被拒绝，而不是冒堆栈溢出的风险。",
            "行号和列号来自浏览器的解析器消息（如果可用）；技术解析器详细信息单独显示。",
          ],
        },
        {
          heading: "隐私和相关工具",
          paragraphs: [
            "一切都发生在这个页面。您的 XML 不会上传、保存在浏览器存储中或包含在分析事件中。",
            "要格式化 JSON，请使用 [JSON 格式化程序](/json-formatter);要通过纯文本通道移动 XML，请使用 [Base64 编码器](/base64-encoder)。",
          ],
        },
      ],
    },
    qrCodeGenerator: {
      title: "二维码生成器 — AppKitX",
      metaDescription:
        "免费的客户端 QR 代码生成器，用于链接、文本、电子邮件、电话、短信、Wi-Fi 和 vCard 联系人。自定义颜色和大小，然后下载 PNG 或 SVG。",
      name: "二维码生成器",
      description:
        "为链接、文本、联系人、Wi-Fi 等生成可自定义的二维码 - 完全在您的浏览器中。",
      cardDescription: "为链接、文本、联系人和 Wi-Fi 生成可定制的 QR 码。",
      keywords: [
        "qr",
        "qr 码",
        "qr 码生成器",
        "生成 qr",
        "wifi qr",
        "vcard",
        "联系人 qr",
        "短信 qr",
        "url qr",
        "下载 qr",
      ],
      contentTypeLabel: "内容类型",
      contentTypes: {
        url: "URL/网站",
        text: "纯文本",
        email: "电子邮件地址",
        phone: "电话号码",
        sms: "短信",
        wifi: "Wi-Fi 网络",
        vcard: "vCard 联系人",
      },
      fields: {
        url: {
          label: "网站 URL",
          hint: "包括 https://,，否则我们将为您添加。",
          placeholder: "https://example.com",
        },
        text: {
          label: "文本",
          hint: "任何文本，包括换行符。",
          placeholder: "Hello from AppKitX",
        },
        email: {
          label: "电子邮件地址",
          hint: "对 mailto: 编码，打开访问者电子邮件应用程序的链接。",
          placeholder: "name@example.com",
        },
        phone: {
          label: "电话号码",
          hint: "数字和可选的前导 +。空格、破折号和括号被删除。",
          placeholder: "+1 555 123 4567",
        },
        sms: {
          phone: {
            label: "电话号码",
            hint: "数字和可选的前导 +。空格、破折号和括号被删除。",
            placeholder: "+1 555 123 4567",
          },
          message: {
            label: "消息（可选）",
            hint: "留空以打开没有草稿的消息应用程序。",
            placeholder: "您好！",
          },
        },
        wifi: {
          ssid: {
            label: "网络名称 (SSID)",
            hint: "网络名称与设备设置中显示的名称完全相同。",
            placeholder: "Studio Wi-Fi",
          },
          password: {
            label: "密码",
            hint: "在二维码中编码。对于开放网络留空。",
            placeholder: "网络密码",
          },
          passwordShow: "显示 Wi-Fi 密码",
          passwordHide: "隐藏 Wi-Fi 密码",
          securityLabel: "安全",
          securityHint: "WPA 涵盖 WPA2 和 WPA3。",
          securityOptions: {
            WPA: "WPA/WPA2/WPA3",
            WEP: "WEP",
            nopass: "None (open network)",
          },
          hiddenLabel: "隐藏网络",
          hiddenHint: "如果网络不广播其 SSID，则打开。",
        },
        vcard: {
          name: {
            label: "姓名",
            hint: "联系人的显示名称。",
            placeholder: "Ada Lovelace",
          },
          phone: {
            label: "电话号码（可选）",
            hint: "数字和可选的前导 +。",
            placeholder: "+1 555 123 4567",
          },
          email: {
            label: "电子邮件地址（可选）",
            hint: "添加联系人的电子邮件地址。",
            placeholder: "ada@example.com",
          },
          organization: {
            label: "组织（可选）",
            hint: "公司或团体名称。",
            placeholder: "Analytical Engines",
          },
          website: {
            label: "网站（可选）",
            hint: "包括 https://,，否则我们将为您添加。",
            placeholder: "https://example.com",
          },
        },
      },
      customization: {
        heading: "自定义",
        foregroundLabel: "前景色",
        backgroundLabel: "背景色",
        sizeLabel: "大小",
        sizeHint: "以 256、512 或 1024 像素导出 PNG 和 SVG。",
        sizeOptions: {
          small: "小",
          medium: "中",
          large: "大",
        },
        eccLabel: "错误修正",
        eccHint: "级别越高，可以承受的伤害越大，但保存的数据越少。",
        eccOptions: {
          L: "L — 低 (7%)",
          M: "M — 中 (15%)",
          Q: "Q — 四分位数 (25%)",
          H: "H — 高 (30%)",
        },
        quietZoneLabel: "包括安静区",
        quietZoneHint: "添加标准 4 模块边距扫描仪所需的边距。",
      },
      preview: {
        heading: "预览",
        placeholder: "输入内容生成二维码。",
        alt: "表单中输入内容的二维码。",
        downloadPng: "下载 PNG",
        downloadSvg: "下载 SVG",
        copyImage: "复制图像",
        copied: "二维码复制到剪贴板。",
        copyFailed: "无法复制图像。下载 PNG 即可。",
        copyUnsupported: "该浏览器无法复制图像。下载 PNG 即可。",
        capacityError:
          "此内容太长，无法容纳在二维码中。缩短它或选择较低的纠错级别。",
        privacyTitle: "在您的浏览器中生成",
        privacyBody: "您的内容在本地编码，不会上传、存储或发送到 QR 服务。",
        warnings: {
          inverted:
            "这看起来颠倒了。为了进行可靠的扫描，请在浅色背景上使用深色前景。",
          lowContrast:
            "低对比度可能会使该二维码难以扫描。选择较暗的前景或较亮的背景。",
        },
      },
      validation: {
        required: "此字段是必填字段。",
        invalidEmail: "输入有效的电子邮件地址。",
        invalidUrl: "输入有效的 URL，例如 https://example.com.",
        invalidUrlDomain: "输入公共网站域，例如 example.com。",
        invalidPhone: "输入有效的电话号码（3-15 位数字，可选前导 +）。",
        wifiPasswordRequired: "输入网络密码，或者对于开放网络选择“无”。",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "选择内容类型，填写字段，预览会在您键入时更新。选择颜色、尺寸和纠错，然后下载 PNG 或 SVG。",
            "一切都在您的浏览器中生成。在打印或发布代码之前，使用手机测试代码。",
          ],
        },
        {
          heading: "每种类型编码的内容",
          paragraphs: [
            "URL 成为网址（`https://` 缺失时添加）。电子邮件打开 `mailto:` 链接，电话号码使用 `tel:`，短信使用 `sms:` 链接和可选的编码消息。",
            "Wi-Fi 使用 `WIFI:` 格式以及 SSID、安全类型和密码。 vCard 联系人使用 `BEGIN:VCARD` 以及您提供的姓名、电话、电子邮件、组织和网站。纯文本完全按照输入进行编码；如果必须携带二进制或结构化数据，请先使用[Base64编码器](/base64-encoder)对其进行编码。",
          ],
        },
        {
          heading: "扫描提示",
          items: [
            "在浅色背景上使用深色前景。默认的白色石板具有强烈的对比度。",
            "保持安静区域开启：扫描仪期望模块周围有边距。",
            "更高的纠错能力可以承受更多的损坏，但适合的数据更少； M 是一个很好的默认值。",
            "在大规模打印之前，使用多个扫描仪测试下载的代码。",
          ],
        },
        {
          heading: "隐私",
          paragraphs: [
            "没有内容上传、存储或发送到第三方 QR 服务。生成器完全在此页面中运行，并且没有分析事件包含您键入的内容。",
          ],
        },
      ],
    },
    uuidGenerator: {
      title: "UUID 生成器 — AppKitX",
      metaDescription:
        "免费 UUID v4 生成器：在浏览器中创建一个或最多 100 个随机标识符，在大写或无连字符输出之间切换，并复制一个值或整个批次。",
      name: "UUID 生成器",
      description:
        "生成标准 UUID v4 值，一次一个或最多 100 个，每个值和批量复制 - 全部在您的浏览器中。",
      cardDescription: "生成随机 UUID v4 值并立即复制它们。",
      keywords: [
        "uuid",
        "uuid v4",
        "uuid 生成器",
        "guid",
        "随机 uuid",
        "唯一标识符",
        "标识符",
        "生成 uuid",
      ],
      quantityLabel: "如何许多 UUID",
      quantityHint: "每批选择 1 到 100 个。",
      optionsHeading: "格式设置",
      uppercaseLabel: "大写",
      uppercaseHint: "以大写显示 A–F。不会重新生成现有值。",
      compactLabel: "删除连字符",
      compactHint: "显示 32 个不带分隔符的十六进制数字。不会重新生成现有值。",
      generate: "生成 UUID",
      copyAll: "复制所有",
      clear: "清除",
      resultsHeading: "生成的 UUID",
      countOne: "{count} 生成的 UUID",
      countMany: "{count} 生成的 UUID",
      copyUuid: "复制 UUID {index}",
      copied: "已复制到剪贴板。",
      copyFailed: "复制失败 — 选择该值并手动复制。",
      emptyTitle: "尚无 UUID",
      emptyBody: "选择您需要的数量并生成批次。一切都保留在这个浏览器中。",
      privacyTitle: "本地生成",
      privacyBody:
        "UUID 来自浏览器的加密随机数生成器。没有任何内容发送到服务器。",
      errors: {
        quantity: "输入 1 到 100 之间的整数。",
        unsupportedTitle: "Web Crypto 不可用",
        unsupportedBody:
          "此浏览器不提供加密随机数生成器，因此无法创建安全 UUID。尝试使用当前版本的 Chrome、Firefox、Safari 或 Edge。",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "选择 1 到 100 之间的数量，生成批次，然后一次复制一个值或全部值。格式化开关适用于屏幕上已有的值，并且不会创建新的值。",
            "每个 UUID 都来自浏览器的加密随机数生成器。没有任何内容发送到服务器，也没有存储任何值。",
          ],
        },
        {
          heading: "UUID 是什么",
          paragraphs: [
            "UUID 是一个 128 位标识符，写为 5 组 32 个十六进制数字：`xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`。规范形式为小写并带有连字符。",
            "版本 4 UUID 是随机的：第 13 位十六进制数字始终为 `4`，第 17 位为 `8`、`9`、`a` 或 `b`。该结构使值可以被识别为标准 UUID。要通过纯文本系统移动一个，[Base64 编码器](/base64-encoder) 可以对其进行编码，[JSON 格式化程序](/json-formatter) 可以验证携带它的文档，[哈希生成器](/hash-generator) 可以生成用于完整性检查的摘要。",
          ],
        },
        {
          heading: "唯一性和安全性",
          paragraphs: [
            "UUID v4 值由 122 个随机位构建。在实践中，冲突可以忽略不计，但唯一性是概率性的——没有中央登记机构可以保证这一点。",
            "UUID 是一个标识符，而不是秘密：任何看到它的人都可以重复使用它。请勿将其用作密码、API 密钥或身份验证令牌。",
          ],
        },
        {
          heading: "假设和边缘情况",
          items: [
            "每批数量仅限100个；当您需要更多时生成另一批。",
            "无连字符的输出是相同的 32 个十六进制数字，没有分隔符，而不是不同的标识符。",
            "大写输出仅更改显示；比较时，UUID 不区分大小写。",
            "如果浏览器缺少 Web Crypto API，生成将被禁用，并且会显示解释而不是较弱的后备。",
          ],
        },
      ],
    },
    hashGenerator: {
      title: "哈希生成器 — AppKitX",
      metaDescription:
        "免费 SHA-256、SHA-384 和 SHA-512 哈希生成器：使用 Web Crypto 在浏览器中对文本进行哈希处理并复制小写十六进制摘要。没有上传任何内容。",
      name: "哈希生成器",
      description:
        "使用浏览器的 Web Crypto API 从文本生成 SHA-256、SHA-384 和 SHA-512 哈希 — 快速、本地且可复制。",
      cardDescription: "从文本生成 SHA-256、SHA-384 和 SHA-512 哈希值。",
      keywords: [
        "哈希",
        "哈希生成器",
        "sha-256",
        "sha256",
        "sha-384",
        "sha384",
        "sha-512",
        "sha512",
        "校验和",
        "摘要",
        "文本哈希",
      ],
      algorithmLegend: "算法",
      algorithmHint: "更改算法会根据当前文本重新计算哈希。",
      algorithms: {
        "SHA-256": "SHA-256",
        "SHA-384": "SHA-384",
        "SHA-512": "SHA-512",
      },
      inputLabel: "文本到哈希",
      inputHint: "UTF-8 输入；空格、行结尾和字母大小写都会影响摘要。",
      inputPlaceholder: "粘贴或输入文本...",
      generate: "生成哈希",
      clear: "清除",
      outputLabel: "哈希",
      outputPlaceholder: "—",
      outputHint: "此处显示小写十六进制输出。",
      copyHash: "复制哈希值",
      copied: "已复制到剪贴板。",
      copyFailed: "复制失败 — 选择哈希值并手动复制。",
      digestSummary: "{algorithm} · {count} 十六进制字符",
      statusGenerating: "正在生成 {algorithm} 哈希...",
      errors: {
        empty: "输入要哈希的文本。",
        unsupportedTitle: "Web Crypto 不可用",
        unsupportedBody:
          "该浏览器不提供 crypto.subtle.digest，因此无法生成哈希值。尝试使用当前版本的 Chrome、Firefox、Safari 或 Edge。",
        digestTitle: "哈希失败",
        digestBody: "浏览器无法计算摘要。请重试，或重新加载页面。",
      },
      securityTitle: "哈希不是加密",
      securityBody:
        "哈希是单向的，无法逆转。 SHA-256、SHA-384 和 SHA-512 是通用哈希值，而不是密码存储算法。使用 Argon2id、scrypt 或 bcrypt 作为密码。",
      privacyTitle: "本地计算",
      privacyBody:
        "您的文本和哈希值保留在此浏览器中。没有任何内容上传、存储或发送到服务器。",
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "选择 SHA-256、SHA-384 或 SHA-512，输入文本，然后选择生成哈希。更改算法会根据同一输入重新计算摘要，而不会清除文本。",
            "当需要时复制小写十六进制结果。相同的文本和算法总是产生相同的摘要；空格、行尾和大写是输入的一部分。",
          ],
        },
        {
          heading: "什么是哈希",
          paragraphs: [
            "加密哈希将任何输入映射到固定长度的摘要：SHA-256 为 64 个十六进制字符，SHA-384 为 96 个字符，SHA-512 为 128 个字符。一个小的输入变化会产生完全不同的摘要。",
            "哈希是单向的：不能通过反转摘要来恢复文本。它们用于完整性检查、内容寻址、数字签名和重复数据删除，而不是用于隐藏可读数据。",
          ],
        },
        {
          heading: "安全和密码",
          paragraphs: [
            "哈希不是加密。 SHA-256、SHA-384 和 SHA-512 等通用哈希在设计上速度快且无盐；这些属性使它们不适合存储密码。",
            "密码存储需要带有盐和可调工作因子的专用密码哈希算法，例如 Argon2id、scrypt 或 bcrypt。请勿使用此工具来存储或验证用户密码。",
          ],
        },
        {
          heading: "假设和边缘情况",
          items: [
            "输入在散列之前编码为 UTF-8，因此重音、CJK 文本和表情符号会生成预期的摘要。",
            "行结尾、尾随空格和字母大小写都很重要：`abc`、`ABC` 和 `abc ` 生成不同的哈希值。",
            "接口拒绝空输入；底层 SHA-2 函数确实为空字符串定义了摘要，但此页面需要文本。",
            "十六进制输出始终为小写。检查完整性时，比较完整的摘要，而不是缩短的前缀。",
            "要对哈希进行编码以进行传输，请使用 [Base64 编码器](/base64-encoder)；要创建标识符而不是摘要，请使用 [UUID 生成器](/uuid-generator)；如果需要像密码这样的机密，请使用[密码生成器](/password-generator)，而不是快速哈希。",
          ],
        },
      ],
    },
    randomNumberGenerator: {
      title: "随机数生成器 — AppKitX",
      metaDescription:
        "免费随机数生成器：选择任何包含范围内的整数，一次创建最多 100 个，允许重复或绘制唯一值，并对结果进行排序。在您的浏览器中运行。",
      name: "随机数生成器",
      description:
        "生成包含范围内的随机整数，每批最多 100 个值，具有唯一模式、排序和一键复制。",
      cardDescription: "选择任意范围内的随机整数，并具有唯一和排序选项。",
      keywords: [
        "随机数",
        "随机数生成器",
        "随机整数",
        "数字生成器",
        "rng",
        "随机选择",
        "彩票号码",
        "骰子滚轮",
        "随机样本",
        "选择一个号码",
      ],
      rangeHeading: "范围",
      minimumLabel: "最小值",
      maximumLabel: "最大值",
      quantityLabel: "号码数量",
      quantityHint: "从 1 到 100 中选择。",
      optionsHeading: "选项",
      uniqueLabel: "唯一号码",
      uniqueHint: "无重复。下次生成时应用。",
      sortLabel: "升序排序",
      sortHint: "对屏幕上和新批次中的数字重新排序。",
      generate: "生成号码",
      clear: "重置",
      resultsHeading: "生成的号码",
      countOne: "{count} 生成的号码",
      countMany: "{count} 生成的号码",
      copyNumber: "复制号码 {index}",
      copyAll: "复制所有",
      copied: "已复制到剪贴板。",
      copyFailed: "复制失败 — 选择号码并手动复制。",
      emptyTitle: "还没有数字",
      emptyBody: "设置范围和数量，然后生成。一切都保留在这个浏览器中。",
      privacyTitle: "本地生成",
      privacyBody:
        "数字来自浏览器的随机数生成器。没有任何内容发送到服务器或存储。",
      errors: {
        minRequired: "输入最小值。",
        maxRequired: "输入最大值。",
        quantityRequired: "输入数量。",
        integerInvalid: "输入一个整数。",
        integerUnsafe: "输入安全整数范围内的整数。",
        quantityRange: "输入 1 到 100 之间的整数。",
        rangeOrder: "最大值必须大于或等于最小值。",
        uniqueCapacity:
          "唯一模式至少需要 {count} 个可能值。该范围有{available}。",
        unsupportedTitle: "随机生成不可用",
        unsupportedBody:
          "该浏览器不提供安全的随机数源，因此无法生成数字。尝试使用当前版本的 Chrome、Firefox、Safari 或 Edge。",
        randomSource: "无法生成数字 — 您的浏览器的随机源不可用。",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "设置所需的最小和最大整数，选择要生成的值的数量，然后选择生成数字。两个端点都包含在内，因此从 1 到 6 的范围可以返回 1 或 6。",
            "默认情况下允许重复。当您需要不重复的样本时，请打开唯一编号；该工具会拒绝大于范围的数量，而不是返回重复值。",
          ],
        },
        {
          heading: "随机性和偏差",
          paragraphs: [
            "数字来自浏览器的安全随机源 `crypto.getRandomValues()`，而不是来自 `Math.random()`。每次抽取都使用拒绝采样：超出范围的最大精确倍数的字节模式将被丢弃，因此不会有任何值受到青睐。范围数学使用整数，而不是浮点数。",
            "独特模式通过仅打乱其需要的位置来进行无需替换的绘制，因此即使范围包含数万亿个值，它也能保持高效。",
          ],
        },
        {
          heading: "如何使用结果",
          paragraphs: [
            "升序排序仅更改显示顺序，因此同一批次可以从最低到最高读取，而无需重新生成。从其行中复制单个值或使用“全部复制”复制整个批次。",
            "生成的值和范围保留在页面上。不会上传、存储任何内容或将任何内容添加到分析中。要创建标识符，请使用 [UUID 生成器](/uuid-generator);要检查下载的文件，请使用[哈希生成器](/hash-generator);要创建强机密，请使用[密码生成器](/password-generator)。",
          ],
        },
        {
          heading: "假设和边缘情况",
          items: [
            "最小值和最大值必须是 JavaScript 安全整数范围内的整数：-9,007,199,254,740,991 到 9,007,199,254,740,991。",
            "零和负值有效；范围可能会过零。",
            "每批最多 100 个号码。再次生成另一批。",
            "如果浏览器无法提供随机源，则生成将被禁用，而不是回退到较弱的方法。",
          ],
        },
      ],
    },
    passwordGenerator: {
      title: "密码生成器 — AppKitX",
      metaDescription:
        "免费密码生成器：使用浏览器的 Web Crypto 随机生成密码，可选择长度和字符集、排除易混淆字符，并复制密码及查看熵值和强度估算。",
      name: "密码生成器",
      description:
        "使用浏览器的加密随机源生成随机密码，可设置长度和字符集，并查看熵值估算——所有操作都在本页完成，不会发送任何内容。",
      cardDescription: "生成随机密码，可选字符集并查看熵值估算。",
      keywords: [
        "密码",
        "密码生成器",
        "强密码",
        "随机密码",
        "安全密码",
        "口令",
        "字符集",
        "熵",
      ],
      lengthLabel: "密码长度",
      lengthHint: "选择 8 到 64 个字符，默认为 16。",
      charsetsLegend: "字符集",
      lowercaseLabel: "小写字母",
      lowercaseHint: "a–z",
      uppercaseLabel: "大写字母",
      uppercaseHint: "A–Z",
      numbersLabel: "数字",
      numbersHint: "0–9",
      symbolsLabel: "符号",
      symbolsHint: "常用 ASCII 标点符号。",
      excludeAmbiguousLabel: "排除易混淆字符",
      excludeAmbiguousHint: "去掉 0、O、1、l 和 I，便于口头读出密码。",
      generate: "生成密码",
      copy: "复制密码",
      copied: "已复制到剪贴板。",
      copyFailed: "复制失败——请选中密码并手动复制。",
      resultsHeading: "生成的密码",
      strengthLabel: "强度",
      strengthLabels: {
        weak: "弱",
        fair: "一般",
        strong: "强",
        veryStrong: "很强",
      },
      entropyValue: "预计熵值 {bits} 比特",
      entropyCaption: "根据密码长度和所选字符池大小估算，仅供参考，并非保证。",
      privacyTitle: "本地生成",
      privacyBody:
        "密码来自浏览器的 Web Crypto 随机数生成器。不会发送到服务器、保存或记录日志；关闭或刷新页面前请先复制密码。",
      errors: {
        length: "请输入 8 到 64 之间的整数。",
        charsets: "请至少选择一种字符集。",
        unsupportedTitle: "Web Crypto 不可用",
        unsupportedBody:
          "此浏览器未提供加密随机数生成器，因此无法创建安全密码。请尝试最新版本的 Chrome、Firefox、Safari 或 Edge。",
      },
      sections: [
        {
          heading: "使用方法",
          paragraphs: [
            "选择 8 到 64 的长度，勾选至少一种字符集，然后点击“生成密码”。每个已选字符集至少会抽取一个字符，其余字符从合并后的字符池中抽取，最后打乱顺序后再显示。",
          ],
        },
        {
          heading: "熵值与强度",
          paragraphs: [
            "预计熵值等于密码长度乘以字符池大小的以 2 为底的对数。增加长度通常比加入生僻字符更能提升强度，因为每增加一个字符，可能的组合数就会成倍增加。",
            "这些标签只是粗略参考，并非保证。实际安全还取决于为每个账户使用独立密码、用密码管理器保存密码，以及在支持时开启多因素认证。由互不相关词语组成的长口令也可以很强。",
          ],
        },
        {
          heading: "安全使用密码",
          paragraphs: [
            "不要在多个服务中重复使用密码，也不要通过电子邮件或聊天发送生成的密码。请直接将密码粘贴到服务的密码框或密码管理器中。账户密码应使用带盐的慢速密码哈希算法保存，例如 Argon2、scrypt 或 bcrypt；[哈希生成器](/hash-generator)生成的快速摘要适用于校验和，不适合存储密码。如果需要的是随机标识符而不是机密，请使用 [UUID 生成器](/uuid-generator)，或用[随机数生成器](/random-number-generator)抽取无偏随机数。",
          ],
        },
        {
          heading: "隐私与前提",
          paragraphs: [
            "生成器完全在本页运行。密码不会被上传、写入本地存储或 Cookie，也不会包含在分析事件中。刷新或关闭页面会清除显示的值。",
          ],
          items: [
            "长度必须是 8 到 64 的整数，默认值为 16。",
            "必须至少保留一种字符集，并且每个已选字符集至少包含一个字符。",
            "符号来自固定的 ASCII 标点集合，密码中不包含空格。",
            "如果 Web Crypto 不可用，生成会停止，而不会退回到较弱的随机源。",
          ],
        },
      ],
    },
    wordCounter: {
      title: "字数计数器 — AppKitX",
      metaDescription:
        "免费字数统计器：在您键入时计算字数、字符、句子、段落和行数，并估计阅读和口语时间。没有上传任何内容。",
      name: "字数计数器",
      description:
        "在您键入时计算单词、字符、句子、段落和行数，并估计阅读和口语时间 - 完全在浏览器中进行。",
      cardDescription: "计算输入时的单词、字符、句子和阅读时间。",
      keywords: [
        "字计数器",
        "字数",
        "字符计数器",
        "字符数",
        "字数",
        "字符数",
        "句子计数器",
        "段落计数器",
        "读取时间",
        "发言时间",
        "文本统计",
      ],
      inputLabel: "您的文本",
      inputHint: "粘贴或输入文本；统计数据会随时更新。",
      inputPlaceholder: "在此处粘贴或输入文本...",
      copyText: "复制文本",
      copySuccess: "复制到剪贴板的文本。",
      copyFailure: "无法复制文本。选择它并手动复制。",
      statsHeading: "统计",
      statsHint:
        "字数统计 Unicode 字母、标记和数字；字符计数用户感知的字符，而不是字节。",
      emptyHint: "开始输入或粘贴文本以查看实时计数。",
      stats: {
        characters: "字符",
        charactersNoSpaces: "字符（无空格）",
        words: "单词",
        sentences: "句子",
        paragraphs: "段落",
        lines: "行",
        readingTime: "阅读时间",
        speakingTime: "说话时间",
      },
      duration: {
        seconds: "{seconds} s",
        minutes: "{minutes} 分钟",
        minutesSeconds: "{minutes} 分钟 {seconds} s",
      },
      privacyTitle: "在您的浏览器中计数",
      privacyBody: "您的文本在本地进行分析，不会上传、存储或发送到第三方服务。",
      sections: [
        {
          heading: "计数的工作原理",
          paragraphs: [
            "单词按 Unicode 字母、标记、数字和数字的组合来计数。内部撇号和小数点分隔符保留在单词内；连字符分割单词；仅标点符号和仅表情符号的内容计为零。大写永远不会改变计数；要更改它，请使用[大小写转换器](/case-converter)。",
            "字符是用户感知的字符，因此表情符号或重音字母即使使用多个代码单元也算一次。无空格计数不包括空格、制表符和换行符。没有 `Intl.Segmenter` 的浏览器使用内置回退来组合标记、变体选择器、表情符号修饰符、零宽度连接序列、区域指示符标志、标签序列和 CRLF 对；罕见的序列（例如 Hangul jamo 组成）可能仍与完整的 Unicode 分段不同。",
          ],
        },
        {
          heading: "句子、段落和行",
          paragraphs: [
            "当后面跟有空格或段落结尾时，句子以 `.`、`!`、`?`、`…`、`।`、`॥` 或 `۔` 结束。即使后面没有空格，CJK 句号和感叹号/问号（`。`、`！`、`？`）也会结束句子。连续的结尾计数一次，URL 内的小数点或标点符号不会分割句子。诸如 `Dr.` 之类的缩写被视为句子结尾，因为它们无法可靠地检测到。",
            "段落之间用空行分隔；单行符保留在段落内。行仅计算非空行。",
          ],
        },
        {
          heading: "阅读和口语时间",
          paragraphs: [
            "阅读时间假设为每分钟 200 个单词，口语时间假设为每分钟 130 个单词。两者均四舍五入到最接近的秒，非空文本的最小值为一秒。它们是规划的估计，而不是对特定读者或演讲者的测量。",
          ],
        },
        {
          heading: "多语言注释",
          paragraphs: [
            "西班牙语重音和倒置标点符号不需要特殊处理。以空格分隔的印地语单词单独计数，`।` 结束一个句子。不使用空格分隔单词的脚本（例如中文和日文）将计为空格和标点符号之间的连字符；这些脚本中的确切单词边界是一种语言判断，因此计数是一致的近似值，而不是字典分段。",
            "表情符号是字符而不是单词。该工具绝不会仅仅因为符号或标点符号可见而将其视为单词。",
          ],
        },
        {
          heading: "隐私",
          paragraphs: [
            "计数完全发生在该页面中。您粘贴的任何内容都不会上传、保存在浏览器存储中或包含在分析事件中。",
          ],
        },
      ],
    },
    characterCounter: {
      title: "字符计数器 — AppKitX",
      metaDescription:
        "免费字符计数器：在您键入时计算带空格和不带空格的字符、单词、句子、段落、行和阅读时间。 Unicode 感知并且完全在您的浏览器中。",
      name: "字符计数器",
      description:
        "实时计数 Unicode 代码点、单词、句子、段落、行和阅读时间 — 没有文本离开页面。",
      cardDescription: "实时统计字符、单词、句子、段落和阅读时间。",
      keywords: [
        "字符计数器",
        "字符数",
        "字符数",
        "字母计数器",
        "不带空格的字符计数",
        "单词和字符计数器",
        "文本计数器",
        "unicode 字符计数器",
        "带空格的字符计数器",
        "字母计数",
      ],
      inputLabel: "您的文本",
      inputPlaceholder: "在此处键入或粘贴您的文本...",
      inputHint: "无长度限制。当您键入时计数更新。",
      copyText: "复制文本",
      clearText: "清除文本",
      copySuccess: "文本已复制到剪贴板。",
      copyFailure: "复制失败 — 选择文本并手动复制。",
      statsHeading: "实时计数",
      statsHint: "每个计数都会在您键入时更新。",
      readingNote:
        "阅读时间假设每分钟 200 字并向上取整；任何非空白文本至少显示一分钟。",
      countOne: "{count} 字符",
      countMany: "{count} 字符",
      emptyTitle: "尚无数据",
      emptyBody: "开始在上面输入或粘贴文本。当您进行操作时，计数会显示在此处。",
      liveSummary: "字符：{characters}。词：{words}。",
      stats: {
        characters: "字符",
        charactersNoSpaces: "不带空格的字符",
        words: "单词",
        sentences: "句子",
        paragraphs: "段落",
        lines: "行",
        readingTime: "阅读时间",
      },
      readingValue: "{minutes} 分钟",
      privacyTitle: "本地计数",
      privacyBody:
        "Your text never leaves this browser.不会上传、保存任何内容或发送任何内容进行分析。",
      sections: [
        {
          heading: "计数内容",
          paragraphs: [
            "面板会在您键入时更新七个计数：字符总数、不带空格的字符、单词、句子、段落、行和预计阅读时间。",
          ],
        },
        {
          heading: "字符和 Unicode",
          paragraphs: [
            "字符是 Unicode 代码点，不是 UTF-16 代码单元，也不是用户感知的字素簇。一个标志是两个代码点，用零宽度连接符连接的家庭表情符号是五个代码点。 A precomposed `é` is one code point; `e` followed by a combining accent is two.这就是为什么计数可能与文字处理器所谓的“字符”不同的原因。",
            "不带空格的计数会删除每个 Unicode 空白代码点：空格、制表符、换行符和不间断空格。原始文本从未被标准化或重写。",
          ],
        },
        {
          heading: "单词和句子",
          paragraphs: [
            "单词和句子边界来自浏览器的 `Intl.Segmenter`，它支持 Unicode，并处理带重音的西班牙语、混合语言文本和不带空格的脚本。数字也算单词； punctuation and emoji do not.诸如 `Dr.` 之类的缩写可能会被视为句子结尾，因为 ICU 分段无法可靠地检测每个缩写。",
            "如果浏览器没有 `Intl.Segmenter`，则使用内置的 Unicode 正则表达式后备； rare scripts may segment slightly differently.",
          ],
        },
        {
          heading: "段落、行和阅读时间",
          paragraphs: [
            "段落是由一个或多个空行分隔的非空块；单个换行符保留在段落内。行由 LF、CRLF 或 CR 分隔，并且每个显式换行符都计数 — `a` 后跟换行符是两行，而空编辑器为零。",
            "阅读时间假定为每分钟 200 个单词，四舍五入为一整分钟，并且对于除空白之外的任何文本至少显示一分钟。这是规划的估计，而不是测量。",
            "要更改大小写而不更改文本，请使用 [大小写转换器](/case-converter);对于字数和字素字符的说话时间，请使用[字数计数器](/word-counter)。",
          ],
        },
        {
          heading: "隐私",
          paragraphs: [
            "计数完全发生在该页面中。您粘贴的任何内容都不会上传、保存在浏览器存储中或包含在分析事件中。",
          ],
        },
      ],
    },
    caseConverter: {
      title: "大小写转换器 — AppKitX",
      metaDescription:
        "免费大小写转换器：在浏览器中在大写、小写、标题大小写、句子大小写、camelCase、PascalCase、snake_case、kebab-case 等之间切换文本。",
      name: "大小写转换器",
      description:
        "在浏览器中立即将文本转换为大写、小写、标题大小写、句子大小写、camelCase、PascalCase、snake_case、kebab-case 等。",
      cardDescription: "将文本转换为大写、小写、标题大小写、驼峰式大小写等。",
      keywords: [
        "大小写转换器",
        "大写",
        "小写",
        "标题大小写",
        "句子大小写",
        "大写大小写",
        "驼峰大小写",
        "帕斯卡大小写",
        "蛇大小写",
        "kebab 大小写",
        "常量大小写",
        "交替大小写",
        "更改大小写",
        "文本大小写",
      ],
      inputLabel: "您的文本",
      inputHint: "粘贴或输入文本；结果会随着您的操作而更新。",
      inputPlaceholder: "粘贴或键入您要转换的文本...",
      modeLabel: "换算",
      modeHint: "切换模式不会改变您的输入。",
      modes: {
        uppercase: "大写",
        lowercase: "小写",
        title: "标题大小写",
        sentence: "句子大小写",
        capitalized: "大写大小写",
        camel: "驼峰大小写",
        pascal: "帕斯卡大小写",
        snake: "蛇形大小写",
        kebab: "短横线大小写",
        constant: "CONSTANT_CASE",
        alternating: "大小写交替",
      },
      outputLabel: "转换后的文本",
      outputHint: "只读输出。复制它或切换模式而不改变您的输入。",
      outputPlaceholder: "Converted text appears here.",
      copyOutput: "复制输出",
      copySuccess: "Output copied to the clipboard.",
      copyFailure: "无法复制输出。选择它并手动复制。",
      privacyTitle: "在您的浏览器中转换",
      privacyBody: "您的文本在本地转换，不会上传、存储或发送到第三方服务。",
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "粘贴或输入到输入窗格中并选择一个转换。输出会立即更新并保持只读状态，因此切换模式始终从原始文本开始。 Use Copy output to reuse the result.要测量结果的长度或阅读时间，请使用[字计数器](/word-counter)。",
          ],
        },
        {
          heading: "文本大小写",
          paragraphs: [
            "句子大小写将文本小写，并将每行和每个句子的第一个字母大写。大写字母将每个单词大写，包括“of”和“the”等短单词。 Title Case 保留英语和西班牙语文章、连词和介词小写的简短列表，除非它们是一行的第一个或最后一个单词，或者跟随冒号或句子结尾。",
            "大小写交替依次更改每个字母的大小写；空格和标点符号不算作字母。",
          ],
        },
        {
          heading: "编程案例",
          paragraphs: [
            "camelCase、PascalCase、snake_case、kebab-case 和 CONSTANT_CASE 将文本拆分为单词，然后使用所选约定将它们连接起来。标点符号和换行符被删除，撇号被删除，并且驼峰/帕斯卡边界（例如 `helloWorld` 或 `HTTPServer` 在转换之前被分割。",
          ],
        },
        {
          heading: "Unicode 和限制",
          paragraphs: [
            "大小写使用浏览器的默认 Unicode 映射。重音西班牙语字母、西里尔字母和希腊字母大小写变化；不区分大小写的脚本（例如梵文、中文和阿拉伯文）不受文本大小写模式的影响。编程模式在连接单词时仍然会删除空格。",
            "不会推断专有名词和首字母缩略词：标题和大写模式将每个单词的其余部分小写，因此 `AppKitX` 变为 `Appkitx`。土耳其语点式和无点式 `i` 遵循默认的 Unicode 映射，而不是土耳其语区域设置规则。",
            "句子大小写将 `Dr.` 等缩写视为句子结尾，因为无法可靠地检测缩写。",
          ],
        },
        {
          heading: "隐私",
          paragraphs: [
            "转换完全发生在该页面中。您粘贴的任何内容都不会上传、保存在浏览器存储中或包含在分析事件中。",
          ],
        },
      ],
    },
    dateCalculator: {
      title: "日期计算器 — AppKitX",
      metaDescription:
        "免费日期计算器：计算两个日期之间的天数，或添加和减去天、周、月和年 - 带有月末固定和结果工作日。",
      name: "日期计算器",
      description: "计算两个日期之间的天数，或加减天、周、月和年。",
      cardDescription: "日期之间的天数，以及添加或减去时间。",
      keywords: [
        "日期",
        "日期差",
        "之间的天数",
        "加",
        "减",
        "周",
        "月",
        "年",
        "持续时间",
      ],
      modeLegend: "模式",
      modes: {
        difference: {
          optionLabel: "差",
        },
        shift: {
          optionLabel: "加或减",
        },
      },
      startLabel: "开始日期",
      endLabel: "结束日期",
      dateLabel: "日期",
      amountLabel: "金额",
      amountHint: "整数；负数相减。",
      unitLabel: "单位",
      units: {
        days: "天",
        weeks: "周",
        months: "月",
        years: "年",
      },
      daysLabel: "天",
      breakdownLabel: "年、月、日",
      resultDateLabel: "结果日期",
      weekdayLabel: "工作日",
      errors: {
        emptyStart: "输入开始日期。",
        emptyEnd: "输入结束日期。",
        emptyDate: "输入日期。",
        invalidStart: "输入有效的开始日期。",
        invalidEnd: "输入有效的结束日期。",
        invalidDate: "输入有效日期。",
        amountRange: "输入一个整数。",
        resultRange: "结果日期超出支持的范围。调整日期或金额。",
      },
      differenceCaption: "从 {from} 到 {to}。",
      shiftAddCaption: "将 {amount} 添加到 {date} 的结果。",
      shiftSubtractCaption: "从 {date} 减去 {amount} 的结果。",
      differenceCopy:
        "{days} 在 {from} 和 {to} 之间。\n年、月、日：{breakdown}",
      shiftCopy: "{date} ({weekday})",
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "选择差异来计算两个日期之间的天数，或者添加或减去以按天、周、月或年移动日期。输入日期，选择计算，结果显示在下面 - 一切都在您的浏览器中运行。",
          ],
        },
        {
          heading: "计算日期之间的天数",
          paragraphs: [
            "差异是排除天数：1 月 1 日到 1 月 2 日为一天，相同日期为零。颠倒日期给出相同的答案——计数总是绝对的。",
            "在天数下方，结果还将跨度分解为整个日历年、月和日，使用相同的月份算术作为加或减模式。",
          ],
        },
        {
          heading: "添加和减去时间",
          paragraphs: [
            "天和周添加精确的天数，因此它们不受月份长度的影响。月份和年份移动整个日历月并固定到目标月份的最后一个有效日：`January 31 + 1 month` 为 `February 28`，或在闰年为 `February 29`。",
            "输入要减去的负数：`March 31 − 1 month` 是 `February 28`，或闰年的 `February 29`，向后应用相同的钳制。",
          ],
        },
        {
          heading: "假设和边缘情况",
          items: [
            "日期被视为普通日历日期 - `2026-03-01` - 没有时间和时区，因此夏令时更改永远不会改变结果。",
            "金额为整数；负数相减。小数金额将通过内嵌消息被拒绝。",
            "结果包括加法或减法模式下结果日期的工作日。",
            "月末固定适用于移动月份或年份的位置：`August 31 + 1 month` 为 `September 30`，`February 29, 2024 + 1 year` 为 `February 28, 2025`。",
            "支持的日期从 `0001-01-01` 到 `275759-12-31`；超出该范围的结果将被拒绝，并显示内联消息而不是无效日期。",
            "未上传任何内容：计算完全在您的浏览器中运行。",
          ],
        },
      ],
    },
    timeZoneConverter: {
      title: "时区转换器 — AppKitX",
      metaDescription:
        "免费时区转换器：在主要 IANA 时区之间转换日期和时间，包括 UTC 偏移、日期更改和夏令时警告。",
      name: "时区转换器",
      description:
        "在时区之间转换日期和时间，具有准确的 UTC 偏移量、日期更改和夏令时警告。",
      cardDescription: "在具有 UTC 偏移和 DST 警告的时区之间转换日期和时间。",
      keywords: [
        "时区转换器",
        "时区转换器",
        "城市之间的时差",
        "转换时区",
        "世界时钟转换器",
        "时区计算器",
        "夏令时转换器",
        "UTC 时间转换器",
        "跨时区的会议时间",
        "纽约到伦敦时间",
        "EST 到 ist",
      ],
      dateLabel: "日期",
      dateHint: "源时区的日期。在此设备上默认为今天。",
      timeLabel: "时间",
      timeHint: "源时区的本地时间。默认为本设备上的当前时间。",
      sourceZoneLabel: "来自时区",
      sourceZoneHint: "输入日期和时间的时区。",
      targetZoneLabel: "至时区",
      targetZoneHint: "要转换到的时区。",
      useCurrentTime: "使用当前时间",
      convertedTimeLabel: "转换时间",
      convertedDateLabel: "转换日期",
      weekdayLabel: "工作日",
      sourceOffsetLabel: "源 UTC 偏移量",
      targetOffsetLabel: "目标 UTC 偏移量",
      differenceLabel: "时差",
      dayChangeLabel: "日变化",
      sourceSummaryLabel: "源",
      targetSummaryLabel: "目标",
      summaryLine: "{time}, {date} — {label} ({zone})",
      deviceZoneSuffix: "设备",
      zoneLabels: {
        UTC: "UTC",
        "America/New_York": "纽约",
        "America/Los_Angeles": "洛杉矶",
        "America/Chicago": "芝加哥",
        "America/Toronto": "多伦多",
        "Europe/London": "伦敦",
        "Europe/Madrid": "马德里",
        "Europe/Paris": "巴黎",
        "Europe/Berlin": "柏林",
        "Asia/Kolkata": "加尔各答",
        "Asia/Kathmandu": "加德满都",
        "Asia/Dubai": "迪拜",
        "Asia/Singapore": "新加坡",
        "Asia/Tokyo": "东京",
        "Asia/Shanghai": "上海",
        "Australia/Sydney": "悉尼",
        "Pacific/Auckland": "奥克兰",
        "Pacific/Chatham": "查塔姆",
        "Africa/Johannesburg": "约翰内斯堡",
        "America/Sao_Paulo": "圣保罗",
      },
      sameDay: "当天",
      nextDay: "下一天",
      previousDay: "前一天",
      daysAhead: "{count}天后",
      daysBehind: "{count} 天前",
      sameTime: "同一时间",
      differenceAhead: "{duration} 领先",
      differenceBehind: "{duration} 落后",
      durationHours: "{hours} 小时",
      durationMinutes: "{minutes} 分钟",
      durationHoursMinutes: "{hours} 小时 {minutes} 分钟",
      dstGap:
        "{zone} 中不存在本地时间，因为为了夏令时，时钟向前移动了 {duration}。选择有效的当地时间。",
      dstAmbiguous:
        "本地时间在 {zone} 中出现两次，因为夏令时时钟会向后移动。选择第一个出现的位置 ({offset})。",
      dataNote:
        "偏移量和夏令时规则来自浏览器的时区数据。支持的日期从 1900 到 2100。",
      comparisonHeading: "主要时区",
      comparisonHint:
        "固定参考区域中的同一时刻。时间为当地时间，可能是不同的日期。",
      comparisonEmpty: "输入有效的日期和时间以查看比较。",
      comparisonScrollLabel: "可滚动时区比较表",
      comparisonCaption: "时区比较",
      comparisonHeaders: {
        zone: "时区",
        date: "日期",
        time: "时间",
        offset: "UTC 偏移量",
        day: "日",
      },
      copySummary: "复制摘要",
      copyText:
        "时区转换\n{sourceTime}, {sourceDate} — {sourceLabel} ({sourceZone})\n→ {targetTime}, {targetDate} — {targetLabel} ({targetZone})\n源偏移量： {sourceOffset}\n目标偏移量： {targetOffset}\n时差： {difference}",
      copyAmbiguousLine:
        "夏令时：该当地时间出现两次；选择第一个出现的位置 ({offset})。",
      caption: "由 {sourceLabel} 中 {sourceDate} 上的 {sourceTime} 转换而来。",
      errors: {
        date: "输入有效日期。",
        dateRange: "输入 1900 到 2100 之间的日期。",
        time: "输入有效时间。",
        sourceZone: "选择支持的源时区。",
        targetZone: "选择支持的目标时区。",
        unexpected: "转换无法完成。检查日期、时间和时区。",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "选择日期、时间和源时区，然后选择目标时区。转换器将输入的日期和时间视为源区域中的挂钟时间，并查找匹配的 UTC 时刻。然后，它会显示目标区域中的那个时刻，以及两个 UTC 偏移量。",
            "更改任何输入都会清除之前的结果，因此屏幕上的数字始终与当前输入匹配。一切都在您的浏览器中运行。",
          ],
        },
        {
          heading: "夏令时：间隙和重叠",
          paragraphs: [
            "当时钟向前移动时，某些当地时间永远不会出现。例如，纽约不存在 2026 年 3 月 8 日 02:30。转换器会拒绝该间隙内的时间，并要求您选择有效的本地时间；它永远不会默默地改变结果。",
            "当时钟向后移动时，某些当地时间会出现两次。例如，2026 年 11 月 1 日的 01:30 在纽约出现了两次。转换器选择第一个出现的位置，显示使用的 UTC 偏移量，并告诉您本地时间不明确。",
          ],
        },
        {
          heading: "偏移量和比较表",
          paragraphs: [
            "偏移量是针对转换后的时刻而不是今天计算的，因此夏季和冬季日期可以显示不同的偏移量。支持半小时和刻钟偏移，例如 UTC+05:30、UTC+05:45 和 UTC+12:45。",
            "比较表显示固定参考区域中的同一时刻。行可以位于相对于源日期的前一天或后一天。",
          ],
        },
        {
          heading: "假设和限制",
          items: [
            "时区规则和偏移量来自浏览器的 IANA 时区数据。该转换器不提供自己的时区数据库。",
            "支持的日期从 1900 年到 2100 年。无法保证浏览器可用数据之前的历史准确性。",
            "该工具一次转换一个瞬间。它不会计划会议、突出显示工作时间、创建日历事件或转换重复的时间表。",
            "精选列表涵盖主要区域以及您的设备区域。 IANA 标识符在内部使用； EST 或 IST 等缩写不会被视为唯一的区域名称。",
          ],
        },
        {
          heading: "隐私",
          paragraphs: [
            "一切都在您的浏览器中计算。您的日期、时间和选定的时区永远不会上传、存储在浏览器存储中或发送到第三方服务。",
          ],
        },
      ],
    },
    ageCalculator: {
      title: "年龄计算器 — AppKitX",
      metaDescription:
        "免费年龄计算器：计算出从出生日期算起的年、月、日年龄，加上总生存天数 — 以您当地的日历日期计算。",
      name: "年龄计算器",
      description:
        "计算出从出生日期算起的年龄（以年、月、日为单位），加上总生存天数。",
      cardDescription: "从出生日期算起的年龄（以年、月和日为单位）。",
      keywords: ["年龄", "生日", "出生日期", "多大", "年", "月", "天"],
      birthLabel: "出生日期",
      birthHint:
        "年龄是从今天开始计算的。 2 月 29 日的生日在非闰年中计算为 2 月 28 日。",
      ageLabel: "年龄",
      totalDaysLabel: "总生存天数",
      caption: "截至 {date}。",
      copyText: "年龄：{age}\n总生存天数：{days}",
      errors: {
        empty: "输入出生日期。",
        invalid: "输入有效的出生日期。",
        future: "出生日期不能是将来的日期。",
      },
      sections: [
        {
          heading: "工作原理",
          paragraphs: [
            "输入出生日期并选择计算。结果显示截至今天的年龄（以年、月和日为单位），加上生存的总天数 - 一切都在您的浏览器中运行。",
          ],
        },
        {
          heading: "年龄是如何计算的",
          paragraphs: [
            "年龄以整个日历年、月和日来衡量：它在生日本身递增，因此出生日算作零。总天数是从出生日期到今天的精确天数。",
            "今天是指您设备的本地日历日期，而不是服务器时钟 - 结果下方的标题显示使用的确切日期。",
          ],
        },
        {
          heading: "工作示例",
          paragraphs: [
            "对于出生日期 1990 年 5 月 15 日和参考日期 2026 年 12 月 2 日，结果为 36 年 6 个月 17 天 — 总共 13,350 天。",
            "算术是：1990年5月15日到2026年5月15日整整36年； 2026年5月15日至2026年11月15日整整6个月； 2026年11月15日至2026年12月2日共17天。",
            "计算器始终使用今天的本地日历日期。本例中参考日期是固定的，因此可以检查结果；在另一天运行相同的出生日期会产生不同的结果。",
          ],
        },
        {
          heading: "闰日生日",
          paragraphs: [
            "对于 2 月 29 日出生的人，生日按非闰年的 2 月 28 日计算。这是该工具使用的惯例——它不是官方年龄的普遍法律规则。",
          ],
        },
        {
          heading: "假设和边缘情况",
          items: [
            "出生日期不能是将来的日期；它会被一条内联消息拒绝。",
            "支持的日期从 `0001-01-01` 到 `275759-12-31`；超出该范围的日期将被拒绝并显示一条内联消息。",
            "仅计算整天 - 不涉及小时、分钟或时区，因此结果绝不取决于您所在的位置。",
            "计算完全在您的浏览器中完成；您输入的日期永远不会上传。",
          ],
        },
      ],
      faq: {
        heading: "常见问题",
        intro: "这些答案描述了此计算器的工作原理。",
        items: [
          {
            question: "年龄是如何计算的？",
            answer:
              "计算器首先计算整个日历年，然后计算整个月份，然后是剩余的天数。它不会将总天数除以 365。结果在生日当天增加，因此出生日期算作零。单独的总天数数字是两个日期之间的精确天数。",
          },
          {
            question: "计算器如何处理 2 月 29 日生日？",
            answer:
              "非闰年，生日以2月28日计算；闰年则以2月29日计算。例如，2000年2月29日出生的人到2026年2月28日的年龄为26岁0个月零0天。这是计算器的惯例，而不是官方年龄的普遍法律规则。",
          },
          {
            question: "我可以在特定日期而不是今天计算我的年龄吗？",
            answer:
              "这个计算器不行。它始终使用您正在使用的设备的本地日历日期，结果下方的标题显示使用的确切日期。要将出生日期与特定参考日期进行比较，请在差异模式下使用[日期计算器](/date-calculator)；它返回相同的年、月和日细分。",
          },
        ],
      },
    },
    colorContrastChecker: {
      title: "颜色对比度检查器 — AppKitX",
      metaDescription:
        "免费的 WCAG 2.2 颜色对比度检查器：测试前景色与背景色在正文、大号文字和界面组件中的对比度。直接在浏览器中运行。",
      name: "颜色对比度检查器",
      description:
        "检查一组前景色和背景色是否达到 WCAG 2.2 AA 和 AAA 对比度标准，适用于正文、大号文字和界面组件。",
      cardDescription: "检查文字、大号文字和界面颜色的 WCAG 2.2 对比度。",
      keywords: [
        "颜色对比度检查器",
        "对比度计算",
        "wcag 对比度",
        "wcag 2.2",
        "无障碍检查",
        "网页无障碍",
        "aa 对比度",
        "aaa 对比度",
        "前景背景对比度",
        "界面颜色对比度",
      ],
      foregroundLabel: "前景色",
      foregroundHint: "要检查的文字、图标或图形颜色。",
      foregroundPickerLabel: "选择前景色",
      backgroundLabel: "背景色",
      backgroundHint: "前景色后面的纯色。",
      backgroundPickerLabel: "选择背景色",
      swapLabel: "交换颜色",
      previewLabel: "预览",
      previewNormal: "正文示例",
      previewLarge: "大号文字示例",
      previewUi: "界面组件示例",
      ratioCaption: "前景色与背景色",
      thresholdsHeading: "WCAG 2.2 标准",
      normalTextLabel: "正文",
      largeTextLabel: "大号文字",
      nonTextLabel: "界面组件与图形",
      aaLabel: "AA",
      aaaLabel: "AAA",
      passLabel: "通过",
      failLabel: "未通过",
      privacyTitle: "本地检查",
      privacyBody: "两种颜色都保留在此浏览器中，不会发送到服务器，也不会保存。",
      errors: {
        foregroundRequired: "请输入前景色十六进制值。",
        foregroundInvalid: "请使用 3 位或 6 位十六进制颜色，例如 #0f766e。",
        backgroundRequired: "请输入背景色十六进制值。",
        backgroundInvalid: "请使用 3 位或 6 位十六进制颜色，例如 #0f766e。",
      },
      sections: [
        {
          heading: "对比度如何计算",
          paragraphs: [
            "检查器按 WCAG 2.2 计算每个 sRGB 颜色的相对亮度，再返回比值 `(lighter + 0.05) / (darker + 0.05)`。1:1 表示亮度相同；21:1 是黑色与白色。",
            "比值是对称的，交换两种颜色会得到相同数字。预览会保留前景色在正文、大号文字和界面组件示例中的角色。",
          ],
        },
        {
          heading: "WCAG 2.2 标准",
          paragraphs: [
            "正文至少需要 4.5:1 才能达到 AA，7:1 才能达到 AAA。大号文字——18pt（约 24px）常规或 14pt（约 18.7px）粗体——至少需要 3:1 达到 AA，4.5:1 达到 AAA。",
            "根据成功准则 1.4.11，界面组件和图形对象至少需要 3:1 才能达到 AA。这些是最低标准；本工具不会审核你的 HTML、字体、图片或渐变。",
          ],
        },
        {
          heading: "限制与相关工具",
          paragraphs: [
            "本工具一次只检查一组不透明的前景色/背景色，并且只接受 3 位或 6 位十六进制值；不会混合透明度，也不会从图片中取色。",
            "抗锯齿、字号、字重和真实屏幕环境仍会影响可读性。使用[颜色转换器](/color-converter)切换颜色格式，使用[色盲模拟器](/color-blindness-simulator)比较颜色在色觉差异下的外观。",
          ],
        },
      ],
    },
    colorConverter: {
      title: "颜色转换器 — AppKitX",
      metaDescription:
        "免费颜色转换器：实时预览并转换 HEX、RGB 和 HSL 颜色值。支持 rgb()、rgba()、hsl()、hsla() 和 8 位十六进制颜色，在浏览器中运行。",
      name: "颜色转换器",
      description:
        "在 HEX、RGB 和 HSL 之间转换颜色，支持 Alpha 透明度、实时预览和可复制的 CSS 值。",
      cardDescription: "在 HEX、RGB 和 HSL 颜色之间转换，并提供实时预览。",
      keywords: [
        "颜色转换器",
        "hex 转 rgb",
        "rgb 转 hex",
        "hex 转 hsl",
        "hsl 转 hex",
        "rgb 转 hsl",
        "rgba 转换",
        "css 颜色转换",
        "颜色代码转换",
        "十六进制颜色",
      ],
      inputLabel: "颜色值",
      inputPlaceholder: "#0f766e 或 rgb(15, 118, 110)",
      inputHint: "粘贴十六进制、rgb()、rgba()、hsl() 或 hsla() 颜色。",
      pickerLabel: "选择颜色",
      previewLabel: "预览",
      outputsHeading: "转换结果",
      hexLabel: "HEX",
      rgbLabel: "RGB",
      hslLabel: "HSL",
      copyLabel: "复制 {format}",
      privacyTitle: "本地转换",
      privacyBody: "颜色值保留在此浏览器中，不会发送到服务器，也不会保存。",
      errors: {
        required: "请输入颜色值。",
        invalid:
          "请使用十六进制值如 #0f766e、rgb(15, 118, 110) 或 hsl(175, 77%, 26%)。",
        range: "颜色通道、饱和度、亮度或 Alpha 超出有效范围。",
      },
      sections: [
        {
          heading: "转换原理",
          paragraphs: [
            "输入十六进制、`rgb()`/`rgba()` 或 `hsl()`/`hsla()` 颜色，也可以用颜色选择器选取。RGB 通道会四舍五入到 0–255，色相在色环上循环，饱和度和亮度范围为 0–100%。",
            "HEX、RGB 和 HSL 用不同形式描述同一种 sRGB 颜色。输入时预览和三个值会同步更新。",
          ],
        },
        {
          heading: "格式与透明度",
          paragraphs: [
            "十六进制支持 `#rgb`、`#rgba`、`#rrggbb` 和 `#rrggbbaa`；开头的 `#` 可以省略。Alpha 小于 1 的颜色会显示为 8 位十六进制、`rgba(...)` 和 `hsla(...)`。",
            "HSL 数值显示时最多保留两位小数。将四舍五入后的 HSL 再转换回去可能让某个通道相差 1，因此需要精确 8 位颜色时请保留十六进制或 RGB 值。",
          ],
        },
        {
          heading: "限制与相关工具",
          paragraphs: [
            "仅支持上述十六进制、RGB 和 HSL 格式的 sRGB 颜色；不支持颜色名称、`hwb()`、`lab()` 及其他色彩空间。",
            "进行 WCAG 2.2 对比度检查请使用[颜色对比度检查器](/color-contrast-checker)。想查看颜色在色觉差异下的外观，请使用[色盲模拟器](/color-blindness-simulator)。",
          ],
        },
      ],
    },
    colorBlindnessSimulator: {
      title: "色盲模拟器 — AppKitX",
      metaDescription:
        "免费色盲模拟器：在浏览器中预览调色板在红色盲、绿色盲、蓝色盲和全色盲模拟下的效果，并显示模拟后的十六进制颜色。",
      name: "色盲模拟器",
      description:
        "预览四色调色板在红色盲、绿色盲、蓝色盲和全色盲模拟下的效果，包含模拟十六进制值和示例文字。",
      cardDescription: "预览调色板在四种色觉模拟下的效果。",
      keywords: [
        "色盲模拟器",
        "色觉缺陷模拟",
        "色盲测试",
        "红色盲",
        "绿色盲",
        "蓝色盲",
        "全色盲",
        "无障碍配色",
        "色觉模拟",
        "色弱模拟",
      ],
      paletteHeading: "你的调色板",
      paletteHint: "修改这四种颜色，查看它们在每种模拟下的效果。",
      slots: {
        primary: "主色",
        secondary: "辅助色",
        text: "文字",
        background: "背景",
      },
      pickerLabel: "选择{name}",
      originalHeading: "原始颜色",
      sampleText: "此背景上的示例文字",
      updatedStatus: "调色板已更新。",
      conditions: {
        protanopia: {
          name: "红色盲",
          description: "模拟对红色敏感的视锥细胞无法正常工作。",
        },
        deuteranopia: {
          name: "绿色盲",
          description: "模拟对绿色敏感的视锥细胞无法正常工作。",
        },
        tritanopia: {
          name: "蓝色盲",
          description: "模拟对蓝色敏感的视锥细胞无法正常工作。",
        },
        achromatopsia: {
          name: "全色盲",
          description: "以灰度视图模拟完全色盲。",
        },
      },
      privacyTitle: "本地模拟",
      privacyBody: "调色板颜色保留在此浏览器中，不会发送到服务器，也不会保存。",
      errors: {
        required: "请输入十六进制颜色。",
        invalid: "请使用 3 位或 6 位十六进制颜色，例如 #0f766e。",
      },
      sections: [
        {
          heading: "模拟显示的内容",
          paragraphs: [
            "调色板中的每种颜色都会在线性 sRGB 中应用 Machado 等人（2009）的完全严重程度色觉缺陷矩阵。全色盲使用线性亮度并返回灰度值。",
            "这四种视图是用于设计检查的近似结果：红色盲、绿色盲、蓝色盲和全色盲。真实色觉各不相同，未展示部分色弱或异常类型。",
          ],
        },
        {
          heading: "如何阅读预览",
          paragraphs: [
            "主色、辅助色、文字和背景色块会同时显示原始值和每种模拟后的结果，并列出模拟十六进制值。示例文字使用模拟后的文字色和背景色，便于比较可读性。",
            "这不是医学检测、诊断或无障碍保证。数值对比度检查请使用[颜色对比度检查器](/color-contrast-checker)，格式转换请使用[颜色转换器](/color-converter)。",
          ],
        },
      ],
    },
    imageCompressor: {
      title: "图片压缩器 — AppKitX",
      metaDescription:
        "免费图片压缩器：在浏览器中压缩 JPEG、PNG 和 WebP 文件大小。选择 WebP、JPEG 或 PNG 及质量等级；图片从不上传。",
      name: "图片压缩器",
      description:
        "在浏览器中减小图片文件大小。选择 WebP、JPEG 或 PNG 及质量等级；文件保留在您的设备上。",
      cardDescription: "在浏览器中压缩 JPEG、PNG 和 WebP 图片。",
      keywords: [
        "图片压缩",
        "压缩图片",
        "压缩 jpeg",
        "压缩 png",
        "压缩 webp",
        "减小图片大小",
        "图片优化",
        "照片压缩",
      ],
      resultHeading: "压缩后的图片",
      resultPreviewLabel: "压缩预览",
      emptyCaption: "选择要压缩的图片。文件不会离开此设备。",
      largerWarning: "压缩后的文件比原文件更大。请尝试更低的质量或其他格式。",
      sections: [
        {
          heading: "压缩原理",
          paragraphs: [
            "选择 JPEG、PNG 或 WebP 图片。它会在浏览器画布中解码并重新编码，同时保持原始宽度和高度。",
            "WebP 和 JPEG 使用质量滑块。PNG 是无损格式，会忽略质量设置，因此输出可能比原始文件更大或更小。",
          ],
        },
        {
          heading: "格式、透明度与隐私",
          paragraphs: [
            "JPEG 不支持透明度，透明像素会填充为白色。WebP 和 PNG 保留透明度。重新编码会移除 EXIF、GPS 位置等元数据。",
            "文件不会离开您的设备，不会上传或保存结果。超过 25 MB 的文件或超过 4000 万像素的图片会被拒绝，以保持页面流畅。",
          ],
        },
        {
          heading: "结果与相关工具",
          paragraphs: [
            "结果面板显示新文件大小以及与原始文件的变化。如果输出更大，请尝试更低的质量或其他格式。",
            "如需在转换时修改宽度和高度，请使用[图片缩放与转换器](/image-resizer)。",
          ],
        },
      ],
    },
    imageResizer: {
      title: "图片缩放与转换器 — AppKitX",
      metaDescription:
        "免费图片缩放和转换器：修改宽度和高度、锁定宽高比，并在浏览器中转换 JPEG、PNG 和 WebP 图片，无需上传。",
      name: "图片缩放与转换器",
      description:
        "在浏览器中缩放和转换 JPEG、PNG 和 WebP 图片。可锁定宽高比、设置宽度和高度，并下载结果，无需上传文件。",
      cardDescription: "在浏览器本地缩放和转换图片。",
      keywords: [
        "图片缩放",
        "调整图片大小",
        "图片转换器",
        "宽高比计算",
        "缩放 jpeg",
        "缩放 png",
        "缩放 webp",
        "改变图片尺寸",
      ],
      dimensionsHeading: "尺寸",
      widthLabel: "宽度（像素）",
      heightLabel: "高度（像素）",
      lockLabel: "锁定宽高比",
      lockHint: "修改宽度或高度时保持比例。",
      resultHeading: "缩放后的图片",
      resultPreviewLabel: "缩放预览",
      emptyCaption: "选择要缩放的图片。文件不会离开此设备。",
      errors: {
        widthRequired: "请输入宽度。",
        widthInvalid: "只能输入整数。",
        widthRange: "宽度必须在 1 到 12000 像素之间。",
        heightRequired: "请输入高度。",
        heightInvalid: "只能输入整数。",
        heightRange: "高度必须在 1 到 12000 像素之间。",
        tooManyPixels: "图片尺寸太大，无法在浏览器中处理（最大 4000 万像素）。",
      },
      sections: [
        {
          heading: "缩放原理",
          paragraphs: [
            "选择 JPEG、PNG 或 WebP 图片，然后以像素为单位设置宽度和高度。锁定宽高比时，修改一边会按比例更新另一边并取整到最近像素。",
            "预览和结果会自动更新。图片绘制到画布后在浏览器中重新编码，输出使用所选格式。",
          ],
        },
        {
          heading: "格式、质量与限制",
          paragraphs: [
            "可保持原始格式或选择 JPEG、PNG、WebP。JPEG 会用白色填充透明区域；PNG 和 WebP 保留透明度。PNG 忽略质量滑块；JPEG 和 WebP 使用它。",
            "边长必须在 1 到 12000 像素之间，且不超过 4000 万像素。重新编码会移除 EXIF、GPS 位置等元数据，放大也不会增加原图没有的细节。",
          ],
        },
        {
          heading: "隐私与相关工具",
          paragraphs: [
            "图片保留在您的设备上；不会上传或保存，离开页面后结果不会保留。",
            "如需在不改变尺寸的情况下减小文件大小，请使用[图片压缩器](/image-compressor)。",
          ],
        },
      ],
    },
    calorieCalculator: {
      title: "卡路里计算器 — AppKitX",
      metaDescription:
        "免费卡路里计算器：使用 Mifflin-St Jeor 公式以公制或英制数据估算成人基础代谢和每日维持热量（TDEE）。在浏览器中运行。",
      name: "卡路里计算器",
      description:
        "使用 Mifflin-St Jeor 公式以公制或英制数据估算静息能量（BMR）和每日维持热量（TDEE）。",
      cardDescription: "根据你的信息估算每日维持热量和基础代谢。",
      keywords: [
        "卡路里计算器",
        "tdee 计算器",
        "bmr 计算器",
        "维持热量",
        "每日热量",
        "mifflin st jeor",
        "热量需求",
        "能量消耗",
      ],
      unitsLegend: "单位",
      units: {
        metric: "公制",
        imperial: "英制",
      },
      sexLegend: "公式使用的性别",
      sexes: {
        male: "男",
        female: "女",
      },
      sexHint: "Mifflin-St Jeor 公式使用性别参数；结果仅为成人估算。",
      ageLabel: "年龄（岁）",
      ageHint: "整岁，18 至 100 岁。",
      heightCmLabel: "身高（厘米）",
      heightCmHint: "厘米，100 至 250。",
      heightFeetLabel: "英尺",
      heightInchesLabel: "英寸",
      heightImperialHint: "身高（英尺和英寸）",
      weightKgLabel: "体重（千克）",
      weightLbLabel: "体重（磅）",
      activityLegend: "活动水平",
      activities: {
        sedentary: {
          label: "久坐",
          hint: "很少或没有运动",
        },
        light: {
          label: "轻度活动",
          hint: "每周轻度运动 1–3 天",
        },
        moderate: {
          label: "中度活动",
          hint: "每周中等运动 3–5 天",
        },
        very: {
          label: "高度活动",
          hint: "每周高强度运动 6–7 天",
        },
        extra: {
          label: "极高活动",
          hint: "高强度运动或体力工作",
        },
      },
      resultHeading: "估算每日维持热量",
      resultCaption: "根据你的活动水平估算每日能量需求。",
      bmrLabel: "基础代谢（静息）",
      factorLabel: "活动系数",
      unit: "千卡/天",
      emptyCaption: "输入你的信息以估算每日热量。",
      privacyTitle: "本地计算",
      privacyBody: "你的信息保留在此浏览器中，不会发送到服务器，也不会保存。",
      disclaimerTitle: "仅为估算，不是医疗建议",
      disclaimerBody:
        "Mifflin-St Jeor 公式估算成人静息能量。个人需求各不相同；改变饮食前请咨询合格的医疗专业人员。",
      errors: {
        ageRequired: "请输入年龄。",
        ageInvalid: "请以整岁输入年龄。",
        ageRange: "年龄必须在 18 到 100 岁之间。",
        heightCmRequired: "请输入以厘米为单位的身高。",
        heightCmRange: "身高必须在 100 到 250 厘米之间。",
        heightFeetRequired: "请输入以英尺为单位的身高。",
        heightFeetRange: "英尺必须是 3 到 8 的整数。",
        heightInchesRequired: "请输入身高的英寸部分。",
        heightInchesRange: "英寸必须是 0 到 11 的整数。",
        weightRequired: "请输入体重。",
        weightRange: "体重必须在 30 到 300 千克（66 到 660 磅）之间。",
      },
      sections: [
        {
          heading: "计算原理",
          paragraphs: [
            "Mifflin-St Jeor 公式以千克体重、厘米身高、年龄和性别估算静息能量（BMR）：男性为 10 × 体重 + 6.25 × 身高 − 5 × 年龄 + 5，女性使用同一公式，但将 + 5 换成 − 161。",
            "每日维持热量（TDEE）将 BMR 乘以活动系数，从久坐的 1.2 到极高活动的 1.9。结果会显示 BMR、TDEE 和所用系数。",
          ],
        },
        {
          heading: "计算示例",
          paragraphs: [
            "一名 30 岁、70 千克、175 厘米的男性，BMR 为 10×70 + 6.25×175 − 5×30 + 5 = 1648.75 千卡/天。使用中度活动系数 1.55，维持热量约为 2556 千卡/天。",
            "一名 25 岁、58 千克、162 厘米的女性，BMR 为 1345.5 千卡/天；使用轻度活动系数 1.375，维持热量约为 1850 千卡/天。显示时四舍五入为整数千卡。",
          ],
        },
        {
          heading: "限制与隐私",
          paragraphs: [
            "本计算器仅适用于 18–100 岁成人的估算。孕期、哺乳期、儿童、运动员及某些疾病需要个体化指导；这不是医疗建议或诊断。",
            "计算在浏览器中完成，信息不会上传或保存。使用[睡眠计算器](/sleep-calculator)规划休息时间。",
          ],
        },
      ],
    },
    sleepCalculator: {
      title: "睡眠计算器 — AppKitX",
      metaDescription:
        "免费睡眠计算器：根据起床时间推算就寝时间，或根据就寝时间推算起床时间，采用 90 分钟睡眠周期和 15 分钟入睡估算。",
      name: "睡眠计算器",
      description:
        "围绕 4、5 或 6 个完整的 90 分钟睡眠周期规划就寝或起床时间，并预留 15 分钟入睡时间。",
      cardDescription: "按 90 分钟睡眠周期规划就寝或起床时间。",
      keywords: [
        "睡眠计算器",
        "就寝时间计算器",
        "起床时间计算器",
        "睡眠周期计算器",
        "几点睡觉",
        "睡眠周期",
        "起床时间",
      ],
      modeLegend: "规划方式",
      modes: {
        wake: "起床时间",
        bed: "就寝时间",
      },
      timeLabel: {
        wake: "起床时间",
        bed: "就寝时间",
      },
      timeHint: {
        wake: "使用 24 小时制，例如 07:00。",
        bed: "使用 24 小时制，例如 23:00。",
      },
      resultHeading: {
        wake: "就寝时间",
        bed: "起床时间",
      },
      resultCaption: {
        wake: "在起床时间之前完成 4、5 或 6 个完整周期的就寝时间。",
        bed: "从就寝时间开始完成 4、5 或 6 个完整周期后的起床时间。",
      },
      cycleLabel: "{count} 个周期",
      durationLabel: "{hours} 小时 {minutes} 分钟",
      dayLabels: {
        previous: "前一天",
        same: "当天",
        next: "次日",
      },
      note: "假设入睡需要 15 分钟，每个睡眠周期为 90 分钟。每个人的睡眠需求不同。",
      privacyTitle: "本地规划",
      privacyBody: "时间保留在此浏览器中，不会发送到服务器，也不会保存。",
      errors: {
        timeRequired: "请输入时间。",
        timeInvalid: "请输入有效的 24 小时制时间，例如 07:00。",
      },
      sections: [
        {
          heading: "计算原理",
          paragraphs: [
            "选择按起床时间或就寝时间规划，然后输入时间。计算器加上 15 分钟入睡估算，并加上或减去 4、5 或 6 个完整的 90 分钟周期。",
            "每个结果会显示建议的就寝或起床时间、计划卧床总时长，以及它落在前一天、当天还是次日。",
          ],
        },
        {
          heading: "计算示例",
          paragraphs: [
            "如果 07:00 起床：6 个周期加 15 分钟为 9 小时 15 分钟，建议就寝时间为前一天 21:45；5 个周期为前一天 23:15，4 个周期为当天 00:45。",
            "如果 23:00 就寝：4 个周期为次日 05:15，5 个周期为 06:45，6 个周期为 08:15。",
          ],
        },
        {
          heading: "限制与隐私",
          paragraphs: [
            "这只是时间规划估算，不是医疗建议或诊断。睡眠周期因人因夜而异，许多人需要 7–9 小时睡眠；请根据自身感受调整。",
            "时间使用本地时钟并保留在浏览器中，不会上传或保存。使用[卡路里计算器](/calorie-calculator)估算每日能量需求。",
          ],
        },
      ],
    },
  },
};
