import type { Dictionary } from "../dictionary";

/*
 * Spanish (es-ES) dictionary — the M4 pilot locale. Complete translation of
 * every user-facing string; the compiler enforces completeness through the
 * Dictionary type in src/i18n/config.ts and the parity tests compare tokens
 * and inline-code markers against English.
 *
 * TRANSLATION STATUS: provisional. The copy was compared against the English
 * source using an online translation service, but it has not received
 * native-speaker review. src/i18n/config.ts records the machine-readable
 * status, and doc/TRANSLATION-REVIEWS.md tracks the outstanding review. Automated
 * tests prove structural completeness, never linguistic quality.
 *
 * Conventions: figures and the percent sign keep the typographic space
 * recommended by RAE ("25 %"), numbers in prose use the Spanish decimal
 * comma and thousands point, and inline code in prose is marked with
 * backticks.
 */
export const es: Dictionary = {
  layout: {
    defaultTitle: "AppKitX — Herramientas online gratuitas",
    defaultDescription:
      "Calculadoras, conversores de unidades, utilidades para desarrolladores, herramientas de texto y herramientas de fecha y hora, gratis y en un solo lugar.",
    socialImageAlt:
      "AppKitX — herramientas online gratuitas: calculadoras, conversores de unidades, utilidades para desarrolladores, herramientas de texto y herramientas de fecha y hora.",
    skipToContent: "Saltar al contenido",
  },
  consent: {
    title: "Cookies y analítica",
    description:
      "AppKitX usa cookies de Google Analytics para entender cómo se usan las herramientas. El almacenamiento analítico permanece desactivado hasta que lo aceptes, y puedes cambiar tu elección cuando quieras.",
    accept: "Aceptar analítica",
    reject: "Rechazar analítica",
    privacyLink: "Leer la política de privacidad",
    settings: "Configuración de cookies",
  },
  nav: {
    ariaLabel: "Global",
    tools: "Herramientas",
    categories: "Categorías",
    guides: "Guías",
    about: "Acerca de",
    searchLabel: "Buscar",
    searchShortcut: "⌘K",
    menuAriaLabel: "Menú",
  },
  language: {
    label: "Idioma",
    ariaLabel: "Idioma",
    provisional: "Traducción provisional",
  },
  footer: {
    columns: {
      tools: {
        heading: "Herramientas",
      },
      categories: {
        heading: "Categorías",
      },
      company: {
        heading: "Empresa",
        about: "Acerca de",
        contact: "Contacto",
      },
      legal: {
        heading: "Legal",
        privacy: "Privacidad",
        terms: "Términos",
        affiliateDisclosure: "Divulgación de afiliados",
      },
    },
    guides: "Guías de hardware",
    copyright: "© 2026 AppKitX",
  },
  search: {
    label: "Buscar herramientas",
    placeholder: "Buscar herramientas…",
    pagePlaceholder: "Buscar herramientas gratis…",
    escapeKey: "Esc",
    resultsLabel: "Herramientas",
    noResults: "Ninguna herramienta coincide con «{query}»",
    noResultsStatus: "Ninguna herramienta coincide con {query}",
    suggestion: "Prueba con otra palabra o",
    browseAll: "explora todas las herramientas",
    countOne: "{count} herramienta",
    countMany: "{count} herramientas",
  },
  notFound: {
    title: "Página no encontrada — AppKitX",
    metaDescription:
      "La página que buscas no existe. Busca una herramienta o explora las calculadoras de AppKitX.",
    heading: "Página no encontrada",
    body: "La página que buscas no existe o puede que se haya movido.",
    goHome: "Ir a la página de inicio",
  },
  home: {
    heroTitle: "Herramientas gratis para el día a día.",
    heroSubline:
      "Calculadoras, conversores de unidades, utilidades para desarrolladores, herramientas de texto y herramientas de fecha y hora, todo en un solo lugar.",
    heroPrivacy:
      "Todo se ejecuta en tu navegador: sin cuenta y sin subir archivos.",
    browseByCategory: "Explorar por categoría",
    studentHeading: "Calculadoras para estudiantes",
    studentSubline:
      "Porcentajes, notas, CGPA, GPA y asistencia: gratis, sin registro y al instante.",
    exploreHeading: "Explora el conjunto de herramientas.",
  },
  categories: {
    Calculators: {
      name: "Calculadoras",
      page: {
        title: "Calculadoras online gratis — AppKitX",
        metaDescription:
          "Calculadoras gratis de porcentajes, descuentos, préstamos, EMI, interés compuesto, objetivos de ahorro, jubilación y expresiones científicas: variaciones, amortización, crecimiento de inversiones y trigonometría en grados o radianes.",
        toolsHeading: "Calculadoras online gratis",
        intro: [
          "Las calculadoras cubren las cuentas del día a día y las expresiones científicas: calcula el X % de un número, averigua qué porcentaje representa un valor de otro, mide aumentos y disminuciones porcentuales, comprueba cuánto ahorras con un descuento y su precio final, estima la cuota mensual, los intereses totales y el coste total de un préstamo, consulta un calendario de amortización año a año con el desglose de principal e intereses, proyecta el crecimiento de una inversión con interés compuesto y aportes mensuales opcionales, calcula el ahorro mensual necesario para alcanzar un objetivo, proyecta un capital para la jubilación según tu edad o el ahorro mensual necesario para alcanzarlo, y evalúa expresiones con paréntesis, potencias, raíces, logaritmos y trigonometría.",
          "Funcionan por completo en tu navegador, muestran la fórmula o la expresión de cada resultado y permiten copiarlo con un clic. Los importes se tratan tal como los escribes —las calculadoras de descuentos, préstamos, EMI, interés compuesto, objetivos de ahorro y jubilación son neutrales respecto a la moneda— y la calculadora científica respeta el modo de grados o radianes seleccionado.",
        ],
      },
    },
    Converters: {
      name: "Conversores",
      page: {
        title: "Conversores de unidades y velocidad gratis — AppKitX",
        metaDescription:
          "Conversores online gratis de longitud, peso, temperatura, superficie, volumen y velocidad, con resultados exactos en tu navegador.",
        toolsHeading: "Conversores online gratis",
        intro: [
          "Los conversores cubren las medidas que más se cambian en el día a día: longitud y distancia, peso, temperatura, superficie, volumen y velocidad. Elige las unidades de origen y destino y obtén el resultado con la misma conversión escrita completa.",
          "Todo se ejecuta en tu navegador, los resultados conservan la precisión completa internamente y solo se redondean para mostrarlos, y cada conversión se puede copiar con un clic. Los números siguen el idioma de la página, incluido el separador decimal.",
        ],
      },
    },
    "Developer tools": {
      name: "Herramientas de desarrollo",
      page: {
        title: "Herramientas de desarrollo gratis — AppKitX",
        metaDescription:
          "Herramientas de desarrollo gratis en tu navegador: codifica y descodifica Base64, formatea y valida JSON y genera códigos QR personalizables. Nada de lo que escribes se sube.",
        toolsHeading: "Herramientas de desarrollo gratis",
        intro: [
          "Utilidades en el navegador para el trabajo diario de desarrollo: convierte texto a Base64 y viceversa, formatea, minimiza o valida JSON y genera códigos QR para enlaces, texto, datos de contacto, Wi-Fi y más.",
          "Se ejecutan por completo en tu navegador: nada de lo que pegas o escribes se sube a ningún sitio. Cada herramienta documenta su comportamiento y sus casos límite, y todos los resultados se pueden copiar o descargar.",
        ],
      },
    },
    "Date & time": {
      name: "Fecha y hora",
      page: {
        title: "Herramientas de fecha y hora gratis — AppKitX",
        metaDescription:
          "Herramientas gratis de fecha y hora: cuenta días entre dos fechas, suma o resta días, semanas, meses y años, calcula tu edad y convierte una fecha y hora entre zonas horarias.",
        toolsHeading: "Herramientas de fecha y hora gratis",
        intro: [
          "Herramientas en el navegador para cuentas con el calendario: cuenta los días entre dos fechas con un desglose en años, meses y días, o suma y resta días, semanas, meses y años con ajuste de fin de mes.",
          "La calculadora de edad convierte una fecha de nacimiento en años, meses y días, además de los días vividos totales, contados a fecha del calendario local de tu dispositivo. Las herramientas de fecha y edad usan fechas de calendario simples, mientras que el conversor de zonas horarias trabaja con instantes reales, desfases UTC y cambios de horario de verano. Nada se sube y todos los resultados se pueden copiar con un clic.",
        ],
      },
    },
    "Text tools": {
      name: "Herramientas de texto",
      page: {
        title: "Herramientas de texto gratis — AppKitX",
        metaDescription:
          "Herramientas de texto gratis en tu navegador: cuenta palabras, caracteres, frases y tiempo de lectura, y convierte texto a mayúsculas, minúsculas, tipo título, tipo oración y casos de programación. Nada de lo que escribes se sube.",
        toolsHeading: "Herramientas de texto gratis",
        intro: [
          "Las herramientas de texto cubren las tareas de escritura y edición del día a día: mide las palabras, caracteres, frases, párrafos y el tiempo estimado de lectura o de habla de un borrador, o cambia el texto entre mayúsculas, minúsculas, tipo título, tipo oración y casos de programación.",
          "Funcionan por completo en tu navegador: nada de lo que pegas o escribes se sube, se almacena ni se envía a un servicio de terceros. Cada herramienta documenta sus reglas de recuento y conversión, incluido lo que cambia en escrituras no latinas, y el texto convertido se puede copiar con un clic.",
        ],
      },
    },
    "Color & Accessibility": {
      name: "Color y accesibilidad",
      page: {
        title: "Herramientas de color y accesibilidad — AppKitX",
        metaDescription:
          "Herramientas gratuitas para color y accesibilidad en el navegador: comprueba el contraste WCAG 2.2, convierte colores HEX, RGB y HSL y simula diferencias de visión cromática.",
        toolsHeading: "Herramientas gratis de color y accesibilidad",
        intro: [
          "Las herramientas de color y accesibilidad cubren comprobaciones prácticas para cualquiera que elija o revise colores: medir la relación de contraste WCAG 2.2 entre primer plano y fondo para texto normal, texto grande y componentes de interfaz; convertir colores entre HEX, RGB y HSL con alfa; y previsualizar una paleta con simulaciones habituales de visión cromática.",
          "Todo se ejecuta en tu navegador sin subir archivos ni crear cuentas. Los resultados se muestran con claridad, se pueden copiar cuando resulta útil y van acompañados de las fórmulas y los límites de cada comprobación.",
        ],
      },
    },
    "Image tools": {
      name: "Herramientas de imagen",
      page: {
        title: "Herramientas de imagen gratis — AppKitX",
        metaDescription:
          "Herramientas de imagen gratuitas en el navegador: comprime imágenes JPEG, PNG y WebP y redimensiónalas o conviértelas localmente sin subir archivos.",
        toolsHeading: "Herramientas de imagen gratis",
        intro: [
          "Las herramientas de imagen resuelven tareas habituales directamente en tu navegador: comprimir imágenes JPEG, PNG y WebP eligiendo un formato de salida y un nivel de calidad, o redimensionarlas y convertirlas con la proporción bloqueada y dimensiones exactas en píxeles.",
          "Tus archivos se decodifican y codifican en tu dispositivo con el lienzo del navegador, así que nunca se suben ni se almacenan. Cada herramienta documenta sus formatos, límites y comportamiento de privacidad.",
        ],
      },
    },
    "Health & Fitness": {
      name: "Salud y forma física",
      page: {
        title: "Herramientas de salud y forma física — AppKitX",
        metaDescription:
          "Calculadoras gratuitas de salud y forma física en el navegador: estima la TMB y las calorías de mantenimiento con la ecuación Mifflin-St Jeor y planifica horas de dormir o de despertar con ciclos de sueño de 90 minutos.",
        toolsHeading: "Herramientas gratis de salud y forma física",
        intro: [
          "Las herramientas de salud y forma física cubren estimaciones prácticas: calcula el gasto en reposo y las calorías diarias de mantenimiento con la ecuación Mifflin-St Jeor en unidades métricas o imperiales, y planifica la hora de dormir o de despertar con ciclos de 90 minutos y 15 minutos para conciliar el sueño.",
          "Las herramientas funcionan en tu navegador sin cuentas ni subidas, explican sus supuestos con claridad e incluyen avisos visibles de que son estimaciones y no consejo médico.",
        ],
      },
    },
  },
  toolLayout: {
    breadcrumbLabel: "Ruta de navegación",
    breadcrumbHome: "Inicio",
    relatedTools: "Herramientas relacionadas",
    seeAll: "Ver todas",
  },
  categoryLayout: {
    breadcrumbLabel: "Ruta de navegación",
  },
  toolCard: {
    openTool: "Abrir herramienta",
    comingSoon: "Próximamente",
  },
  calculator: {
    calculate: "Calcular",
    reset: "Restablecer",
    resultLabel: "Resultado",
    resultsPlaceholder: "Los resultados aparecen aquí",
    formulaLabel: "Fórmula:",
    invalidNumber: "Introduce un número válido.",
    ambiguousNumber:
      "Revisa el formato del número: usa un solo separador decimal, por ejemplo 19,99.",
    copyResult: "Copiar resultado",
    copied: "Copiado al portapapeles.",
    copyFailed:
      "No se pudo copiar: selecciona el texto del resultado y cópialo manualmente.",
    shareResult: "Compartir resultado por WhatsApp",
  },
  imageTools: {
    fileLabel: "Archivo de imagen",
    fileHint: "Elige una imagen JPEG, PNG o WebP de hasta 25 MB.",
    fileRequired: "Elige una imagen primero.",
    fileType: "Elige una imagen JPEG, PNG o WebP.",
    fileTooLarge: "Esta imagen supera los 25 MB.",
    decodeError:
      "No se pudo leer esta imagen. Prueba con otro archivo JPEG, PNG o WebP.",
    imageTooLarge:
      "Esta imagen es demasiado grande para procesarla en el navegador (máximo 40 megapíxeles).",
    processing: "Procesando…",
    encodeError:
      "No se pudo crear la imagen de salida. Prueba con una imagen más pequeña u otro formato.",
    formatLabel: "Formato de salida",
    formatHint:
      "PNG conserva la transparencia; JPEG rellena las zonas transparentes con blanco.",
    types: {
      jpeg: "JPEG",
      png: "PNG",
      webp: "WebP",
    },
    originalFormatOption: "Mantener formato original",
    qualityLabel: "Calidad",
    qualityHint:
      "Más calidad conserva más detalle; menos calidad genera archivos más pequeños.",
    qualityValue: "{value} %",
    qualityNotUsed: "PNG es sin pérdida, así que la calidad no se aplica.",
    originalHeading: "Original",
    originalPreviewLabel: "Vista previa original",
    download: "Descargar imagen",
    privacyTitle: "Procesado en tu navegador",
    privacyBody:
      "Tu imagen permanece en este dispositivo. No se sube ni se almacena.",
    fileSummary: "{name} · {width} × {height} · {size}",
    sizeSmaller: "{percent} % más pequeña",
    sizeLarger: "{percent} % más grande",
    sizeSame: "Mismo tamaño que el original",
  },
  tools: {
    percentage: {
      title: "Calculadora de porcentajes — AppKitX",
      metaDescription:
        "Calculadora de porcentajes gratis: calcula el X % de Y, qué porcentaje es un número de otro y el aumento o la disminución porcentual.",
      name: "Calculadora de porcentajes",
      description:
        "Calcula un porcentaje de un número, qué porcentaje es un número de otro o la variación entre dos valores.",
      cardDescription:
        "Porcentajes, propinas, descuentos y variación porcentual.",
      keywords: [
        "porcentaje",
        "por ciento",
        "tanto por ciento",
        "propina",
        "aumento",
        "disminución",
        "variación",
        "cambio",
        "parte",
        "de",
      ],
      modeLegend: "Modo",
      modes: {
        "percent-of": {
          optionLabel: "X % de Y",
          labelA: "Porcentaje (X %)",
          hintA: "El porcentaje que se aplica.",
          labelB: "Valor (Y)",
          hintB: "El número del que se calcula el porcentaje.",
        },
        "what-percent": {
          optionLabel: "¿Qué %?",
          labelA: "Parte (X)",
          hintA: "El número que estás comparando.",
          labelB: "Total (Y)",
          hintB: "El número con el que lo comparas.",
        },
        "percent-change": {
          optionLabel: "% de cambio",
          labelA: "De (valor original)",
          hintA: "El valor inicial. Debe ser mayor que cero.",
          labelB: "A (nuevo valor)",
          hintB: "El valor después del cambio.",
        },
      },
      undefinedResult: "Indefinido",
      captions: {
        percentOf: "{percent} % de {value}.",
        whatPercent: "{part} de {whole}.",
        noChange: "Sin cambios de {from} a {to}.",
        change: "De {from} a {to}.",
        divideByZero:
          "No se puede dividir entre 0: el total no puede ser cero.",
        changeFromZero:
          "No se puede calcular la variación porcentual desde 0: el valor original no puede ser cero.",
        changeFromNegative:
          "La variación porcentual no está definida para un valor original negativo: usa un valor inicial positivo.",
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
          template: "((A − De) ÷ De) × 100",
          describe: "(({b} − {a}) ÷ {a}) × 100 = {result}",
        },
      },
      results: {
        plain: "{value}",
        percent: "{value} %",
        increase: "{value} % de aumento",
        decrease: "{value} % de disminución",
        zero: "0 %",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Los porcentajes responden a tres preguntas: el X % de Y es `(X ÷ 100) × Y`, X sobre Y es `X ÷ Y × 100` por ciento, y un cambio de X a Y es `(Y − X) ÷ X × 100` por ciento. Elige el modo correspondiente, introduce dos números y pulsa Calcular; los resultados se actualizan al momento y puedes copiarlos con un solo clic.",
          ],
        },
        {
          heading: "Calcula el X % de Y",
          paragraphs: [
            "Multiplica el valor por el porcentaje y divide entre 100: la forma estándar de calcular un porcentaje de un número.",
            "Fórmula: `(X ÷ 100) × Y`. Ejemplo: el 25 % de 80 es `(25 ÷ 100) × 80 = 20`.",
          ],
        },
        {
          heading: "¿Qué porcentaje es X de Y?",
          paragraphs: [
            "Divide el primer número entre el segundo y multiplica por 100 para expresarlo como parte del total.",
            "Fórmula: `(X ÷ Y) × 100`. Ejemplo: 20 de 80 es `(20 ÷ 80) × 100 = 25 %`.",
          ],
        },
        {
          heading: "Variación porcentual",
          paragraphs: [
            "Mide el aumento o la disminución de un valor original a un valor nuevo, como porcentaje del original.",
            "Fórmula: `((A − De) ÷ De) × 100`. Ejemplo: de 80 a 100 es `((100 − 80) ÷ 80) × 100 = 25 %`, un aumento del 25 %.",
          ],
        },
        {
          heading: "Más ejemplos resueltos",
          items: [
            "El 15 % de 200: `(15 ÷ 100) × 200 = 30`.",
            "45 de 60: `45 ÷ 60 × 100 = 75 %`.",
            "De 250 a 300: `((300 − 250) ÷ 250) × 100 = 20 %` de aumento; volver de 300 a 250 es una disminución del `16,67 %`.",
            "Notas de examen: 380 de 500 = `380 ÷ 500 × 100 = 76 %`.",
            "Comprobación de descuento: el 20 % de descuento sobre 1.200 quita `20 ÷ 100 × 1.200 = 240` y deja 960.",
          ],
        },
        {
          heading: "Supuestos y casos límite",
          items: [
            "Los resultados se calculan con precisión completa y solo se redondean para mostrarlos: hasta seis decimales y sin ceros finales.",
            "Se admiten entradas negativas y decimales, y se aplican tal cual; no se ajusta ningún valor.",
            "Dividir entre cero es indefinido: el modo «¿Qué %?» requiere un total distinto de cero. La variación porcentual requiere un valor original positivo: una base cero divide entre cero y una base negativa produciría un aumento o una disminución engañosos. La calculadora explica estos casos en lugar de mostrar Infinity, NaN o un porcentaje engañoso.",
            "Un aumento y una disminución de la misma cantidad no son simétricos: pasar de 80 a 100 es un aumento del 25 %, pero volver de 100 a 80 es una disminución del 20 %, porque la variación siempre es relativa al valor original.",
          ],
        },
      ],
    },
    discount: {
      title: "Calculadora de descuentos — AppKitX",
      metaDescription:
        "Calculadora de descuentos gratis: calcula cuánto ahorras y el precio final tras un descuento porcentual, en cualquier moneda.",
      name: "Calculadora de descuentos",
      description:
        "Calcula cuánto ahorras y el precio final tras un descuento, en cualquier moneda.",
      cardDescription: "Ahorro y precio final tras un descuento.",
      keywords: [
        "descuento",
        "oferta",
        "ahorro",
        "precio",
        "rebaja",
        "reducción",
        "precio final",
        "liquidación",
      ],
      priceLabel: "Precio original",
      priceHint: "El precio antes del descuento, en cualquier moneda.",
      percentLabel: "Porcentaje de descuento (%)",
      percentHint: "Un porcentaje entre 0 y 100.",
      finalPriceLabel: "Precio final",
      savingsLabel: "Ahorras",
      errors: {
        negativePrice: "Introduce un precio de 0 o más.",
        percentRange: "Introduce un descuento entre 0 y 100.",
      },
      caption: "{percent} % de descuento sobre {price}.",
      copyText: "Precio final: {price}\nAhorras: {savings}",
      formulas: {
        template:
          "descuento = (precio × porcentaje) ÷ 100 · final = precio − descuento",
        describe:
          "descuento = ({price} × {percent}) ÷ 100 = {savings} · final = {price} − {savings} = {final}",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Introduce el precio original y el porcentaje de descuento, y pulsa Calcular. La calculadora muestra el importe ahorrado y el precio final. Ambos resultados usan las mismas unidades monetarias que el precio que introduces: la calculadora nunca asume una moneda.",
          ],
        },
        {
          heading: "Las fórmulas",
          paragraphs: [
            "Importe del descuento: `precio × porcentaje ÷ 100`. Precio final: `precio − importe del descuento`.",
          ],
        },
        {
          heading: "Ejemplos resueltos",
          paragraphs: [
            "Un descuento del 20 % sobre un precio de 100 ahorra `(100 × 20) ÷ 100 = 20`, así que el precio final es `100 − 20 = 80`.",
            "Un descuento del 15 % sobre un precio de 19,99 ahorra `(19,99 × 15) ÷ 100 ≈ 3`, así que el precio final es unos `16,99`.",
          ],
        },
        {
          heading: "Supuestos y casos límite",
          items: [
            "El precio original puede ser cero o más; el porcentaje de descuento debe estar entre 0 y 100, ambos incluidos. Los valores fuera de estos rangos se rechazan con un mensaje en línea en lugar de ajustarse en silencio.",
            "Se admiten precios y porcentajes decimales. Los resultados se calculan con precisión completa y solo se redondean para mostrarlos: como máximo dos decimales y sin ceros finales.",
            "Un descuento del 100 % deja el precio final en cero, y un descuento del 0 % deja el precio sin cambios.",
            "Ambos resultados usan las mismas unidades monetarias que el precio introducido; la calculadora es neutral respecto a la moneda y no hace conversión de divisas.",
          ],
        },
      ],
    },
    fuelCostCalculator: {
      title: "Calculadora de coste de combustible — AppKitX",
      metaDescription:
        "Calculadora gratuita de coste de combustible: estima el consumo y el coste del viaje a partir de la distancia, L/100 km o mpg (EE. UU./RU) y un precio en cualquier moneda.",
      name: "Calculadora de coste de combustible",
      description:
        "Estima cuánto combustible consume un viaje y cuánto cuesta, usando L/100 km o mpg de EE. UU./RU y un precio en cualquier moneda.",
      cardDescription:
        "Estima el consumo y el coste del viaje según distancia, eficiencia y precio.",
      keywords: [
        "coste de combustible",
        "calculadora de combustible",
        "gasto de gasolina",
        "coste del viaje",
        "consumo de combustible",
        "mpg",
        "l/100 km",
        "eficiencia de combustible",
        "precio del combustible",
      ],
      distanceLabel: "Distancia del viaje",
      distanceHint: "Cuánto recorres, en kilómetros o millas.",
      efficiencyLabel: "Eficiencia de combustible",
      efficiencyHint:
        "Usa L/100 km, mpg de EE. UU. o mpg del RU, según tu coche.",
      priceLabel: "Precio del combustible",
      priceHint: "Precio por litro o galón en cualquier moneda.",
      distanceUnitLegend: "Unidad de distancia",
      efficiencyUnitLegend: "Unidad de eficiencia",
      priceUnitLegend: "Unidad del precio",
      priceUnits: {
        l: "Por litro",
        galUS: "Por galón de EE. UU.",
        galUK: "Por galón del RU",
      },
      costLabel: "Coste estimado del combustible",
      fuelUsedLabel: "Combustible necesario",
      caption:
        "Un trayecto de {distance} {distanceUnit} a {efficiency} {efficiencyUnit} usa {volume} {volumeUnit}.",
      copyText:
        "Coste estimado del combustible: {cost}\nCombustible necesario: {volume} {volumeUnit}",
      errors: {
        distancePositive: "Introduce una distancia mayor que 0.",
        efficiencyPositive:
          "Introduce una eficiencia de combustible mayor que 0.",
        priceNonNegative: "Introduce un precio de 0 o más.",
        overflow:
          "El resultado es demasiado grande para mostrarse. Prueba valores más pequeños.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Introduce la distancia del viaje, la eficiencia de combustible y el precio, elige las unidades correspondientes y pulsa Calcular. La calculadora muestra el combustible necesario y el coste estimado en la misma moneda que el precio introducido; no presupone ningún símbolo de moneda. Para la energía del hogar, prueba la [calculadora de coste de electricidad](/electricity-cost-calculator).",
          ],
        },
        {
          heading: "Fórmulas y conversiones",
          paragraphs: [
            "Con L/100 km, el combustible en litros es distancia en km × L/100 km ÷ 100. Con mpg, el combustible es distancia en millas ÷ mpg: galones de EE. UU. para mpg (EE. UU.) o galones del RU para mpg (RU). La calculadora convierte todo mediante litros con definiciones exactas: 1 milla = 1,609344 km, 1 galón de EE. UU. = 3,785411784 L y 1 galón del RU = 4,54609 L.",
            "Si el precio es por galón de EE. UU. o del RU, el volumen se convierte a ese galón antes de multiplicarlo por el precio. Cuando la distancia y la eficiencia usan sistemas distintos, como kilómetros y mpg, la distancia se convierte a millas para calcular el combustible.",
          ],
        },
        {
          heading: "Ejemplos resueltos",
          paragraphs: [
            "Un viaje de 500 km a 6 L/100 km usa 500 × 6 ÷ 100 = 30 L. A 1,80 por litro, el coste es 30 × 1,80 = 54.",
            "Un viaje de 100 millas a 30 mpg (EE. UU.) usa 100 ÷ 30 = 3,33 galones de EE. UU. A 3,50 por galón de EE. UU., el coste es aproximadamente 11,67.",
          ],
        },
        {
          heading: "Supuestos y casos límite",
          items: [
            "La distancia debe ser mayor que 0, la eficiencia mayor que 0 y el precio puede ser 0 o más. Los valores no válidos muestran un error junto al campo en lugar de adivinarse.",
            "La calculadora no depende de una moneda: multiplica el volumen de combustible por el número introducido y nunca consulta tipos de cambio ni precios regionales.",
            "Los precios, la eficiencia y la distancia son estimaciones basadas en tus datos; la conducción, el tráfico, la carga, el clima y el redondeo pueden cambiar el consumo real.",
            "mpg (EE. UU.) usa el galón líquido estadounidense; mpg (RU) usa el galón imperial. Son unidades distintas y no intercambiables.",
          ],
        },
      ],
    },
    electricityCostCalculator: {
      title: "Calculadora de coste de electricidad — AppKitX",
      metaDescription:
        "Calculadora gratuita de coste de electricidad: estima el consumo en kWh y el coste de un electrodoméstico a partir de vatios o kilovatios, horas al día, días y tu tarifa.",
      name: "Calculadora de coste de electricidad",
      description:
        "Estima cuánta electricidad consume un electrodoméstico en kWh y cuánto cuesta durante cualquier número de días, con tu propia tarifa en cualquier moneda.",
      cardDescription:
        "Estima el consumo en kWh y el coste de un electrodoméstico según vatios, horas y tarifa.",
      keywords: [
        "coste de electricidad",
        "calculadora de electricidad",
        "coste energético",
        "calculadora kwh",
        "coste de electrodomésticos",
        "factura de luz",
        "consumo eléctrico",
        "coste de potencia",
        "coste de funcionamiento",
      ],
      powerLabel: "Potencia",
      powerHint:
        "Busca los vatios o kilovatios en la etiqueta del aparato o en su manual.",
      powerUnitLegend: "Unidad de potencia",
      powerUnits: {
        w: "Vatios (W)",
        kw: "Kilovatios (kW)",
      },
      hoursLabel: "Horas al día",
      hoursHint: "Cuánto tiempo funciona el aparato cada día, de 0 a 24.",
      daysLabel: "Número de días",
      daysHint:
        "Por ejemplo, 1 día, 30 días para un mes o 365 días para un año.",
      rateLabel: "Tarifa eléctrica",
      rateHint:
        "Precio por kWh en cualquier moneda; no se presupone ningún símbolo de moneda.",
      costLabel: "Coste estimado de electricidad",
      energyUsedLabel: "Energía consumida",
      caption:
        "{power} {powerUnit} durante {hours} horas al día por {days} días usa {energy} kWh.",
      copyText:
        "Coste estimado de electricidad: {cost}\nEnergía consumida: {energy} kWh",
      errors: {
        powerPositive: "Introduce una potencia mayor que 0.",
        hoursRange: "Introduce horas al día mayores que 0 y no más de 24.",
        daysPositive: "Introduce un número de días mayor que 0.",
        rateNonNegative: "Introduce una tarifa de 0 o más.",
        overflow:
          "El resultado es demasiado grande para mostrarse. Prueba valores más pequeños.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Introduce la potencia del aparato, cuántas horas funciona al día, cuántos días quieres medir y tu tarifa por kWh. Pulsa Calcular para ver la energía consumida en kWh y el coste estimado en la misma moneda que la tarifa; no se presupone ningún símbolo de moneda. Para el coste de conducir, usa la [calculadora de coste de combustible](/fuel-cost-calculator).",
          ],
        },
        {
          heading: "Fórmula y ejemplos",
          paragraphs: [
            "La potencia se convierte a kilovatios dividiendo los vatios entre 1000. La energía en kWh es kilovatios × horas al día × días, y el coste es energía en kWh × precio por kWh.",
            "Un aparato de 100 W que funciona 10 horas al día durante 30 días consume 0,1 kW × 10 × 30 = 30 kWh. A 0,20 por kWh, el coste es 6. Un aparato de 2000 W durante 2 horas al día y 30 días consume 2 kW × 2 × 30 = 120 kWh; a 0,15 por kWh, el coste es 18.",
          ],
        },
        {
          heading: "Supuestos y límites",
          items: [
            "La potencia debe ser mayor que 0, las horas al día mayores que 0 y no más de 24, los días mayores que 0 y la tarifa puede ser 0 o más.",
            "La potencia nominal suele ser el consumo máximo. Los aparatos que funcionan por ciclos, como calefactores, frigoríficos o aires acondicionados, pueden consumir menos de media; usa una potencia media o un medidor de enchufe para una mejor estimación.",
            "La calculadora usa una tarifa plana y un solo aparato. No incluye precios por tramos, tarifas por horas, impuestos, cargos fijos ni conversión de moneda.",
            "Los resultados son estimaciones basadas en tus datos y se quedan en tu navegador; nada se sube ni se guarda.",
          ],
        },
      ],
    },
    tipCalculator: {
      title: "Calculadora de propinas — AppKitX",
      metaDescription:
        "Calculadora de propinas gratis: añade propina a cualquier cuenta, elige un porcentaje del 10 al 25 % o una tarifa personalizada y reparte el total entre varias personas. Funciona en tu navegador.",
      name: "Calculadora de propinas",
      description:
        "Calcula la propina, el total de la cuenta y la parte de cada persona, con porcentajes predefinidos o cualquier tarifa personalizada.",
      cardDescription:
        "Añade una propina y reparte el total entre cualquier número de personas.",
      keywords: [
        "calculadora de propinas",
        "propina",
        "propinas",
        "repartir cuenta",
        "dividir cuenta",
        "propina restaurante",
        "porcentaje de propina",
        "cuánto dejar de propina",
        "propina por persona",
      ],
      billLabel: "Importe de la cuenta",
      billHint:
        "Introduce la cuenta antes de la propina. Los importes usan la moneda de la cuenta.",
      tipLabel: "Porcentaje de propina",
      tipHint:
        "Elige una opción rápida o escribe cualquier porcentaje, incluidos los decimales.",
      presetsLabel: "Propinas rápidas",
      presetLabel: "{percent} %",
      peopleLabel: "Número de personas",
      peopleHint: "Un número entero, 1 o más.",
      resultLabel: "Total por persona",
      resultSingleLabel: "Total para una persona",
      resultCaption:
        "Propina incluida y repartida a partes iguales entre {count} personas.",
      resultSingleCaption:
        "Una persona paga la cuenta completa más la propina.",
      emptyCaption:
        "Introduce el importe de la cuenta para ver el total por persona.",
      breakdownHeading: "Desglose",
      billRow: "Cuenta",
      tipRow: "Propina ({percent} %)",
      totalRow: "Total",
      peopleRow: "Personas",
      roundingNote:
        "Los importes se muestran con dos decimales. La parte por persona se redondea solo para mostrarla, así que al multiplicarla por el número de personas puede diferir del total en un céntimo.",
      privacyTitle: "Calculado localmente",
      privacyBody:
        "La cuenta, la propina y el número de personas se quedan en este navegador. No se envía nada a un servidor ni se guarda nada.",
      errors: {
        billRequired: "Introduce el importe de la cuenta.",
        billNegative: "El importe de la cuenta no puede ser negativo.",
        tipRequired: "Introduce un porcentaje de propina.",
        tipNegative: "El porcentaje de propina no puede ser negativo.",
        peopleRequired: "Introduce el número de personas.",
        peopleInvalid: "Introduce un número entero de personas.",
        peopleFractional:
          "Introduce un número entero de personas, no una fracción.",
        peopleRange: "Debe haber al menos una persona.",
        peopleTooLarge: "Ese número de personas es demasiado grande.",
        tooLarge:
          "Estos valores son demasiado grandes para calcularlos. Introduce una cuenta o una propina más pequeña.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Introduce la cuenta, elige o escribe el porcentaje de propina y define cuántas personas la comparten. La calculadora muestra la propina, el total y el total por persona.",
            "Después del primer cálculo, cualquier cambio válido actualiza el resultado al instante. El botón Calcular revisa el formulario y señala lo que haya que corregir.",
          ],
        },
        {
          heading: "Redondeo",
          paragraphs: [
            "La propina es `cuenta × porcentaje ÷ 100`, el total es `cuenta + propina` y la parte por persona es `total ÷ personas`. Se conserva toda la precisión hasta el momento de mostrarla.",
            "Los importes se muestran con dos decimales. La parte por persona se redondea solo para mostrarla, así que al multiplicarla por el número de personas puede diferir del total mostrado en un céntimo. La propina y el total nunca se acumulan a partir de partes redondeadas.",
          ],
        },
        {
          heading: "Reparto y moneda",
          paragraphs: [
            "Cuando solo hay una persona, el resultado muestra el total completo sin sugerir un reparto. Con más personas, el total se divide a partes iguales, independientemente de lo que haya pedido cada una.",
            "No hay selector de moneda ni consulta de tipos de cambio: los importes son números en la moneda de la cuenta. Usa la [calculadora de porcentajes](/percentage-calculator) para calcular un porcentaje sin una cuenta, o la [calculadora de descuentos](/discount-calculator) para aplicar un porcentaje a un precio.",
          ],
        },
        {
          heading: "Supuestos y casos límite",
          items: [
            "La cuenta puede ser cero; la propina puede ser cero o decimal; el número de personas debe ser un entero de al menos uno.",
            "Las cuentas o propinas negativas y los números de personas fraccionarios se rechazan en lugar de ajustarse.",
            "Los valores muy grandes se rechazan si el resultado deja de ser un número finito.",
            "No se guarda nada, así que una cuenta nueva empieza con el formulario vacío.",
          ],
        },
      ],
    },
    loanCalculator: {
      title: "Calculadora de préstamos — AppKitX",
      metaDescription:
        "Calculadora de préstamos gratis: calcula la cuota mensual, los intereses totales y el total a devolver para cualquier importe, tipo anual y plazo.",
      name: "Calculadora de préstamos",
      description:
        "Calcula la cuota mensual, los intereses totales y el coste total de un préstamo a partir del importe, el tipo anual y el plazo.",
      cardDescription: "Cuotas mensuales, intereses y coste total.",
      keywords: [
        "préstamo",
        "hipoteca",
        "cuota",
        "interés",
        "financiación",
        "préstamo personal",
        "préstamo de coche",
        "capital",
      ],
      amountLabel: "Importe del préstamo",
      amountHint:
        "El importe prestado antes de intereses, en cualquier moneda.",
      rateLabel: "Tipo de interés anual (%)",
      rateHint:
        "El tipo anual aplicado al saldo. Escribe 0 si el préstamo no tiene intereses.",
      termLabel: "Plazo del préstamo",
      termHint:
        "El tiempo para devolverlo. El plazo debe estar entre un mes y 100 años.",
      termUnitLabel: "Unidad del plazo",
      termUnits: {
        years: "Años",
        months: "Meses",
      },
      monthlyLabel: "Cuota mensual",
      interestLabel: "Intereses totales",
      totalLabel: "Total a devolver",
      errors: {
        amount: "Escribe un importe de préstamo mayor que cero.",
        rate: "Escribe un tipo de interés de 0 o más.",
        term: "Escribe un plazo de entre 1 y 1.200 meses (100 años).",
      },
      caption: "{amount} al {rate} % durante {months} meses.",
      copyText:
        "Cuota mensual: {monthly}\nIntereses totales: {interest}\nTotal a devolver: {total}",
      formulas: {
        template: "EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)",
        describe: "{rate} % ÷ 12 = {monthlyRate} % al mes",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Introduce el importe prestado, el tipo de interés anual y el plazo de devolución. Indica si el plazo está en años o en meses y pulsa Calcular. La calculadora muestra la cuota mensual fija, los intereses totales durante la vida del préstamo y el importe total devuelto.",
            "La calculadora es neutral respecto a la moneda: usa la moneda en la que escribas el importe y nunca convierte entre divisas. Si además quieres ver año a año cómo se reparte cada cuota entre principal e intereses, la [calculadora de EMI](/emi-calculator) añade ese calendario. Todo se ejecuta en tu navegador.",
          ],
        },
        {
          heading: "La fórmula",
          paragraphs: [
            "La cuota mensual sigue la fórmula estándar de anualidad: `EMI = P × r × (1 + r)ⁿ ÷ ((1 + r)ⁿ − 1)`, donde `P` es el capital, `r` es el tipo anual dividido entre 12 y entre 100, y `n` es el número de cuotas mensuales.",
            "Un tipo cero se trata aparte: la cuota mensual es simplemente `capital ÷ meses` y los intereses totales son cero.",
          ],
        },
        {
          heading: "Ejemplo resuelto",
          paragraphs: [
            "Un préstamo de 100.000 al 6 % anual a 30 años tiene `r = 6 ÷ 12 ÷ 100 = 0,005` y `n = 30 × 12 = 360` cuotas mensuales. La cuota mensual es de unos `599,55`, el total devuelto ronda `215.838` y los intereses totales, `115.838`.",
          ],
        },
        {
          heading: "Supuestos y casos límite",
          items: [
            "El tipo se mantiene fijo durante todo el plazo y los intereses se cobran cada mes sobre el saldo pendiente. No se incluyen préstamos a tipo variable, comisiones, seguros ni impuestos. Para ahorros que crecen en lugar de una deuda que se devuelve, usa la [calculadora de interés compuesto](/compound-interest-calculator).",
            "El plazo debe estar entre un mes y 1.200 meses (100 años). Los plazos fuera de ese rango se rechazan con un mensaje en línea en lugar de ajustarse en silencio.",
            "Los resultados se calculan con precisión completa y solo se redondean a dos decimales para mostrarlos. La última cuota de un préstamo real puede diferir en unos céntimos porque los prestamistas redondean cada plazo.",
            "La calculadora es neutral respecto a la moneda y no asume nada sobre la divisa, la fecha de pago ni las reglas de redondeo del prestamista.",
          ],
        },
      ],
    },
    emiCalculator: {
      title: "Calculadora de EMI — AppKitX",
      metaDescription:
        "Calculadora de EMI gratis con calendario de amortización completo: cuota mensual, desglose de principal e intereses, saldo pendiente y totales anuales.",
      name: "Calculadora de EMI",
      description:
        "Calcula la cuota mensual (EMI), el desglose de principal e intereses, el saldo pendiente y un calendario de devolución año a año.",
      cardDescription:
        "Cuota mensual, desglose de principal e intereses y calendario de amortización.",
      keywords: [
        "emi",
        "calculadora de emi",
        "cuota mensual",
        "calendario de amortización",
        "tabla de amortización",
        "principal e intereses",
        "saldo pendiente",
        "cuota de préstamo",
        "devolución de préstamo",
        "hipoteca",
        "préstamo personal",
      ],
      amountLabel: "Importe del préstamo",
      amountHint:
        "El importe prestado, en cualquier moneda. No se aplica conversión de divisas.",
      rateLabel: "Tipo de interés anual (%)",
      rateHint:
        "El tipo nominal anual aplicado al saldo decreciente. Escribe 0 si el préstamo no tiene intereses.",
      tenureLabel: "Plazo del préstamo",
      tenureHint:
        "El periodo de devolución. Debe resolverse en un número entero de meses entre 1 y 1.200.",
      tenureUnitLabel: "Unidad del plazo",
      tenureUnits: {
        years: "Años",
        months: "Meses",
      },
      emiLabel: "Cuota mensual (EMI)",
      principalLabel: "Principal",
      interestLabel: "Intereses totales",
      totalLabel: "Total a devolver",
      breakdownHeading: "Principal e intereses",
      principalShare: "{amount} ({percent} % del total)",
      interestShare: "{amount} ({percent} % del total)",
      scheduleHeading: "Calendario de amortización",
      scheduleHint:
        "Agrupado por año del préstamo. Despliega un año para ver las cuotas mensuales y el saldo pendiente.",
      scheduleEmpty:
        "Calcula un préstamo para ver el calendario de devolución año a año.",
      yearLabel: "Año {year}",
      openingBalanceLabel: "Saldo inicial",
      principalPaidLabel: "Principal pagado",
      interestPaidLabel: "Intereses pagados",
      totalPaidLabel: "Total pagado",
      closingBalanceLabel: "Saldo final",
      monthlyTableCaption: "Cuotas mensuales del año {year}",
      scheduleScrollLabel:
        "Tabla desplazable de cuotas mensuales del año {year}",
      tableHeaders: {
        paymentNumber: "Cuota",
        openingBalance: "Saldo inicial",
        payment: "Cuota / pago",
        interest: "Intereses",
        principal: "Principal",
        closingBalance: "Saldo final",
      },
      copySummary: "Copiar resumen",
      copyText:
        "Importe del préstamo: {amount}\nCuota mensual (EMI): {emi}\nPrincipal: {principal}\nIntereses totales: {interest}\nTotal a devolver: {total}\nPlazo: {months} meses",
      caption: "{amount} al {rate} % durante {months} meses.",
      formulas: {
        template: "EMI = P × r ÷ (1 − (1 + r)⁻ⁿ)",
        describe: "{rate} % ÷ 12 = {monthlyRate} % al mes",
      },
      errors: {
        amount: "Escribe un importe de préstamo mayor que cero.",
        rate: "Escribe un tipo de interés de 0 o más.",
        tenure: "Escribe un plazo de entre 1 y 1.200 meses enteros.",
        fractionalTenure:
          "El plazo debe resolverse en un número entero de meses.",
        overflow:
          "El resultado está fuera del rango numérico admitido. Prueba con valores más pequeños.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Introduce el importe prestado, el tipo de interés nominal anual y el plazo de devolución. Indica si el plazo está en años o en meses y pulsa Calcular. El resumen muestra la cuota mensual fija (EMI), el principal, los intereses totales, el total a devolver y el reparto entre principal e intereses.",
            "El calendario agrupa las cuotas por año del préstamo. Despliega cualquier año para ver cada pago mensual, sus componentes de intereses y principal, y el saldo pendiente después de ese pago. Si solo necesitas la cuota mensual y los intereses totales, la [calculadora de préstamos](/loan-calculator) es una vía más directa. Todo se ejecuta en tu navegador.",
          ],
        },
        {
          heading: "Fórmula de EMI con saldo decreciente",
          paragraphs: [
            "Esta calculadora usa solo EMI de saldo decreciente: `EMI = P × r ÷ (1 − (1 + r)⁻ⁿ)`, donde `P` es el principal, `r` es el tipo nominal anual dividido entre 12 y entre 100, y `n` es el número entero de cuotas mensuales.",
            "Con tipo cero, la EMI es simplemente `principal ÷ meses` y los intereses totales son cero. No se modelan préstamos de interés plano: los intereses siempre se calculan sobre el saldo pendiente, no sobre el principal original durante todo el plazo.",
          ],
        },
        {
          heading: "Calendario y redondeo",
          paragraphs: [
            "Cada mes se cobran intereses sobre el saldo inicial, se aplica la EMI y el resto reduce el principal. La última cuota se ajusta para que el saldo pendiente cierre exactamente en cero; puede diferir de la EMI habitual en unos céntimos.",
            "Los cálculos conservan la precisión completa internamente. El resumen, los totales anuales y la tabla mensual solo se redondean a dos decimales para mostrarlos, así que las filas mostradas pueden diferir del total exacto en un pequeño ajuste de redondeo.",
          ],
        },
        {
          heading: "Supuestos y límites",
          items: [
            "El tipo anual es nominal, fijo durante todo el plazo y se divide entre 12. No se incluyen tipos anuales efectivos, tipos variables, convenciones de días, comisiones, seguros ni impuestos.",
            "El plazo debe resolverse en un número entero de meses entre 1 y 1.200 (100 años). Los totales de meses fraccionarios se rechazan en lugar de redondearse.",
            "No se modelan pagos anticipados, cuotas impagadas, periodos de carencia ni cambios en la frecuencia de pago.",
            "Los importes son neutrales respecto a la moneda y nunca se convierten. Los resultados usan los separadores decimales y de miles del idioma de la página.",
          ],
        },
        {
          heading: "Privacidad",
          paragraphs: [
            "Todo se calcula en tu navegador. Los valores del préstamo y el calendario nunca se suben, se guardan en el almacenamiento del navegador ni se envían a un servicio de terceros.",
          ],
        },
      ],
    },
    compoundInterest: {
      title: "Calculadora de interés compuesto — AppKitX",
      metaDescription:
        "Calculadora de interés compuesto gratis: proyecta el crecimiento de una inversión con aportes mensuales opcionales, compara frecuencias de capitalización y consulta el desglose anual.",
      name: "Calculadora de interés compuesto",
      description:
        "Calcula el valor futuro de una inversión, los aportes totales y los intereses generados con capitalización anual, semestral, trimestral, mensual o diaria.",
      cardDescription:
        "Crecimiento de una inversión con capitalización y aportes mensuales.",
      keywords: [
        "interés compuesto",
        "calculadora de interés compuesto",
        "crecimiento compuesto",
        "crecimiento de la inversión",
        "valor futuro",
        "crecimiento del ahorro",
        "aportes mensuales",
        "frecuencia de capitalización",
        "intereses generados",
        "crecimiento anual",
        "capitalización diaria",
        "capitalización trimestral",
      ],
      principalLabel: "Inversión inicial",
      principalHint:
        "El importe inicial, en cualquier moneda. No se aplica conversión de divisas.",
      rateLabel: "Tipo de interés anual (%)",
      rateHint: "El tipo nominal anual. Escribe 0 si no hay intereses.",
      durationLabel: "Duración de la inversión",
      durationHint:
        "El periodo de proyección. Debe resolverse en un número entero de meses entre 1 y 1.200.",
      durationUnitLabel: "Unidad de duración",
      durationUnits: {
        years: "Años",
        months: "Meses",
      },
      frequencyLabel: "Frecuencia de capitalización",
      frequencyHint:
        "Con qué frecuencia se capitalizan los intereses. La capitalización diaria usa un año de 365 días.",
      frequencies: {
        annual: "Anual",
        semiannual: "Semestral",
        quarterly: "Trimestral",
        monthly: "Mensual",
        daily: "Diaria",
      },
      contributionLabel: "Aporte mensual",
      contributionHint:
        "Opcional. Déjalo vacío o escribe 0 si no hay aportes mensuales.",
      timingLabel: "Aportar al inicio de cada mes",
      timingHint: "Desactivado: los aportes se añaden al final de cada mes.",
      finalValueLabel: "Valor final",
      initialLabel: "Inversión inicial",
      contributionsLabel: "Aportes totales",
      investedLabel: "Total invertido",
      interestLabel: "Intereses generados",
      breakdownHeading: "Invertido e intereses",
      investedShare: "Total invertido: {amount} ({percent} % del valor final)",
      interestShare:
        "Intereses generados: {amount} ({percent} % del valor final)",
      growthHeading: "Crecimiento anual",
      growthHint:
        "Cada fila cubre 12 meses; la última fila puede cubrir un año parcial.",
      growthEmpty: "Calcula una inversión para ver el crecimiento anual.",
      growthScrollLabel: "Tabla desplazable de crecimiento anual",
      tableCaption: "Crecimiento anual de la inversión",
      tableHeaders: {
        year: "Año",
        openingBalance: "Saldo inicial",
        contributions: "Aportes",
        interest: "Intereses generados",
        closingBalance: "Saldo final",
      },
      yearLabel: "Año {year}",
      partialYearLabel: "Año {year} ({duration})",
      monthSingular: "mes",
      monthPlural: "meses",
      copySummary: "Copiar resumen",
      copyText:
        "Inversión inicial: {initial}\nTipo de interés anual: {rate} %\nCapitalización: {frequency}\nDuración: {duration}\nValor final: {final}\nTotal invertido: {invested}\nIntereses generados: {interest}",
      copyTextWithContributions:
        "Inversión inicial: {initial}\nAporte mensual: {contribution}\nAportes totales: {contributions}\nMomento del aporte: {timing}\nTipo de interés anual: {rate} %\nCapitalización: {frequency}\nDuración: {duration}\nValor final: {final}\nTotal invertido: {invested}\nIntereses generados: {interest}",
      caption: "{amount} al {rate} % durante {duration}.",
      captionWithContributions:
        "{amount} al {rate} % durante {duration}, con {contribution} mensuales.",
      formulas: {
        template: "A = P × (1 + r/m)^(m×t)",
        describe:
          "{rate} % nominal = {monthlyRate} % al mes tras la capitalización.",
      },
      timingValues: {
        end: "Fin de mes",
        beginning: "Inicio de mes",
      },
      errors: {
        principal: "Escribe una inversión inicial de 0 o más.",
        noInvestment:
          "Escribe una inversión inicial o un aporte mensual mayor que cero.",
        rate: "Escribe un tipo de interés de 0 o más.",
        duration: "Escribe una duración de entre 1 y 1.200 meses enteros.",
        fractionalDuration:
          "La duración debe resolverse en un número entero de meses.",
        contribution: "Escribe un aporte mensual de 0 o más.",
        frequency: "Elige una frecuencia de capitalización admitida.",
        timing: "Elige un momento de aporte admitido.",
        overflow:
          "El resultado está fuera del rango numérico admitido. Prueba con valores más pequeños.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Introduce la inversión inicial, el tipo nominal anual, la duración y la frecuencia de capitalización. Si quieres, añade un aporte mensual e indica si se realiza al inicio o al final de cada mes. Pulsa Calcular para ver el valor final, el total invertido, los intereses generados y una tabla de crecimiento anual.",
            "Todo se ejecuta en tu navegador. Al cambiar cualquier dato se borra el resultado anterior para que las cifras en pantalla siempre correspondan a los valores actuales. Para una proyección a largo plazo con edades e inflación, usa la [calculadora de jubilación](/retirement-calculator).",
          ],
        },
        {
          heading: "Qué es el interés compuesto",
          paragraphs: [
            "El interés compuesto es el interés que se gana tanto sobre el importe inicial como sobre los intereses acumulados. Con el tiempo, el saldo crece más rápido que con el interés simple porque los intereses de cada periodo pasan a formar parte de la base del siguiente. Para trabajar hacia atrás desde una meta de ahorro, usa la [calculadora de objetivo de ahorro](/savings-goal-calculator).",
          ],
        },
        {
          heading: "Fórmula del interés compuesto",
          paragraphs: [
            "La proyección usa `A = P × (1 + r/m)^(m×t)`, donde `P` es la inversión inicial, `r` es el tipo nominal anual, `m` es el número de periodos de capitalización por año y `t` es la duración en años.",
            "La frecuencia de capitalización elegida define un factor mensual equivalente `g = (1 + r/m)^(m/12)`. Los intereses se acumulan mensualmente a `i = g − 1`, de modo que los aportes mensuales y las filas anuales usan el mismo tipo. Es una convención de proyección, no un extracto bancario ni un modelo exacto de la fecha de abono de intereses.",
          ],
        },
        {
          heading: "Aportes y momento del aporte",
          paragraphs: [
            "Los aportes mensuales usan la fórmula del valor futuro de una anualidad ordinaria: `FV = C × ((g^N − 1) ÷ i)`. Con aportes al inicio de cada mes, cada aporte gana un mes adicional de crecimiento, así que el resultado se multiplica por `g`.",
            "El valor predeterminado es el final de mes. Si no introduces ningún aporte, el resultado es una proyección de solo capital inicial.",
          ],
        },
        {
          heading: "Frecuencia de capitalización",
          paragraphs: [
            "La capitalización anual, semestral, trimestral, mensual y diaria usa `m = 1, 2, 4, 12 y 365`. Para un mismo tipo nominal, una frecuencia más alta produce un rendimiento anual efectivo ligeramente mayor. La capitalización diaria usa un año fijo de 365 días; los años bisiestos se ignoran intencionadamente.",
            "Los periodos parciales se expresan en meses enteros. La tabla anual agrupa 12 meses cada vez y la última fila puede cubrir menos de 12 meses.",
          ],
        },
        {
          heading: "Supuestos y límites",
          items: [
            "El tipo anual es nominal, fijo durante toda la duración y se capitaliza con la frecuencia elegida.",
            "Los aportes son solo mensuales y se realizan al inicio o al final de cada mes. No se modelan retiradas, aumentos de aporte, aportes impagados, comisiones, impuestos, seguros ni inflación.",
            "La calculadora es neutral respecto a la moneda. No convierte divisas ni añade símbolos de moneda.",
            "Los resultados usan precisión completa internamente y solo se redondean a dos decimales para mostrarlos, así que los componentes mostrados pueden diferir del total exacto en un pequeño ajuste de redondeo.",
            "La duración debe resolverse en un número entero de meses entre 1 y 1.200 (100 años).",
          ],
        },
        {
          heading: "Privacidad",
          paragraphs: [
            "Todo se calcula en tu navegador. Los valores de la inversión y la tabla de crecimiento nunca se suben, se guardan en el almacenamiento del navegador ni se envían a un servicio de terceros.",
          ],
        },
      ],
    },
    savingsGoal: {
      title: "Calculadora de objetivo de ahorro — AppKitX",
      metaDescription:
        "Calculadora de objetivo de ahorro gratis: calcula cuánto necesitas ahorrar cada mes para alcanzar una meta, con intereses opcionales y un plan anual.",
      name: "Calculadora de objetivo de ahorro",
      description:
        "Calcula el ahorro mensual necesario para alcanzar un objetivo financiero, con intereses opcionales y un plan anual.",
      cardDescription: "Ahorro mensual necesario para alcanzar un objetivo.",
      keywords: [
        "calculadora de objetivo de ahorro",
        "meta de ahorro",
        "calculadora de ahorro mensual",
        "cuánto ahorrar al mes",
        "plan de ahorro",
        "alcanzar meta de ahorro",
        "objetivo de ahorro",
        "ahorro mensual",
        "ahorro objetivo",
        "ahorro mensual necesario",
      ],
      targetLabel: "Objetivo de ahorro",
      targetHint:
        "El importe que quieres alcanzar, en cualquier moneda. No se aplica conversión de divisas.",
      currentLabel: "Ahorros actuales",
      currentHint:
        "Lo que ya tienes reservado. Déjalo vacío si empiezas desde cero.",
      rateLabel: "Tipo de interés anual (%)",
      rateHint:
        "El tipo nominal anual. Déjalo vacío o escribe 0 si tus ahorros no generan intereses.",
      durationLabel: "Plazo del objetivo",
      durationHint:
        "Cuánto tiempo tienes para alcanzar el objetivo. Debe resolverse en un número entero de meses entre 1 y 1.200.",
      durationUnitLabel: "Unidad del plazo",
      durationUnits: {
        years: "Años",
        months: "Meses",
      },
      frequencyLabel: "Frecuencia de capitalización",
      frequencyHint:
        "Con qué frecuencia se capitalizan los intereses. La capitalización diaria usa un año de 365 días.",
      frequencies: {
        annual: "Anual",
        semiannual: "Semestral",
        quarterly: "Trimestral",
        monthly: "Mensual",
        daily: "Diaria",
      },
      timingLabel: "Aportar al inicio de cada mes",
      timingHint: "Desactivado: los aportes se añaden al final de cada mes.",
      requiredMonthlyLabel: "Ahorro mensual necesario",
      targetResultLabel: "Importe objetivo",
      currentResultLabel: "Ahorros actuales",
      contributionsLabel: "Aportes totales",
      interestLabel: "Intereses generados",
      finalLabel: "Ahorro final proyectado",
      remainingLabel: "Importe restante",
      progressLabel: "Progreso del ahorro",
      successAlreadyReached: "Tus ahorros actuales ya alcanzan este objetivo.",
      successInterestOnly:
        "No se requiere ahorro mensual: tus ahorros actuales alcanzarán el objetivo solo con los intereses.",
      growthHeading: "Plan de ahorro anual",
      growthHint:
        "Cada fila cubre 12 meses; la última fila puede cubrir un año parcial.",
      growthEmpty: "Calcula un plan de ahorro para ver el desglose anual.",
      growthScrollLabel: "Tabla desplazable del plan de ahorro anual",
      tableCaption: "Plan de ahorro anual",
      tableHeaders: {
        year: "Año",
        openingBalance: "Saldo inicial",
        contributions: "Aportes",
        interest: "Intereses generados",
        closingBalance: "Saldo final",
        progress: "Progreso",
      },
      yearLabel: "Año {year}",
      partialYearLabel: "Año {year} ({duration})",
      monthSingular: "mes",
      monthPlural: "meses",
      copySummary: "Copiar resumen",
      copyText:
        "Objetivo de ahorro: {target}\nAhorros actuales: {current}\nTipo de interés anual: {rate} %\nCapitalización: {frequency}\nDuración: {duration}\nMomento del aporte: {timing}\nAhorro mensual necesario: {required}\nAportes totales: {contributions}\nIntereses generados: {interest}\nAhorro final proyectado: {final}",
      caption: "{amount} de objetivo en {duration}.",
      formulas: {
        template: "C = (FV − P × g^N) × i ÷ (g^N − 1)",
        describe:
          "{rate} % nominal = {monthlyRate} % al mes tras la capitalización.",
      },
      timingValues: {
        end: "Final de mes",
        beginning: "Inicio de mes",
      },
      errors: {
        target: "Escribe un objetivo de ahorro mayor que cero.",
        current: "Escribe ahorros actuales de 0 o más.",
        rate: "Escribe un tipo de interés de 0 o más.",
        duration: "Escribe un plazo de entre 1 y 1.200 meses enteros.",
        fractionalDuration:
          "El plazo debe resolverse en un número entero de meses.",
        frequency: "Elige una frecuencia de capitalización admitida.",
        timing: "Elige un momento de aporte admitido.",
        overflow:
          "El resultado está fuera del rango numérico admitido. Prueba con valores más pequeños.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Introduce tu objetivo de ahorro, los ahorros actuales, el tipo nominal anual, el plazo del objetivo y la frecuencia de capitalización. Indica si los ahorros mensuales se añaden al inicio o al final de cada mes y pulsa Calcular. La calculadora muestra el ahorro mensual necesario, el saldo final proyectado y un plan año a año.",
            "Todo se ejecuta en tu navegador. Al cambiar cualquier dato se borra el resultado anterior para que las cifras en pantalla siempre correspondan a los valores actuales. Si el objetivo es la jubilación, la [calculadora de jubilación](/retirement-calculator) añade edades e inflación.",
          ],
        },
        {
          heading: "Cómo se calcula el ahorro mensual necesario",
          paragraphs: [
            "El objetivo se reduce con el valor futuro de tus ahorros actuales, `FV_initial = P × g^N`. El resto se divide entre el factor de valor futuro de una anualidad mensual. Los aportes al final del mes usan `((g^N − 1) ÷ i)`; los aportes al inicio del mes usan el mismo factor multiplicado por `g`.",
            "Cuando el tipo de interés es cero, el importe necesario es simplemente `(FV − P) ÷ N`.",
            "Si tus ahorros actuales ya alcanzan el objetivo, el ahorro mensual necesario es cero. Si se prevé que lo alcancen solo con intereses, no se requiere ahorro mensual y el plan anual se sigue mostrando.",
          ],
        },
        {
          heading: "Intereses, capitalización y momento del aporte",
          paragraphs: [
            "La frecuencia de capitalización elegida define un factor mensual equivalente `g = (1 + r/m)^(m/12)`. Los intereses se acumulan mensualmente a `i = g − 1`, igual que en la [calculadora de interés compuesto](/compound-interest-calculator). La capitalización diaria usa un año fijo de 365 días; los años bisiestos se ignoran.",
            "Los aportes al inicio del mes generan intereses en el mismo mes. Los aportes al final del mes empiezan a generar intereses en el mes siguiente.",
          ],
        },
        {
          heading: "Redondeo y alcance del objetivo",
          paragraphs: [
            "El ahorro mensual necesario se redondea hacia arriba al siguiente céntimo. Después se reconstruye el plan anual con ese importe redondeado, de modo que el saldo final proyectado alcanza o supera ligeramente el objetivo. Nunca se queda corto por el redondeo.",
            "Un saldo proyectado por encima del objetivo es un pequeño excedente del redondeo, no un error.",
          ],
        },
        {
          heading: "Supuestos y límites",
          items: [
            "El tipo anual es nominal, fijo durante todo el plazo y se capitaliza con la frecuencia elegida.",
            "Los ahorros son solo mensuales y se realizan al inicio o al final de cada mes. No se modelan retiradas, ahorros impagados, aumentos de aporte, comisiones, impuestos, seguros ni inflación.",
            "La calculadora es neutral respecto a la moneda. No convierte divisas ni añade símbolos de moneda.",
            "Los resultados usan precisión completa internamente. El dinero se muestra con dos decimales, así que las filas anuales pueden diferir de los totales exactos en un pequeño ajuste de redondeo.",
            "El plazo debe resolverse en un número entero de meses entre 1 y 1.200 (100 años).",
          ],
        },
        {
          heading: "Privacidad",
          paragraphs: [
            "Todo se calcula en tu navegador. Tu objetivo de ahorro, tus ahorros actuales y el plan anual nunca se suben, se guardan en el almacenamiento del navegador ni se envían a un servicio de terceros.",
          ],
        },
      ],
    },
    retirementCalculator: {
      title: "Calculadora de jubilación — AppKitX",
      metaDescription:
        "Calculadora de jubilación gratis: proyecta tu capital para la jubilación a partir de tus ahorros y aportes mensuales, o calcula el ahorro mensual necesario para alcanzar un objetivo.",
      name: "Calculadora de jubilación",
      description:
        "Proyecta tu capital para la jubilación con tus ahorros actuales y aportes mensuales, o calcula el ahorro mensual necesario para alcanzar un objetivo.",
      cardDescription:
        "Capital proyectado para la jubilación y ahorro mensual necesario.",
      keywords: [
        "calculadora de jubilación",
        "calculadora de retiro",
        "retiro",
        "capital para la jubilación",
        "ahorro para la jubilación",
        "cuánto ahorrar para la jubilación",
        "proyección de jubilación",
        "ahorro mensual para la jubilación",
        "capital objetivo",
        "planificación de la jubilación",
        "ahorro necesario para la jubilación",
        "calculadora de jubilación por edad",
      ],
      modeLegend: "Modo de cálculo",
      modes: {
        projection: {
          optionLabel: "Capital proyectado",
          hint: "Estima el capital que podrías acumular hasta la jubilación.",
        },
        required: {
          optionLabel: "Ahorro mensual necesario",
          hint: "Calcula el importe mensual necesario para alcanzar un capital objetivo.",
        },
      },
      currentAgeLabel: "Edad actual",
      currentAgeHint: "Tu edad hoy en años enteros, entre 18 y 99.",
      retirementAgeLabel: "Edad de jubilación",
      retirementAgeHint:
        "La edad a la que prevés dejar de ahorrar para la jubilación, en años enteros. Debe ser posterior a tu edad actual.",
      currentSavingsLabel: "Ahorros actuales para la jubilación",
      currentSavingsHint:
        "Lo que ya tienes reservado para la jubilación, en cualquier moneda. Déjalo vacío si empiezas desde cero.",
      contributionLabel: "Aporte mensual",
      contributionHint:
        "El importe que añades cada mes, en cualquier moneda. Déjalo vacío si no aportas cada mes.",
      targetLabel: "Capital objetivo para la jubilación",
      targetHint:
        "El importe nominal que quieres alcanzar al jubilarte, en cualquier moneda. No se aplica conversión de divisas.",
      rateLabel: "Rentabilidad anual esperada (%)",
      rateHint:
        "Una rentabilidad nominal anual que asumes, no un tipo garantizado. Déjalo vacío o escribe 0 para no suponer crecimiento.",
      inflationLabel: "Inflación anual esperada (%)",
      inflationHint:
        "Opcional. Añade una estimación ajustada por inflación en dinero de hoy; la proyección nominal no cambia. Déjalo vacío para omitirla.",
      assumptionsHeading: "Supuestos",
      frequencyLabel: "Frecuencia de capitalización",
      frequencyHint:
        "Con qué frecuencia se capitaliza la rentabilidad. La capitalización diaria usa un año de 365 días.",
      frequencies: {
        annual: "Anual",
        semiannual: "Semestral",
        quarterly: "Trimestral",
        monthly: "Mensual",
        daily: "Diaria",
      },
      timingLabel: "Aportar al inicio de cada mes",
      timingHint: "Desactivado: los aportes se añaden al final de cada mes.",
      projectedCorpusLabel: "Capital proyectado para la jubilación",
      requiredMonthlyLabel: "Ahorro mensual necesario",
      targetResultLabel: "Capital objetivo nominal",
      currentResultLabel: "Ahorros actuales para la jubilación",
      contributionsLabel: "Aportes futuros totales",
      investedLabel: "Total invertido",
      interestLabel: "Crecimiento proyectado de la inversión",
      projectedResultLabel: "Capital proyectado al jubilarte",
      realValueLabel: "Valor ajustado por inflación",
      realTargetLabel: "Objetivo ajustado por inflación",
      yearsLabel: "Años hasta la jubilación",
      yearsValue: "{count} años",
      yearValue: "{count} año",
      successAlreadyCovered:
        "Tus ahorros actuales para la jubilación ya alcanzan el objetivo. No se requiere aporte mensual con estos supuestos.",
      successInterestOnly:
        "No se requiere aporte mensual: tus ahorros actuales alcanzarán el objetivo solo con el crecimiento.",
      growthHeading: "Proyección anual de la jubilación",
      growthHint:
        "Cada fila cubre 12 meses y muestra la edad alcanzada al final de ese año. Los valores son nominales.",
      growthEmpty: "Calcula una proyección para ver el desglose anual.",
      growthScrollLabel:
        "Tabla desplazable de la proyección anual de la jubilación",
      tableCaption: "Proyección anual de la jubilación",
      tableHeaders: {
        age: "Edad",
        year: "Año",
        openingBalance: "Saldo inicial",
        contributions: "Aportes",
        interest: "Crecimiento de la inversión",
        closingBalance: "Saldo final",
      },
      ageLabel: "Edad {age}",
      copySummary: "Copiar resumen",
      copyTextProjection:
        "Proyección de jubilación\nEdad actual: {currentAge}\nEdad de jubilación: {retirementAge}\nAhorros actuales para la jubilación: {current}\nAporte mensual: {contribution}\nRentabilidad anual esperada: {rate} %\nCapitalización: {frequency}\nMomento del aporte: {timing}\nAños hasta la jubilación: {duration}\nCapital proyectado para la jubilación: {corpus}\nTotal invertido: {invested}\nCrecimiento proyectado de la inversión: {growth}",
      copyTextRequired:
        "Plan de ahorro para la jubilación\nEdad actual: {currentAge}\nEdad de jubilación: {retirementAge}\nAhorros actuales para la jubilación: {current}\nCapital objetivo nominal: {target}\nRentabilidad anual esperada: {rate} %\nCapitalización: {frequency}\nMomento del aporte: {timing}\nAños hasta la jubilación: {duration}\nAhorro mensual necesario: {required}\nAportes futuros totales: {contributions}\nTotal invertido: {invested}\nCrecimiento proyectado de la inversión: {growth}\nCapital proyectado al jubilarte: {corpus}",
      copyRealLine: "Valor ajustado por inflación: {value}",
      copyRealTargetLine: "Objetivo ajustado por inflación: {value}",
      captionProjection: "Capital proyectado de {corpus} a los {age} años.",
      captionRequired:
        "{required} al mes para alcanzar {target} a los {age} años.",
      formulas: {
        projection: {
          template: "FV = P × g^N + C × ((g^N − 1) ÷ i) × k",
          describe:
            "{rate} % nominal = {monthlyRate} % al mes tras la capitalización.",
        },
        required: {
          template: "C = (T − P × g^N) × i ÷ ((g^N − 1) × k)",
          describe:
            "{rate} % nominal = {monthlyRate} % al mes tras la capitalización.",
        },
      },
      timingValues: {
        end: "Final de mes",
        beginning: "Inicio de mes",
      },
      errors: {
        currentAge: "Escribe una edad actual entre 18 y 99.",
        retirementAge: "Escribe una edad de jubilación entre 19 y 100.",
        retirementOrder:
          "La edad de jubilación debe ser posterior a la edad actual.",
        savings: "Escribe ahorros actuales para la jubilación de 0 o más.",
        contribution: "Escribe un aporte mensual de 0 o más.",
        target:
          "Escribe un capital objetivo para la jubilación mayor que cero.",
        rate: "Escribe una rentabilidad anual esperada de 0 o más.",
        inflation: "Escribe una inflación anual esperada de 0 o más.",
        frequency: "Elige una frecuencia de capitalización admitida.",
        timing: "Elige un momento de aporte admitido.",
        noInvestment:
          "Escribe ahorros actuales para la jubilación o un aporte mensual mayor que cero.",
        overflow:
          "El resultado está fuera del rango numérico admitido. Prueba con valores más pequeños.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Introduce tu edad actual, la edad de jubilación y tus ahorros actuales para la jubilación. En el modo de capital proyectado, añade un aporte mensual y observa cuánto podrías acumular hasta la jubilación. En el modo de ahorro mensual necesario, escribe un capital objetivo nominal y observa el importe mensual necesario para alcanzarlo.",
            "Todo se ejecuta en tu navegador. Al cambiar cualquier dato se borra el resultado anterior para que las cifras en pantalla siempre correspondan a los valores actuales. Para un objetivo a más corto plazo, usa la [calculadora de objetivo de ahorro](/savings-goal-calculator).",
          ],
        },
        {
          heading: "Capital proyectado y ahorro mensual necesario",
          paragraphs: [
            "El horizonte es el número entero de años entre tu edad actual y la edad de jubilación, convertido a meses: `N = (retirementAge − currentAge) × 12`. Tus ahorros actuales crecen durante todo el horizonte: `FV_existing = P × g^N`.",
            "En el modo de capital proyectado, el capital es `FV = P × g^N + C × ((g^N − 1) ÷ i) × k`, donde `C` es el aporte mensual y `k` vale 1 para aportes al final del mes o `g` para aportes al inicio del mes.",
            "En el modo de ahorro mensual necesario, el objetivo se reduce con el valor futuro de los ahorros actuales y se divide entre el mismo factor de anualidad: `C = (T − P × g^N) × i ÷ ((g^N − 1) × k)`. Cuando la rentabilidad es cero, el importe necesario es simplemente `(T − P) ÷ N`.",
          ],
        },
        {
          heading: "Rentabilidad, capitalización y momento del aporte",
          paragraphs: [
            "La frecuencia de capitalización elegida define un factor mensual equivalente `g = (1 + r/m)^(m/12)`. Los intereses se acumulan mensualmente a `i = g − 1`, igual que en la [calculadora de interés compuesto](/compound-interest-calculator). La capitalización diaria usa un año fijo de 365 días; los años bisiestos se ignoran.",
            "Los aportes al inicio del mes generan crecimiento en el mismo mes. Los aportes al final del mes empiezan a generarlo en el mes siguiente.",
          ],
        },
        {
          heading: "Valores ajustados por inflación",
          paragraphs: [
            "Los valores ajustados por inflación son estimaciones del poder de compra de hoy. La proyección nominal se calcula por separado.",
            "Introducir una inflación no cambia la rentabilidad nominal, la proyección nominal ni el objetivo. Solo añade `nominal ÷ (1 + inflación)^años` como segunda vista. La tabla anual sigue siendo nominal.",
            "El capital objetivo es siempre nominal. El objetivo ajustado por inflación muestra cuánto vale ese importe nominal en dinero de hoy, no un objetivo que cambie automáticamente.",
          ],
        },
        {
          heading: "Supuestos y límites",
          items: [
            "La rentabilidad anual esperada es un supuesto nominal que introduces. No es una garantía, una previsión ni asesoramiento financiero personalizado.",
            "Los aportes son solo mensuales y constantes durante todo el horizonte. No se modelan aumentos anuales del aporte, retiradas, aportes impagados, comisiones, impuestos, seguros, pensiones, prestaciones públicas ni gastos sanitarios.",
            "Las edades son años enteros. El horizonte de proyección va de 1 a 82 años (12 a 984 meses).",
            "El ahorro mensual necesario se redondea hacia arriba al siguiente céntimo y la proyección se reconstruye con ese importe, de modo que el saldo final alcanza o supera ligeramente el objetivo.",
            "La calculadora es neutral respecto a la moneda. No convierte divisas ni añade símbolos de moneda.",
            "Los resultados usan precisión completa internamente. El dinero se muestra con dos decimales, así que las filas anuales pueden diferir de los totales exactos en un pequeño ajuste de redondeo.",
          ],
        },
        {
          heading: "Privacidad",
          paragraphs: [
            "Todo se calcula en tu navegador. Tus edades, ahorros, aportes y proyección anual nunca se suben, se guardan en el almacenamiento del navegador ni se envían a un servicio de terceros.",
          ],
        },
      ],
    },
    scientificCalculator: {
      title: "Calculadora científica — AppKitX",
      metaDescription:
        "Calculadora científica gratis: evalúa expresiones con paréntesis, potencias, raíces, logaritmos, trigonometría y constantes, en grados o radianes.",
      name: "Calculadora científica",
      description:
        "Evalúa expresiones científicas con paréntesis, potencias, raíces, logaritmos, trigonometría y constantes, en grados o radianes.",
      cardDescription: "Expresiones, trigonometría, logaritmos y constantes.",
      keywords: [
        "calculadora científica",
        "científica",
        "trigonometría",
        "seno",
        "coseno",
        "tangente",
        "logaritmo",
        "factorial",
        "potencia",
        "raíz",
        "paréntesis",
        "grados",
        "radianes",
        "calculadora matemática",
      ],
      angleModeLegend: "Modo angular",
      angleModes: {
        degrees: "Grados",
        radians: "Radianes",
      },
      angleModeHint:
        "Las funciones trigonométricas y los resultados inversos usan el modo angular seleccionado.",
      expressionLabel: "Expresión",
      expressionHint:
        "Usa + − × ÷, paréntesis, funciones y constantes. El porcentaje es posfijo: 50 % = 0,5. ± cambia el signo de toda la expresión.",
      expressionPlaceholder: "p. ej. sin(30) + 2^3",
      keypadLabel: "Teclado de la calculadora",
      functionKeys: {
        sin: { label: "sin", ariaLabel: "Seno" },
        cos: { label: "cos", ariaLabel: "Coseno" },
        tan: { label: "tan", ariaLabel: "Tangente" },
        asin: { label: "sin⁻¹", ariaLabel: "Seno inverso" },
        acos: { label: "cos⁻¹", ariaLabel: "Coseno inverso" },
        atan: { label: "tan⁻¹", ariaLabel: "Tangente inversa" },
        sinh: { label: "sinh", ariaLabel: "Seno hiperbólico" },
        cosh: { label: "cosh", ariaLabel: "Coseno hiperbólico" },
        tanh: { label: "tanh", ariaLabel: "Tangente hiperbólica" },
        ln: { label: "ln", ariaLabel: "Logaritmo natural" },
        log: { label: "log", ariaLabel: "Logaritmo en base 10" },
        exp: { label: "eˣ", ariaLabel: "Exponencial" },
        sqrt: { label: "√", ariaLabel: "Raíz cuadrada" },
        cbrt: { label: "∛", ariaLabel: "Raíz cúbica" },
        root: { label: "ⁿ√", ariaLabel: "Raíz n-ésima" },
        abs: { label: "|x|", ariaLabel: "Valor absoluto" },
        reciprocal: { label: "1/x", ariaLabel: "Recíproco" },
        square: { label: "x²", ariaLabel: "Cuadrado" },
        cube: { label: "x³", ariaLabel: "Cubo" },
        power: { label: "xʸ", ariaLabel: "Potencia" },
        factorial: { label: "n!", ariaLabel: "Factorial" },
        percent: { label: "%", ariaLabel: "Porcentaje" },
        pi: { label: "π", ariaLabel: "Pi" },
        e: { label: "e", ariaLabel: "Número de Euler" },
      },
      controlKeys: {
        add: { label: "+", ariaLabel: "Sumar" },
        subtract: { label: "−", ariaLabel: "Restar" },
        multiply: { label: "×", ariaLabel: "Multiplicar" },
        divide: { label: "÷", ariaLabel: "Dividir" },
        openParenthesis: { label: "(", ariaLabel: "Abrir paréntesis" },
        closeParenthesis: { label: ")", ariaLabel: "Cerrar paréntesis" },
        comma: { label: ",", ariaLabel: "Coma" },
        decimal: { label: ".", ariaLabel: "Punto decimal" },
        sign: { label: "±", ariaLabel: "Cambiar signo" },
        clear: { label: "C", ariaLabel: "Borrar todo" },
        backspace: { label: "⌫", ariaLabel: "Retroceso" },
        equals: { label: "=", ariaLabel: "Igual" },
      },
      resultCaption: "{expression} = {result}",
      historyHeading: "Historial",
      historyHint:
        "Hasta 20 cálculos, guardados solo en esta sesión del navegador.",
      historyEmpty: "Aún no hay cálculos.",
      historyResultLabel: "Resultado",
      useExpression: "Usar expresión",
      useResult: "Usar resultado",
      keyboardHelp:
        "Escribe una expresión, pulsa Intro para calcular y Esc para borrar.",
      errors: {
        empty: "Introduce una expresión.",
        invalid: "Revisa la expresión e inténtalo de nuevo.",
        limits: "La expresión es demasiado larga o tiene demasiados niveles.",
        "division-by-zero": "La división por cero no está definida.",
        domain: "Esta operación no está definida para esos valores.",
        overflow: "El resultado está fuera del rango numérico admitido.",
        "factorial-range":
          "El factorial solo está definido para números enteros de 0 a 170.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Escribe una expresión o usa el teclado. La calculadora respeta la precedencia habitual: primero los paréntesis, después las potencias, luego la multiplicación y la división, y por último la suma y la resta.",
            "Pulsa Igual o Intro para evaluar. Los cálculos correctos se añaden a un historial que dura solo esta sesión del navegador, y cualquier resultado guardado se puede reutilizar en una expresión nueva.",
          ],
        },
        {
          heading: "Operaciones científicas y modo angular",
          paragraphs: [
            "Usa potencias con `^`, raíces con `sqrt`, `cbrt` o `root(n, x)`, y funciones como `sin`, `ln`, `abs` y `exp`. El factorial usa el posfijo `!`; el porcentaje también es posfijo, así que `50%` significa 0,5.",
            "La entrada trigonométrica y la salida trigonométrica inversa siguen el modo angular seleccionado. Las funciones hiperbólicas no dependen del modo angular.",
          ],
        },
        {
          heading: "Precisión y límites",
          paragraphs: [
            "Los cálculos usan la precisión completa de coma flotante. Los resultados mostrados se redondean a 12 dígitos significativos y pasan a notación científica para valores muy grandes o muy pequeños; el historial reutiliza 15 dígitos significativos.",
            "El factorial se limita a números enteros de 0 a 170. Las expresiones se limitan a 500 caracteres y 32 niveles de anidamiento. La división por cero, los dominios no válidos y los resultados no finitos se rechazan con un mensaje en línea.",
          ],
        },
        {
          heading: "Historial y teclado",
          paragraphs: [
            "El historial se guarda en memoria solo mientras dura esta página. Reutiliza una expresión guardada para editarla o inserta su resultado en un cálculo nuevo.",
            "El campo de expresión acepta entrada de teclado: Intro evalúa, Esc borra y Retroceso edita como de costumbre.",
          ],
        },
        {
          heading: "Privacidad",
          paragraphs: [
            "Todo se calcula en tu navegador. Las expresiones y el historial nunca se suben, se guardan en el almacenamiento del navegador ni se envían a un servicio de terceros.",
          ],
        },
      ],
    },
    bmiCalculator: {
      title: "Calculadora de IMC — AppKitX",
      metaDescription:
        "Calculadora de IMC para adultos gratis, en sistema métrico e imperial: introduce peso y altura para ver el IMC, la categoría y una explicación clara. Sin registro.",
      name: "Calculadora de IMC",
      description:
        "Calcula el IMC de adultos a partir de medidas métricas o imperiales, con una categoría clara y una explicación de cribado.",
      cardDescription:
        "Calcula el IMC de adultos con medidas métricas o imperiales.",
      keywords: [
        "imc",
        "calculadora de imc",
        "índice de masa corporal",
        "peso saludable",
        "bajo peso",
        "sobrepeso",
        "obesidad",
        "imc adulto",
        "métrico",
        "imperial",
      ],
      unitLegend: "Unidades",
      units: {
        metric: "Métrico",
        imperial: "Imperial",
      },
      unitHint:
        "Cambiar de unidades convierte las medidas actuales cuando están completas.",
      unitConverted:
        "Medidas convertidas a las unidades seleccionadas. Pulsa Calcular para actualizar el resultado.",
      unitReset:
        "Unidades cambiadas. Introduce las medidas en las nuevas unidades.",
      metricWeightLabel: "Peso (kg)",
      metricHeightLabel: "Altura (cm)",
      imperialWeightLabel: "Peso (lb)",
      feetLabel: "Pies (ft)",
      inchesLabel: "Pulgadas (in)",
      metricWeightPlaceholder: "70",
      metricHeightPlaceholder: "175",
      imperialWeightPlaceholder: "154",
      feetPlaceholder: "5",
      inchesPlaceholder: "9",
      inputHint:
        "Se permiten decimales. El cálculo usa precisión completa y solo redondea el IMC mostrado.",
      imperialHint:
        "Las pulgadas deben estar entre 0 y 11; los pies deben ser un número entero.",
      calculate: "Calcular IMC",
      reset: "Limpiar",
      resultLabel: "Resultado",
      resultUnit: "IMC",
      emptyTitle: "Aún no hay resultado",
      emptyHint: "Introduce tus medidas y calcula para ver el IMC.",
      categories: {
        underweight: {
          label: "Bajo peso",
          explanation:
            "Por debajo del intervalo de cribado para adultos. El IMC por sí solo no explica la causa.",
        },
        healthy: {
          label: "Peso saludable",
          explanation: "Dentro del intervalo de cribado para adultos.",
        },
        overweight: {
          label: "Sobrepeso",
          explanation:
            "Por encima del intervalo de cribado para adultos. El IMC no distingue entre músculo y grasa.",
        },
        obesity: {
          label: "Obesidad",
          explanation:
            "Dentro del intervalo de obesidad del cribado. Un profesional sanitario puede valorar qué significa en su contexto.",
        },
      },
      disclaimerTitle:
        "El IMC es una herramienta de cribado, no un diagnóstico.",
      disclaimerBody:
        "El IMC no mide directamente la grasa corporal ni distingue entre grasa y músculo. Puede ser menos adecuado para deportistas, personas mayores y otros grupos, y estas categorías para adultos no se aplican a niños ni adolescentes, que necesitan percentiles específicos por edad y sexo. No uses el IMC por sí solo para tomar decisiones médicas.",
      errors: {
        weightRequired: "Introduce tu peso.",
        weightInvalid: "Introduce un peso válido.",
        weightRangeMetric: "Introduce un peso entre 20 y 400 kg.",
        weightRangeImperial: "Introduce un peso entre 44 y 882 lb.",
        heightRequired: "Introduce tu altura.",
        heightInvalid: "Introduce una altura válida.",
        heightRangeMetric: "Introduce una altura entre 100 y 250 cm.",
        feetRequired: "Introduce los pies de tu altura.",
        feetInvalid: "Introduce los pies como un número entero.",
        inchesRequired: "Introduce las pulgadas de tu altura.",
        inchesInvalid: "Introduce un número de pulgadas válido.",
        inchesRange: "Las pulgadas deben estar entre 0 y 11.",
        heightRangeImperial:
          "Introduce una altura entre 3 pies 3 pulgadas y 8 pies 2 pulgadas aproximadamente.",
        invalidNumber: "Introduce un número válido.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Elige unidades métricas o imperiales, introduce tu peso y tu altura y pulsa Calcular IMC. El resultado muestra el IMC con un decimal y la categoría de cribado para adultos.",
            "El sistema métrico usa `IMC = peso (kg) / altura (m)²`; el imperial usa `IMC = 703 × peso (lb) / altura (in)²`. La categoría se calcula con el IMC sin redondear, así que un valor que se muestra como 25,0 sigue clasificándose por su valor exacto.",
          ],
        },
        {
          heading: "Qué significa el resultado",
          paragraphs: ["Las categorías estándar para adultos son:"],
          items: [
            "Menos de 18,5: bajo peso.",
            "De 18,5 a menos de 25: peso saludable.",
            "De 25 a menos de 30: sobrepeso.",
            "30 o más: obesidad.",
          ],
        },
        {
          heading: "Unidades métricas e imperiales",
          paragraphs: [
            "Al cambiar de unidades se convierten las medidas completas con 1 kg = 2,20462 lb, 1 in = 2,54 cm y 12 in = 1 ft. El resultado se borra para que confirmes los valores convertidos antes de volver a calcular.",
            "Si los campos actuales están incompletos o no son válidos, el cambio de unidades borra los campos y pide introducir las medidas en las unidades seleccionadas. Para otras conversiones, usa el [conversor de unidades](/unit-converter).",
          ],
        },
        {
          heading: "Información de salud y limitaciones",
          paragraphs: [
            "El IMC es una medida de cribado, no un diagnóstico. No mide directamente la grasa corporal ni distingue entre grasa y músculo, por lo que puede ser menos adecuado para deportistas, personas mayores y otras poblaciones.",
            "Estas categorías para adultos no están pensadas para niños ni adolescentes; la valoración pediátrica requiere percentiles de IMC específicos por edad y sexo. El IMC por sí solo no debe usarse para tomar decisiones médicas.",
            "Esta calculadora no ofrece tratamiento, dietas ni recomendaciones médicas personalizadas.",
          ],
        },
        {
          heading: "Ejemplos",
          paragraphs: [
            "70 kg con 175 cm dan un IMC de 22,9, dentro de peso saludable.",
            "154 lb con 5 ft 9 in dan un IMC de 22,7, también dentro de peso saludable.",
            "86,6 kg con 170 cm dan un IMC sin redondear de 29,97; se muestra como 30,0 pero sigue en sobrepeso porque la clasificación usa el valor sin redondear.",
          ],
        },
      ],
    },
    attendanceCalculator: {
      title: "Calculadora de porcentaje de asistencia — AppKitX",
      metaDescription:
        "Calculadora gratuita de asistencia: introduce las clases asistidas e impartidas para ver tu porcentaje, cuántas clases puedes faltar con un 75 % y cuántas necesitas para llegar al objetivo.",
      name: "Calculadora de porcentaje de asistencia",
      description:
        "Comprueba tu porcentaje de asistencia, cuántas clases puedes faltar y cuántas necesitas para llegar al objetivo.",
      cardDescription:
        "Porcentaje de asistencia, clases que puedes faltar y clases para recuperar.",
      keywords: [
        "asistencia",
        "calculadora de asistencia",
        "porcentaje de asistencia",
        "faltar a clases",
        "75 de asistencia",
        "clases asistidas",
        "asistencia universidad",
        "cuántas clases puedo faltar",
      ],
      attendedLabel: "Clases asistidas",
      attendedHint: "Clases a las que has asistido hasta ahora.",
      totalLabel: "Clases impartidas",
      totalHint:
        "Total de clases impartidas hasta ahora, incluidas las que faltaste.",
      targetLabel: "Asistencia requerida (%)",
      targetHint:
        "La mayoría de las universidades exigen un 75 %. Comprueba la norma de tu institución.",
      targetPlaceholder: "75",
      currentLabel: "Asistencia actual",
      canMissLabel: "Clases que puedes faltar",
      mustAttendLabel: "Clases para llegar al objetivo",
      unreachableValue: "No es posible",
      summaryCanMiss:
        "Estás por encima del objetivo del {target} %. Puedes faltar a {count} {classWord} más.",
      summaryNoMiss:
        "Estás en el objetivo del {target} % o por encima, pero no puedes faltar a ninguna clase más.",
      summaryRecover:
        "Estás por debajo del objetivo del {target} %. Asiste a {count} {classWord} seguidas para alcanzarlo.",
      summaryUnreachable:
        "Ya has faltado a una clase, así que el 100 % de asistencia ya no es alcanzable.",
      classOne: "clase",
      classMany: "clases",
      privacyTitle: "Calculado localmente",
      privacyBody:
        "Los recuentos y el objetivo se quedan en este navegador. Nada se sube ni se almacena.",
      errors: {
        attendedRequired: "Introduce las clases asistidas.",
        attendedInvalid: "Introduce un número entero de clases.",
        attendedRange: "Introduce un número de clases entre 0 y 10.000.",
        totalRequired: "Introduce las clases impartidas.",
        totalInvalid: "Introduce un número entero de clases.",
        totalRange: "Introduce un número de clases entre 1 y 10.000.",
        targetRequired: "Introduce la asistencia requerida.",
        targetInvalid: "Introduce un porcentaje válido.",
        targetRange: "Introduce un porcentaje entre 1 y 100.",
        attendedExceedsTotal:
          "Las clases asistidas no pueden superar las clases impartidas.",
      },
      sections: [
        {
          heading: "Cómo se calcula el porcentaje de asistencia",
          paragraphs: [
            "Asistencia = clases asistidas ÷ clases impartidas × 100. Si asististe a 38 de 50 clases, tu asistencia es `38 ÷ 50 = 76 %`.",
            "Solo cuentan las clases realmente impartidas. Las clases canceladas, los festivos y las clases futuras no entran en el denominador.",
          ],
        },
        {
          heading: "Cuántas clases puedes faltar",
          paragraphs: [
            "Asistir a una clase aumenta ambos números; faltar a una solo suma al total. Por eso un porcentaje alto puede no dejar margen para faltar.",
            "Con 9 de 10 y un objetivo del 75 %, puedes faltar a 2 clases: `9 ÷ 12 = 75 %`. Con el mismo 9 de 10 y un objetivo del 80 %, solo puedes faltar a 1.",
          ],
        },
        {
          heading: "Escenarios de asistencia resueltos",
          paragraphs: [
            "Todos estos ejemplos usan un objetivo del 75 %; introduce tus propios datos de asistencia y total para comprobar otro objetivo.",
          ],
          items: [
            "9 asistidas de 10: puedes faltar a 2 clases más, `9 ÷ 12 = 75 %`. Con un objetivo del 80 % solo puedes faltar a 1.",
            "3 asistidas de 4: puedes faltar a 0 clases; si faltas a la siguiente, `3 ÷ 5 = 60 %`.",
            "7 asistidas de 10: estás por debajo del objetivo y necesitas asistir a 2 clases seguidas, `9 ÷ 12 = 75 %`.",
            "0 asistidas de 10: necesitas asistir a 30 clases seguidas, `30 ÷ 40 = 75 %`.",
            "30 asistidas de 40: estás justo en `75 %` y puedes faltar a 0 clases; la siguiente falta da `30 ÷ 41 = 73,17 %`.",
            "24 asistidas de 30: tienes un `80 %` y puedes faltar a 2 clases, `24 ÷ 32 = 75 %`.",
          ],
        },
        {
          heading: "Volver al objetivo",
          paragraphs: [
            "Si estás por debajo del objetivo, cada clase futura a la que asistas suma uno a ambos números, así que el porcentaje sube poco a poco.",
            "Con 7 de 10 y un objetivo del 75 %, asistir a 2 clases seguidas da `9 ÷ 12 = 75 %`. Desde 0 de 10 necesitas 30 clases.",
          ],
        },
        {
          heading: "Por qué el objetivo suele ser el 75 %",
          paragraphs: [
            "Muchas universidades indias y CBSE exigen un 75 % de asistencia para presentarse a los exámenes. Algunas universidades piden un 80 % o un 85 %.",
            "Las bajas médicas, los permisos y la condonación dependen de normas que esta calculadora no conoce. Usa la cifra oficial antes de fiarte del resultado.",
          ],
        },
        {
          heading: "Lo que esta calculadora no hace",
          paragraphs: [
            "No controla la asistencia por asignatura, no pondera unas clases más que otras ni aplica reglas de redondeo o condonación.",
            "Si necesitas un porcentaje de notas, usa la [calculadora de porcentajes](/percentage-calculator). Para convertir un CGPA, usa la [calculadora de CGPA](/cgpa-calculator).",
            "Todo se ejecuta en tu navegador; los recuentos y el objetivo no se suben ni se almacenan.",
          ],
        },
      ],
    },
    marksCalculator: {
      title: "Calculadora de porcentaje de notas — AppKitX",
      metaDescription:
        "Calculadora gratuita de porcentaje de notas: convierte las notas de un examen en porcentaje con un total único o suma las notas y los máximos de cada asignatura.",
      name: "Calculadora de porcentaje de notas",
      description:
        "Convierte las notas de un examen en porcentaje con un total único o suma las notas de cada asignatura.",
      cardDescription:
        "Notas de examen a porcentaje, en total o por asignatura.",
      keywords: [
        "porcentaje de notas",
        "calculadora de porcentaje de notas",
        "notas a porcentaje",
        "porcentaje de calificaciones",
        "calcular porcentaje de notas",
        "6 asignaturas",
        "porcentaje por asignatura",
        "notas de examen",
        "notas obtenidas",
        "nota total",
      ],
      modeLegend: "Modo",
      overallOption: "Un total",
      subjectsOption: "Por asignatura",
      obtainedLabel: "Notas obtenidas",
      obtainedHint: "Puntos conseguidos sobre la nota máxima.",
      maxLabel: "Nota máxima",
      maxHint: "Total sobre el que se puntúa el examen o el curso.",
      subjectsHint:
        "Añade una fila por asignatura, hasta {count}. La nota máxima de cada una empieza en 100.",
      subjectLabel: "Asignatura {count}",
      subjectObtainedLabel: "Notas obtenidas",
      subjectMaxLabel: "Sobre",
      addSubject: "Añadir asignatura",
      removeSubject: "Quitar asignatura {count}",
      resultLabel: "Porcentaje",
      obtainedTotalLabel: "Notas obtenidas",
      maxTotalLabel: "Nota máxima",
      summary: "Has conseguido {obtained} de {max} puntos: {percentage} %.",
      privacyTitle: "Calculado localmente",
      privacyBody:
        "Las notas y los máximos se quedan en este navegador. Nada se sube ni se almacena.",
      errors: {
        obtainedRequired: "Introduce las notas obtenidas.",
        obtainedInvalid: "Introduce un número de notas válido.",
        obtainedRange: "Introduce notas entre 0 y 100.000.",
        maxRequired: "Introduce la nota máxima.",
        maxInvalid: "Introduce una nota máxima válida.",
        maxRange: "Introduce una nota máxima entre 1 y 100.000.",
        obtainedExceedsMax:
          "Las notas obtenidas no pueden superar la nota máxima.",
        subjectRequired: "Introduce las notas de al menos una asignatura.",
        tooManySubjects: "Usa 12 asignaturas o menos.",
      },
      sections: [
        {
          heading: "Cómo se calcula el porcentaje de notas",
          paragraphs: [
            "Porcentaje = notas obtenidas ÷ nota máxima × 100. Si conseguiste 380 de 500, el resultado es `380 ÷ 500 = 76 %`.",
            "Usa el modo de total único cuando el examen ya da una sola nota final. Usa el modo por asignatura cuando solo tienes las notas de cada asignatura.",
          ],
        },
        {
          heading: "Sumar las notas asignatura por asignatura",
          paragraphs: [
            "Cada fila tiene su propia nota máxima, así que un práctico de 30 puntos y una teoría de 70 pueden convivir con una asignatura de 100. La calculadora suma todas las notas y todos los máximos, y divide los dos totales.",
            "Seis asignaturas sobre 100 con 78, 85, 92, 67, 88 y 90 dan `500 ÷ 600 = 83,33 %`.",
          ],
        },
        {
          heading: "Ejemplos de porcentaje resueltos",
          items: [
            "Total único: `456 ÷ 500 × 100 = 91,2 %`.",
            "Seis asignaturas sobre 100: `78 + 85 + 92 + 67 + 88 + 90 = 500`; `500 ÷ 600 × 100 = 83,33 %`.",
            "Máximos distintos: un práctico de 26 sobre 30 y una teoría de 58 sobre 70 dan `84 ÷ 100 × 100 = 84 %`.",
            "Por asignatura con totales distintos: 45 de 50, 38 de 50 y 72 de 100 dan `155 ÷ 200 × 100 = 77,5 %`.",
            "Examen sobre 750: `612 ÷ 750 × 100 = 81,6 %`.",
          ],
        },
        {
          heading: "Porcentaje, percentil y CGPA",
          paragraphs: [
            "El porcentaje es la parte de la nota que has conseguido. El percentil compara tu puesto con el de otros candidatos, y el CGPA es una media de puntos de calificación, no un total de notas. Un mismo examen puede dar un percentil y un porcentaje muy distintos.",
            "Si ya tienes un CGPA, usa la [calculadora de CGPA a porcentaje](/cgpa-calculator). Para un porcentaje normal de una parte sobre el total, usa la [calculadora de porcentajes](/percentage-calculator).",
          ],
        },
        {
          heading: "Redondeo y normas del consejo",
          paragraphs: [
            "La calculadora divide los totales exactos y muestra dos decimales. Los consejos y las universidades pueden redondear al entero más cercano, quitar decimales o ponderar la evaluación interna antes de publicar la nota final.",
            "Introduce las notas tal como aparecen en tu boletín. Si tu institución aplica gracia, moderación o reglas de las mejores cinco, usa las notas ajustadas en lugar de las brutas.",
          ],
        },
        {
          heading: "Lo que esta calculadora no hace",
          paragraphs: [
            "No convierte notas en calificaciones, divisiones ni GPA, y no conoce las reglas de redondeo, moderación o ponderación de tu consejo. Tampoco controla la asistencia; para eso, usa la [calculadora de asistencia](/attendance-calculator).",
            "Todo se ejecuta en tu navegador; las notas y los máximos no se suben ni se almacenan.",
          ],
        },
      ],
    },
    cgpaCalculator: {
      title: "Calculadora de CGPA a porcentaje — AppKitX",
      metaDescription:
        "Calculadora gratuita de CGPA a porcentaje: convierte un CGPA de 10 puntos a porcentaje con el multiplicador 9,5 de CBSE o uno propio, y convierte un porcentaje de vuelta a CGPA.",
      name: "Calculadora de CGPA a porcentaje",
      description:
        "Convierte un CGPA a porcentaje y viceversa con el multiplicador 9,5 de CBSE o el que indique tu universidad.",
      cardDescription:
        "Convierte CGPA a porcentaje y viceversa con un multiplicador propio.",
      keywords: [
        "cgpa",
        "cgpa a porcentaje",
        "calculadora de cgpa",
        "porcentaje a cgpa",
        "cbse cgpa",
        "promedio de notas",
        "porcentaje de notas",
        "universidad",
      ],
      modeLegend: "Modo",
      modes: {
        "cgpa-to-percentage": {
          optionLabel: "CGPA → porcentaje",
          valueLabel: "CGPA",
          valueHint: "Tu promedio acumulado de notas, por ejemplo 8,2.",
        },
        "percentage-to-cgpa": {
          optionLabel: "Porcentaje → CGPA",
          valueLabel: "Porcentaje (%)",
          valueHint: "Tu porcentaje, por ejemplo 77,9.",
        },
      },
      multiplierLabel: "Multiplicador",
      multiplierHint:
        "CBSE usa 9,5. Muchas universidades usan 10. Introduce el multiplicador que indique tu institución.",
      multiplierPlaceholder: "9,5",
      unitPercentage: "%",
      unitCgpa: "CGPA",
      captionCgpaToPercentage:
        "{value} de CGPA con un multiplicador de {multiplier}.",
      captionPercentageToCgpa: "{value}% dividido entre {multiplier}.",
      formulas: {
        "cgpa-to-percentage": "CGPA × multiplicador",
        "percentage-to-cgpa": "Porcentaje ÷ multiplicador",
      },
      errors: {
        valueRequired: "Introduce un valor.",
        valueInvalid: "Introduce un número válido.",
        valueRange: "Introduce un valor entre 0 y 100.",
        multiplierRequired: "Introduce un multiplicador.",
        multiplierInvalid: "Introduce un multiplicador válido.",
        multiplierRange: "Introduce un multiplicador entre 1 y 100.",
      },
      sections: [
        {
          heading: "Cómo funciona la conversión",
          paragraphs: [
            "Porcentaje = CGPA × multiplicador. El multiplicador es lo único que cambia entre instituciones: CBSE y muchos consejos indios publican 9,5, mientras que varias universidades usan 10.",
            "La calculadora conserva toda la precisión y solo redondea el resultado mostrado a dos decimales. `8,2 × 9,5 = 77,9` y `9,0 × 9,5 = 85,5`.",
            "No existe una fórmula nacional única. Un CGPA de una universidad no es directamente comparable con el de otra salvo que ambas usen la misma escala y el mismo multiplicador.",
          ],
        },
        {
          heading: "Qué multiplicador usar",
          paragraphs: [
            "Usa el multiplicador que figure en tu expediente, certificado o política de conversión de tu universidad. Si la política no indica ninguno, pregunta en la oficina de exámenes antes de usar el resultado en una solicitud.",
            "Convenciones habituales: CBSE 9,5, muchas universidades 10 y algunas escuelas de ingeniería una fórmula con una resta fija como `(CGPA − 0,75) × 10`. Esa última no es un multiplicador simple, así que esta calculadora no puede aplicarla; usa la fórmula oficial en ese caso.",
          ],
        },
        {
          heading: "Reglas de conversión de universidades y consejos",
          paragraphs: [
            "Las reglas siguientes son ejemplos habituales publicados por las instituciones. Confirma siempre el plan de estudios o el año de reglamento que figura en tu expediente, porque varias universidades usan fórmulas distintas para lotes antiguos y nuevos.",
          ],
          items: [
            "CBSE Clase X (indicativo): `porcentaje = CGPA × 9,5`; un CGPA de 8,2 da `77,9 %`.",
            "VTU B.E./B.Tech, planes 2015, 2017 y 2018: `porcentaje = (CGPA − 0,75) × 10`; un CGPA de 8,2 da `74,5 %`.",
            "VTU, planes 2021 y 2022: `porcentaje = CGPA × 10`; un CGPA de 8,2 da `82 %`.",
            "KTU B.Tech, plan 2019 (modificado en junio de 2023): `porcentaje = CGPA × 10`; un CGPA de 8,2 da `82 %`. La regla anterior de KTU era `10 × CGPA − 2,5`.",
            "Anna University (R2015, R2018 y R2019 de departamentos universitarios, y R2021 de facultades afiliadas): `porcentaje = CGPA × 10`; un CGPA de 8,2 da `82 %`.",
            "JNTU Hyderabad, B.Tech (reglamentos R22 y R25): `porcentaje = (CGPA − 0,5) × 10`; un CGPA de 8,2 da `77 %`. JNTU Kakinada y JNTU Anantapur son universidades distintas con sus propias reglas.",
            "Delhi University: los programas de grado UGCF-2022 usan `CGPA total × 10`; los programas anteriores de grado y posgrado CBCS usan `CGPA × 9,5`.",
          ],
        },
        {
          heading: "Cuando tu universidad usa otra fórmula",
          paragraphs: [
            "El circular de enero de 2026 de Mumbai University dejó de usar fórmulas de conversión de CGPA a porcentaje para los programas que abarca y pasó a un certificado de conversión basado en las notas. Pide el certificado actual en tu facultad en lugar de aplicar una fórmula antigua.",
            "Otras universidades y facultades autónomas también pueden variar. Si no aparece ninguna regla en tu expediente o certificado, pregunta en la oficina de exámenes antes de escribir el porcentaje en una solicitud.",
          ],
        },
        {
          heading: "Convertir el porcentaje de vuelta a CGPA",
          paragraphs: [
            "Divide el porcentaje entre el mismo multiplicador: `CGPA = porcentaje ÷ multiplicador`. Usar el mismo multiplicador en ambos sentidos devuelve el CGPA original.",
            "Una conversión con otro multiplicador no devolverá el valor original. Es lo esperado: el multiplicador es una decisión de la institución, no una constante matemática.",
          ],
        },
        {
          heading: "Ejemplos",
          items: [
            "`8,2 × 9,5 = 77,9 %` — multiplicador de CBSE.",
            "`9,0 × 9,5 = 85,5 %`.",
            "`7,5 × 10 = 75 %` — una universidad que usa 10.",
            "`82 ÷ 9,5 = 8,63 CGPA` — sentido inverso.",
            "`75 ÷ 10 = 7,5 CGPA`.",
          ],
        },
        {
          heading: "Lo que esta calculadora no hace",
          paragraphs: [
            "No conoce las reglas de tu universidad. Aplica el multiplicador que introduzcas y nada más.",
            "No pondera las asignaturas por créditos. Para un GPA ponderado por créditos, usa la [calculadora de GPA](/gpa-calculator).",
            "No convierte notas en porcentaje. Si tienes notas, usa la [calculadora de porcentajes](/percentage-calculator).",
            "Todo se ejecuta en tu navegador; el CGPA, el porcentaje y el multiplicador no se suben ni se almacenan.",
          ],
        },
      ],
    },
    gpaCalculator: {
      title: "Calculadora de GPA — AppKitX",
      metaDescription:
        "Calculadora de GPA ponderado gratis: introduce créditos y notas, elige una escala 4.0 o personalizada y consulta el GPA, los créditos totales y el número de cursos. Sin registro.",
      name: "Calculadora de GPA",
      description:
        "Calcula un GPA ponderado por créditos a partir de notas y créditos, con una escala de calificación configurable.",
      cardDescription: "Calcula el GPA ponderado con créditos y notas.",
      keywords: [
        "gpa",
        "calculadora de gpa",
        "gpa ponderado",
        "promedio ponderado",
        "promedio de notas",
        "créditos",
        "horas crédito",
        "escala de calificación",
        "promedio universitario",
      ],
      coursesHeading: "Cursos",
      courseLimit: "Hasta 30 cursos.",
      emptyRowsHint:
        "Las filas completamente vacías se ignoran; cualquier fila con nombre, créditos o nota debe estar completa.",
      addCourse: "Añadir curso",
      removeCourse: "Quitar curso {index}",
      courseNameLabel: "Nombre del curso {index} (opcional)",
      courseNamePlaceholder: "p. ej., Biología",
      creditsLabel: "Créditos {index}",
      creditsPlaceholder: "3",
      gradeLabel: "Nota {index}",
      gradePlaceholder: "Selecciona una nota",
      gradePoints: "{points} puntos",
      calculate: "Calcular GPA",
      reset: "Restablecer",
      activeScaleLabel: "Escala de calificación activa",
      activeScaleDisplay: "{name} · máximo {max}",
      defaultScaleName: "Escala de letras 4.0",
      defaultScaleNote:
        "Escala de ejemplo común; consulta la política de tu institución.",
      scaleEditorSummary: "Personalizar escala de calificación",
      scaleNameLabel: "Nombre de la escala",
      scaleNamePlaceholder: "p. ej., Escala de letras 4.0",
      scaleMaxLabel: "Máximo de la escala",
      scaleMaxHint:
        "Usa la puntuación máxima que otorga tu institución. El valor predeterminado es 4.0.",
      scaleGradesLabel: "Equivalencias de notas",
      scaleGradeLabel: "Nota {index}",
      scalePointsLabel: "Puntos {index}",
      addGrade: "Añadir nota",
      removeGrade: "Quitar nota {index}",
      applyScale: "Aplicar escala",
      resetScale: "Restablecer la predeterminada",
      scaleApplied: "Escala de calificación aplicada.",
      scaleAppliedInvalidated:
        "Escala aplicada. Vuelve a seleccionar las notas marcadas abajo.",
      scaleReset: "Escala 4.0 predeterminada restablecida.",
      scaleResetInvalidated:
        "Escala 4.0 restablecida. Vuelve a seleccionar las notas marcadas abajo.",
      resultLabel: "Resultado",
      gpaUnit: "GPA",
      totalCreditsLabel: "Créditos totales",
      coursesIncludedLabel: "Cursos incluidos",
      scaleUsedLabel: "Escala de calificación",
      courseCountOne: "{count} curso",
      courseCountMany: "{count} cursos",
      emptyTitle: "Aún no hay GPA",
      emptyHint: "Añade cursos y pulsa Calcular GPA.",
      privacyTitle: "Calculado localmente",
      privacyBody:
        "Los nombres de cursos, créditos, notas y el GPA se quedan en este navegador. No se sube ni se almacena nada.",
      errors: {
        noCourses: "Añade al menos un curso con créditos y una nota.",
        creditsRequired: "Introduce los créditos.",
        creditsInvalid: "Introduce créditos válidos.",
        creditsRange: "Introduce entre 0,1 y 30 créditos.",
        gradeRequired: "Selecciona una nota.",
        gradeUnknown: "Elige una nota de la escala activa.",
        gradeInvalidated:
          "Esta nota ya no está en la escala activa. Selecciona una nota de nuevo.",
        scaleNameRequired: "Introduce un nombre para la escala.",
        scaleMaxInvalid: "Introduce un máximo de escala válido.",
        scaleMaxRange: "Introduce un máximo de escala de 100 o menos.",
        noGrades: "Añade al menos una nota válida.",
        scaleGradeRequired: "Introduce una etiqueta de nota.",
        scaleGradeDuplicate: "Las etiquetas de nota deben ser únicas.",
        scalePointsInvalid: "Introduce puntos de nota válidos.",
        scalePointsRange:
          "Los puntos de nota no pueden superar el máximo de la escala: {max}.",
      },
      sections: [
        {
          heading: "Cómo funciona el GPA ponderado",
          paragraphs: [
            "El GPA es una media ponderada por créditos: los puntos de cada nota se multiplican por sus créditos, se suman los resultados y el total se divide entre la suma de créditos.",
            "La fórmula es `GPA = Σ(créditos × puntos de nota) / Σ(créditos)`. El cálculo conserva toda la precisión y solo redondea el GPA mostrado a dos decimales.",
            "Para notas basadas en porcentajes, la [calculadora de porcentajes](/percentage-calculator) puede convertir valores o comparar puntuaciones antes de asignarlas a la escala de tu institución.",
          ],
        },
        {
          heading: "Créditos y filas de cursos",
          paragraphs: [
            "Introduce entre 0,1 y 30 créditos por curso. El nombre del curso es opcional. Las filas completamente vacías se ignoran, pero cualquier fila con nombre, créditos o nota debe estar completa.",
            "Se pueden incluir hasta 30 cursos en un cálculo. Nunca se muestra un GPA parcial: todas las filas no vacías deben ser válidas antes de mostrar un resultado.",
          ],
        },
        {
          heading: "Las escalas de calificación varían",
          paragraphs: [
            "La escala de letras 4.0 predeterminada es un ejemplo común, no un estándar universal. Las instituciones y los países usan etiquetas, puntuaciones, máximos y reglas de ponderación diferentes.",
            "Usa el editor para definir el nombre, el máximo y las equivalencias de tu institución. Al cambiar la escala se actualizan las opciones de nota; si una etiqueta seleccionada ya no existe, el curso afectado se marca y hay que volver a elegir la nota.",
          ],
        },
        {
          heading: "Política académica",
          paragraphs: [
            "Esta calculadora muestra el GPA ponderado a partir de los valores que introduces. No aplica reglas específicas de una institución, como cursos repetidos, asignaturas aprobadas/suspendidas, créditos transferidos, sustitución de notas, políticas de redondeo o ponderación de honores.",
            "Consulta la política oficial de tu institución antes de usar el resultado para decisiones académicas.",
          ],
        },
        {
          heading: "Ejemplos",
          paragraphs: [
            "3 créditos con A (4.0), 4 créditos con B (3.0) y 3 créditos con C (2.0) dan un GPA de 3,00 en 10 créditos.",
            "1,5 créditos con A (4.0) y 2,5 créditos con B (3.0) dan un GPA de 3,38 en 4 créditos.",
            "Una nota de cero puntos permanece en el denominador: 3 créditos con A y 3 créditos con F dan un GPA de 2,00.",
          ],
        },
        {
          heading: "Privacidad",
          paragraphs: [
            "Los nombres de cursos, créditos, notas y el GPA calculado se procesan en este navegador. Nunca se suben, se guardan en el almacenamiento del navegador ni se incluyen en un evento de analítica.",
          ],
        },
      ],
    },
    sgpaCalculator: {
      title: "Calculadora de SGPA — AppKitX",
      metaDescription:
        "Calculadora SGPA gratuita: ingrese los créditos de los cursos semestrales y los puntos de calificación en una escala personalizada o de 10 puntos, y obtenga su SGPA ponderado por créditos, el total de créditos y el recuento de cursos. No se necesita cuenta.",
      name: "Calculadora de SGPA",
      description:
        "Calcule un SGPA ponderado por créditos para su semestre a partir de las calificaciones y los créditos del curso, con una escala de calificación editable de 10 puntos.",
      cardDescription:
        "Calcule el semestre SGPA a partir de los créditos y las calificaciones del curso.",
      keywords: [
        "sgpa",
        "calculadora sgpa",
        "GPA del semestre",
        "promedio de calificaciones del semestre",
        "cómo calcular sgpa",
        "sgpa ponderado por crédito",
        "escala de calificación de 10 puntos",
        "universidad sgpa",
        "universidad sgpa",
        "calculadora de resultados del semestre",
      ],
      coursesHeading: "cursos semestrales",
      courseLimit: "Hasta 30 cursos.",
      emptyRowsHint:
        "Se ignoran las filas completamente vacías; cualquier fila con nombre, créditos o calificación debe estar completa.",
      addCourse: "Agregar curso",
      removeCourse: "Eliminar curso {index}",
      courseNameLabel: "Nombre del curso {index} (opcional)",
      courseNamePlaceholder: "por ej. Estructuras de datos",
      creditsLabel: "Créditos {index}",
      creditsPlaceholder: "3",
      gradeLabel: "Grado {index}",
      gradePlaceholder: "Seleccionar grado",
      gradePoints: "{points} puntos",
      calculate: "Calcular SGPA",
      reset: "Reiniciar",
      activeScaleLabel: "Escala de calificación activa",
      activeScaleDisplay: "{name} · máximo {max}",
      defaultScaleName: "Escala de ejemplo de 10 puntos",
      defaultScaleNote:
        "Mapeo de ejemplos comunes: consulte la política de su institución.",
      scaleEditorSummary: "Personalizar la escala de calificaciones",
      scaleNameLabel: "Nombre de la escala",
      scaleNamePlaceholder: "por ej. escala universitaria de 10 puntos",
      scaleMaxLabel: "Escala máxima",
      scaleMaxHint:
        "Utilice los puntos máximos que otorga su institución. El ejemplo predeterminado es 10.0.",
      scaleGradesLabel: "Asignaciones de calificaciones",
      scaleGradeLabel: "Grado {index}",
      scalePointsLabel: "Puntos {index}",
      addGrade: "Agregar calificación",
      removeGrade: "Quitar calificación {index}",
      applyScale: "Aplicar escala",
      resetScale: "Restablecer los valores predeterminados",
      scaleApplied: "Escala de calificación aplicada.",
      scaleAppliedInvalidated:
        "Escala de calificación aplicada. Vuelva a seleccionar las calificaciones marcadas a continuación.",
      scaleReset: "Se restableció la escala predeterminada 10.0.",
      scaleResetInvalidated:
        "Se restableció la escala predeterminada 10.0. Vuelva a seleccionar las calificaciones marcadas a continuación.",
      resultLabel: "Resultado",
      gpaUnit: "SGPA",
      totalCreditsLabel: "Créditos totales",
      coursesIncludedLabel: "Cursos incluidos",
      scaleUsedLabel: "escala de calificaciones",
      courseCountOne: "{count} curso",
      courseCountMany: "{count} cursos",
      emptyTitle: "No hay SGPA todavía",
      emptyHint: "Agregue cursos y seleccione Calcular SGPA.",
      privacyTitle: "Calculado localmente",
      privacyBody:
        "Los nombres de los cursos, los créditos, las calificaciones y el SGPA permanecen en este navegador. No se carga ni almacena nada.",
      errors: {
        noCourses: "Agrega al menos un curso con créditos y una calificación.",
        creditsRequired: "Ingrese las horas de crédito.",
        creditsInvalid: "Ingrese horas de crédito válidas.",
        creditsRange: "Introduzca horas de crédito entre 0,1 y 30.",
        gradeRequired: "Seleccione un grado.",
        gradeUnknown: "Elija una calificación de la escala activa.",
        gradeInvalidated:
          "Este grado ya no se encuentra en la escala activa. Seleccione una calificación nuevamente.",
        scaleNameRequired: "Introduzca un nombre de escala.",
        scaleMaxInvalid: "Introduzca un máximo de escala válido.",
        scaleMaxRange: "Ingrese una escala máxima de 100 o menos.",
        noGrades: "Agregue al menos una calificación válida.",
        scaleGradeRequired: "Introduzca una etiqueta de calificación.",
        scaleGradeDuplicate: "Las etiquetas de calificación deben ser únicas.",
        scalePointsInvalid: "Ingrese puntos de calificación válidos.",
        scalePointsRange:
          "Los puntos de calificación no pueden exceder el máximo de la escala de {max}.",
      },
      sections: [
        {
          heading: "Cómo se calcula SGPA",
          paragraphs: [
            "SGPA es un promedio ponderado por créditos de las calificaciones obtenidas en un semestre: multiplique las calificaciones de cada curso por sus créditos, sume los resultados y divida por el total de créditos.",
            "La fórmula es `SGPA = Σ(credits × grade points) / Σ(credits)`. El cálculo mantiene total precisión y redondea solo el SGPA mostrado a dos decimales.",
          ],
        },
        {
          heading: "Créditos, cursos y escala de calificaciones",
          paragraphs: [
            "Ingrese entre 0,1 y 30 horas de crédito por curso. Los nombres de los cursos son opcionales. Las filas completamente vacías se ignoran, pero cualquier fila con nombre, créditos o calificación debe estar completa. Se pueden incluir hasta 30 cursos en un cálculo y nunca se muestra un SGPA parcial.",
            "La escala predeterminada de 10 puntos es un ejemplo común, no un estándar universal. Las universidades se diferencian en letras de calificaciones, valores de puntos, máximos y reglas de ponderación. Utilice el editor de escala que se ajuste a su institución; cambiar la escala mantiene las selecciones válidas y marca las calificaciones que deben seleccionarse nuevamente.",
          ],
        },
        {
          heading: "SGPA frente a CGPA y GPA",
          paragraphs: [
            "SGPA cubre un semestre; CGPA suele ser el promedio ponderado por créditos de las calificaciones del semestre en todo el programa. Esta página calcula el valor del semestre únicamente y no aplica las reglas de redondeo, multiplicadores de créditos o CGPA de su universidad.",
            "Para obtener un promedio de curso de 4.0 o de escala personalizada, use la [GPA calculadora](/gpa-calculator); para convertir un CGPA a un porcentaje usando el multiplicador oficial de tu universidad, usa la calculadora [CGPA](/cgpa-calculator).",
          ],
        },
        {
          heading: "Ejemplos",
          paragraphs: [
            "Cuatro cursos: 4 créditos en O (10), 3 créditos en A (9), 3 créditos en B (8) y 2 créditos en P (4) dan `(40 + 27 + 24 + 8) ÷ 12 = 8.25 SGPA`.",
            "Una calificación de cero puntos permanece en el denominador: 3 créditos en O (10) y 3 créditos en F (0) dan `30 ÷ 6 = 5.00 SGPA`.",
            "Los créditos decimales funcionan de la misma manera: 1,5 créditos en O (10) y 2,5 créditos en A (9) dan `(15 + 22.5) ÷ 4 = 9.375`, que se muestra como 9,38.",
          ],
        },
        {
          heading: "Política académica y límites",
          items: [
            "La calculadora informa el SGPA ponderado de los valores que ingresa. No aplica reglas específicas de la institución, como cursos repetidos, manejo de aprobado/reprobado, transferencia de crédito, calificaciones de gracia, reemplazo de calificaciones, calificaciones relativas o políticas de redondeo.",
            "Consulte la política oficial de su institución y la tarjeta de calificaciones antes de utilizar el resultado para decisiones académicas.",
            "Los créditos negativos, cero o fracciones inválidas y las calificaciones desconocidas se rechazan en lugar de descartarse silenciosamente.",
            "El máximo de la escala tiene un límite de 100; Los puntos de calificación no pueden ser negativos, no finitos o superiores al máximo de la escala, y las etiquetas de calificación deben ser únicas ignorando el caso.",
          ],
        },
        {
          heading: "Privacidad",
          paragraphs: [
            "Los nombres de los cursos, los créditos, las calificaciones y el SGPA calculado se procesan en este navegador. Nunca se cargan, almacenan en el almacenamiento del navegador ni se incluyen en un evento de análisis.",
          ],
        },
      ],
    },
    unitConverter: {
      title: "Conversor de unidades — AppKitX",
      metaDescription:
        "Conversor de unidades gratis para longitud, peso, temperatura, superficie y volumen: convierte metros a pies, kilos a libras, metros cuadrados a pies cuadrados, litros a galones estadounidenses y más.",
      name: "Conversor de unidades",
      description:
        "Convierte longitud, peso, temperatura, superficie y volumen con cálculos precisos en el navegador.",
      cardDescription:
        "Conversiones de longitud, peso, temperatura, superficie y volumen.",
      keywords: [
        "conversor",
        "unidades",
        "longitud",
        "peso",
        "masa",
        "temperatura",
        "superficie",
        "volumen",
        "métrico",
        "imperial",
        "metros",
        "pies",
        "kilos",
        "libras",
        "celsius",
        "fahrenheit",
        "pulgadas",
        "millas",
        "onzas",
        "kelvin",
        "metros cuadrados",
        "pies cuadrados",
        "hectáreas",
        "litros",
        "mililitros",
        "galones estadounidenses",
        "tazas",
        "onzas líquidas",
      ],
      categoryLegend: "Conversión",
      categories: {
        length: "Longitud",
        weight: "Peso",
        temperature: "Temperatura",
        area: "Superficie",
        volume: "Volumen",
      },
      units: {
        length: {
          mm: "Milímetro",
          cm: "Centímetro",
          m: "Metro",
          km: "Kilómetro",
          in: "Pulgada",
          ft: "Pie",
          yd: "Yarda",
          mi: "Milla",
        },
        weight: {
          mg: "Miligramo",
          g: "Gramo",
          kg: "Kilogramo",
          t: "Tonelada métrica",
          oz: "Onza",
          lb: "Libra",
          st: "Piedra",
        },
        temperature: {
          c: "Celsius",
          f: "Fahrenheit",
          k: "Kelvin",
        },
        area: {
          cm2: "Centímetro cuadrado",
          m2: "Metro cuadrado",
          km2: "Kilómetro cuadrado",
          ft2: "Pie cuadrado",
          yd2: "Yarda cuadrada",
          ac: "Acre",
          ha: "Hectárea",
        },
        volume: {
          ml: "Mililitro",
          l: "Litro",
          m3: "Metro cúbico",
          tsp: "Cucharadita estadounidense",
          tbsp: "Cucharada estadounidense",
          floz: "Onza líquida estadounidense",
          cup: "Taza estadounidense",
          pt: "Pinta estadounidense",
          qt: "Cuarto de galón estadounidense",
          gal: "Galón estadounidense",
        },
      },
      valueLabel: "Valor",
      valueHint: "El número que quieres convertir.",
      fromLabel: "De",
      toLabel: "A",
      errors: {
        belowAbsoluteZero:
          "La temperatura debe ser igual o superior al cero absoluto (−273,15 °C, −459,67 °F o 0 K).",
      },
      caption: "{value} {from} = {result} {to}",
      copyText: "{value} {from} = {result} {to}",
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Elige una de las cinco categorías de conversión —longitud, peso, temperatura, superficie o volumen—, escribe el valor y selecciona las unidades en ambos lados. Pulsa Calcular para ver el valor convertido y la misma conversión escrita completa.",
            "Todo se ejecuta en tu navegador. Los valores se convierten tal como se escriben, así que los números negativos funcionan como diferencias; en temperatura se comprueba el cero absoluto.",
          ],
        },
        {
          heading: "Longitud y peso",
          paragraphs: [
            "Las conversiones de longitud y peso multiplican por definiciones exactas: `1 in = 2,54 cm`, `1 ft = 0,3048 m`, `1 mi = 1,609344 km`, `1 lb = 0,45359237 kg` y `1 oz = 28,349523125 g`. Las unidades métricas usan los prefijos habituales y `1 st = 14 lb`.",
          ],
        },
        {
          heading: "Superficie",
          paragraphs: [
            "La superficie usa unidades cuadradas, así que cada factor es la definición lineal correspondiente elevada al cuadrado: `1 ft² = 0,3048² m² = 0,09290304 m²` y `1 yd² = 0,9144² m² = 0,83612736 m²`.",
            "`1 hectárea = 10.000 m²` y `1 acre = 4840 yd² = 4046,8564224 m²` con la yarda internacional. El acre y la hectárea son medidas de tierra; ninguno es un prefijo métrico del otro.",
          ],
        },
        {
          heading: "Volumen",
          paragraphs: [
            "El volumen usa metros cúbicos internamente: `1 L = 0,001 m³` y `1 mL = 0,000001 m³`. Los litros y mililitros son subdivisiones exactas del metro cúbico.",
            "Las unidades de volumen estadounidenses son del sistema consuetudinario de EE. UU., no imperiales británicas. `1 galón estadounidense = 231 in³ = 3,785411784 L`; la onza líquida, la taza, la pinta, el cuarto y las cucharadas estadounidenses son fracciones exactas de ese galón. Una taza estadounidense son 236,5882365 mL, no la taza legal estadounidense de 240 mL ni la taza métrica de 250 mL.",
            "Los galones, pintas y onzas líquidas imperiales británicos no se incluyen en esta versión, y tampoco las medidas secas estadounidenses. El calificador `US` aparece en el nombre y el símbolo de cada unidad de EE. UU. para que ninguna conversión se confunda con la imperial.",
          ],
        },
        {
          heading: "Temperatura",
          paragraphs: [
            "La temperatura es afín, no una simple proporción: `°F = °C × 9/5 + 32` y `K = °C + 273,15`. Por eso duplicar un valor en grados Celsius no duplica el calor. Los valores por debajo del cero absoluto se rechazan en lugar de producir un resultado imposible.",
          ],
        },
        {
          heading: "Precisión y supuestos",
          items: [
            "Los resultados conservan la precisión completa internamente y se muestran con hasta 10 dígitos significativos, de modo que los valores pequeños siguen siendo legibles y las definiciones exactas no acumulan ruido de redondeo.",
            "Los cálculos usan números de coma flotante IEEE-754. Los valores mostrados se redondean para facilitar la lectura y no son una afirmación de aritmética decimal exacta para cada resultado.",
            "El conversor solo admite longitud, peso, temperatura, superficie y volumen; para la velocidad, usa el [conversor de velocidad](/speed-converter). Tampoco admite presión, energía ni divisas, y nunca adivina la unidad a partir del valor.",
            "Las unidades de volumen estadounidenses llevan `US` en el nombre y en el símbolo. Se evitan términos sin calificar como «galón» o «taza» porque designan volúmenes distintos en otros sistemas.",
            "Los números mostrados siguen el idioma de la página: coma decimal en español y punto decimal en inglés.",
          ],
        },
      ],
    },
    speedConverter: {
      title: "Conversor de velocidad — AppKitX",
      metaDescription:
        "Conversor de velocidad gratis para kilómetros por hora, millas por hora, metros por segundo, pies por segundo y nudos, con resultados exactos en tu navegador.",
      name: "Conversor de velocidad",
      description:
        "Convierte velocidades entre kilómetros por hora, millas por hora, metros por segundo, pies por segundo y nudos.",
      cardDescription: "Conversiones de km/h, mph, m/s, pies/s y nudos.",
      keywords: [
        "velocidad",
        "conversor de velocidad",
        "km/h",
        "kph",
        "mph",
        "m/s",
        "pies por segundo",
        "nudos",
        "kilómetros por hora",
        "millas por hora",
        "metros por segundo",
      ],
      units: {
        kmh: "Kilómetro por hora",
        mph: "Milla por hora",
        ms: "Metro por segundo",
        fts: "Pie por segundo",
        kn: "Nudo",
      },
      valueLabel: "Velocidad",
      valueHint: "La velocidad que quieres convertir.",
      fromLabel: "De",
      toLabel: "A",
      caption: "{value} {from} = {result} {to}",
      copyText: "{value} {from} = {result} {to}",
      resultOverflow:
        "El valor convertido está fuera del rango numérico admitido. Prueba con un valor más cercano a cero.",
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Escribe la velocidad, elige la unidad de origen y la de destino, y pulsa Calcular. El resultado aparece con la misma conversión escrita completa y puedes copiarlo con un clic.",
            "Todo se ejecuta en tu navegador. El conversor conserva la precisión completa internamente y solo redondea el resultado que se muestra. Para longitud, peso, temperatura, superficie y volumen, usa el [conversor de unidades](/unit-converter).",
          ],
        },
        {
          heading: "Definiciones exactas",
          paragraphs: [
            "Las cinco unidades son lineales, así que cada conversión es una sola multiplicación: `1 m/s = 3,6 km/h`, `1 mph = 1,609344 km/h`, `1 ft/s = 1,09728 km/h` y `1 kn = 1,852 km/h`.",
            "Un nudo es una milla náutica por hora, no una milla terrestre por hora; por eso `1 kn = 1,150779448 mph`.",
          ],
        },
        {
          heading: "Precisión y supuestos",
          items: [
            "Los resultados conservan la precisión completa internamente y se muestran con hasta 10 dígitos significativos, de modo que los valores pequeños siguen siendo legibles y las definiciones exactas no acumulan ruido de redondeo.",
            "Los valores negativos se tratan como velocidades con signo: se convierten con normalidad en lugar de rechazarse.",
            "Los números mostrados siguen el idioma de la página: coma decimal en español y punto decimal en inglés.",
          ],
        },
      ],
    },
    base64: {
      title: "Codificador Base64 — AppKitX",
      metaDescription:
        "Codificador y descodificador Base64 gratis: convierte texto a Base64 y descodifica Base64 a texto, con soporte UTF-8, todo en tu navegador.",
      name: "Codificador Base64",
      description:
        "Convierte texto a Base64 y descodifica Base64 a texto: compatible con UTF-8, con relleno opcional y entrada URL-safe.",
      cardDescription: "Codifica texto a Base64 y descodifica Base64 a texto.",
      keywords: [
        "base64",
        "codificar",
        "descodificar",
        "codificador",
        "descodificador",
        "convertir",
        "texto",
      ],
      modeLegend: "Modo",
      modes: {
        encode: {
          optionLabel: "Codificar",
          inputLabel: "Texto",
          inputHint:
            "El texto se codifica en UTF-8 antes de convertirlo a Base64.",
          outputLabel: "Base64",
          action: "Codificar",
        },
        decode: {
          optionLabel: "Descodificar",
          inputLabel: "Base64",
          inputHint:
            "Base64 estándar o URL-safe; el relleno es opcional y los espacios se ignoran.",
          outputLabel: "Texto",
          action: "Descodificar",
        },
      },
      clear: "Limpiar",
      errors: {
        emptyEncode: "Introduce el texto que quieres codificar.",
        emptyDecode: "Introduce el Base64 que quieres descodificar.",
        invalid: "No es Base64 válido: revisa los caracteres y el relleno.",
      },
      statusIn: "Entrada: {count} caracteres",
      statusOut: "Salida: {count} caracteres",
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Pega o escribe en el panel de entrada, elige Codificar o Descodificar y pulsa la acción. El resultado aparece en el panel de salida y puedes copiarlo con un clic.",
            "Todo se ejecuta en tu navegador: el texto que pegas no se envía a ningún servidor.",
          ],
        },
        {
          heading: "Qué es Base64",
          paragraphs: [
            "Base64 representa datos como 64 caracteres imprimibles — `A–Z`, `a–z`, `0–9`, `+` y `/` — para que el contenido binario pueda viajar por formatos solo de texto como JSON, XML, el correo electrónico y las URL.",
            "Base64 es una codificación, no un cifrado: cualquiera puede descodificarla, así que no debe usarse para proteger datos. Si el contenido codificado es JSON, el [formateador JSON](/json-formatter) puede validarlo y darle formato tras descodificarlo, y los identificadores generados como los [UUID](/uuid-generator) suelen viajar así por sistemas de solo texto.",
          ],
        },
        {
          heading: "Codificar texto de forma segura",
          paragraphs: [
            "El texto se convierte primero en bytes UTF-8 y luego en Base64, de modo que los caracteres acentuados, el texto CJK y los emoji se convierten correctamente.",
            "La descodificación convierte los bytes de vuelta como UTF-8. La entrada cuyos bytes no son UTF-8 válido se rechaza en lugar de producir caracteres corruptos.",
          ],
        },
        {
          heading: "Supuestos y casos límite",
          items: [
            "Los espacios y los saltos de línea de la entrada Base64 se ignoran, así que el texto dividido en líneas por otras herramientas se descodifica tal cual.",
            "El relleno es opcional: tanto `aGVsbG8=` como `aGVsbG8` descodifican al mismo texto.",
            "El alfabeto URL-safe sustituye `+` y `/` por `-` y `_`; se acepta al descodificar, mientras que la salida codificada siempre usa el alfabeto estándar con relleno.",
            "Los caracteres fuera del alfabeto, el relleno mal colocado y las secuencias de bytes que no son UTF-8 válido se rechazan con un mensaje en línea.",
            "No se comprime, cifra ni sube nada: el texto se convierte por completo en tu navegador.",
            "Una cadena Base64 corta es texto sin formato, así que puede llevarse en un [código QR](/qr-code-generator); los contenidos más largos superan la capacidad del QR.",
          ],
        },
      ],
    },
    json: {
      title: "Formateador JSON — AppKitX",
      metaDescription:
        "Formateador JSON gratis: formatea JSON con sangría de dos espacios, minimízalo y obtén errores claros con línea y columna cuando la entrada no es válida.",
      name: "Formateador JSON",
      description:
        "Formatea JSON con sangría de dos espacios, minimízalo o comprueba si tiene errores con la línea y la columna.",
      cardDescription: "Formatea, minimiza y valida JSON en tu navegador.",
      keywords: [
        "json",
        "formatear",
        "formateador",
        "minimizar",
        "validar",
        "formato",
        "embellecer",
      ],
      modeLegend: "Modo",
      modes: {
        format: { optionLabel: "Formatear", action: "Formatear" },
        minify: { optionLabel: "Minimizar", action: "Minimizar" },
      },
      inputLabel: "JSON",
      inputHint:
        "Pega o escribe JSON; la entrada no válida se indica con una posición cuando está disponible.",
      outputLabel: "Resultado",
      clear: "Limpiar",
      errors: {
        empty: "Introduce JSON para formatear.",
        invalid:
          "El JSON no es válido: revisa las comillas, las comas o las llaves.",
        invalidAt: "JSON no válido en la línea {line}, columna {column}.",
      },
      statusIn: "Entrada: {count} caracteres",
      statusOut: "Salida: {count} caracteres",
      statusValid: "JSON válido",
      statusInvalid: "JSON no válido",
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Pega o escribe JSON en el panel de entrada, elige Formatear o Minimizar y pulsa la acción. El resultado aparece en el panel de salida, listo para copiar.",
            "Todo se ejecuta en tu navegador: el JSON que pegas no se envía a ningún servidor.",
          ],
        },
        {
          heading: "Formatear",
          paragraphs: [
            "Formatear vuelve a imprimir el documento con sangría de dos espacios y saltos de línea, para que los objetos y arrays anidados se lean con facilidad. Las claves conservan su orden original.",
          ],
        },
        {
          heading: "Minimizar",
          paragraphs: [
            "Minimizar elimina todos los espacios insignificantes y produce el texto más pequeño que representa los mismos datos: útil antes de pegar JSON en archivos de configuración o cargas de API. Si el resultado debe viajar por un canal de solo texto, codifícalo con el [codificador Base64](/base64-encoder).",
          ],
        },
        {
          heading: "Supuestos y casos límite",
          items: [
            "Solo cambian los espacios: al formatear o minimizar se reindentan los tokens originales, así que las claves, los escapes de cadena, los literales numéricos y el orden quedan exactos, incluidos los ID de 64 bits por encima del límite de entero seguro de JavaScript.",
            "Sirve cualquier valor JSON válido: objetos, arrays, cadenas, números, booleanos y `null`.",
            "Las claves duplicadas conservan el último valor, igual que el comportamiento de `JSON.parse` en los navegadores.",
            "Cuando la entrada no es válida, el mensaje muestra la línea y la columna donde se detuvo el análisis cuando esa posición se puede determinar; además, el panel de salida se vacía y Copiar se desactiva para no copiar por error un resultado anterior.",
            "La entrada solo se analiza como datos (nunca se evalúa) y los resultados se muestran como texto sin formato.",
          ],
        },
      ],
    },
    xmlFormatter: {
      title: "Formateador XML — AppKitX",
      metaDescription:
        "Formateador y validador XML gratis: embellece o minifica XML en tu navegador con sangría de 2 o 4 espacios. Se conservan espacios de nombres, comentarios, CDATA, instrucciones de procesamiento y contenido mixto.",
      name: "Formateador XML",
      description:
        "Formatea, minifica y valida XML conservando espacios de nombres, comentarios, CDATA y contenido mixto, todo en tu navegador.",
      cardDescription: "Formatea, minifica y valida XML en tu navegador.",
      keywords: [
        "formateador xml",
        "formatear xml",
        "embellecer xml",
        "validador xml",
        "minificar xml",
        "xml con sangría",
        "editor xml",
        "validar xml",
      ],
      inputLabel: "XML de entrada",
      inputPlaceholder: "<raiz>\n  <elemento>valor</elemento>\n</raiz>",
      inputHint:
        "Pega XML o carga el ejemplo. El análisis y el formato se quedan en este navegador.",
      outputLabel: "Salida formateada",
      outputPlaceholder: "El XML formateado aparece aquí.",
      indentLabel: "Sangría",
      indentTwo: "2 espacios",
      indentFour: "4 espacios",
      format: "Formatear XML",
      minify: "Minificar",
      validate: "Validar",
      loadExample: "Cargar ejemplo",
      copyOutput: "Copiar salida",
      clear: "Limpiar",
      statusFormatted: "Formateado · {count} caracteres",
      statusMinified: "Minificado · {count} caracteres",
      statusValid: "XML válido · {count} caracteres",
      statusExample: "Ejemplo cargado.",
      copySuccess: "Salida copiada al portapapeles.",
      copyFailure:
        "No se pudo copiar. Selecciona la salida y cópiala manualmente.",
      errorDetailLabel: "Detalle del analizador:",
      errors: {
        empty: "Pega o escribe XML primero.",
        invalid: "XML no válido.",
        invalidAt: "XML no válido en la línea {line}, columna {column}.",
        invalidAtLine: "XML no válido en la línea {line}.",
        unsafe: "No se pudo formatear este XML sin cambiar su contenido.",
        tooLarge:
          "Este documento está anidado demasiado profundamente para procesarlo de forma segura.",
        entity:
          "Los documentos con declaraciones de entidades personalizadas no se admiten por seguridad.",
      },
      exampleXml: `<?xml version="1.0" encoding="UTF-8"?>
<!-- Pedido de ejemplo. Edita lo que quieras y vuelve a formatear. -->
<pedido xmlns="urn:example:shop" xmlns:cliente="urn:example:customer" id="A-1042" estado="pendiente">
  <cliente:nombre>Ada Lovelace</cliente:nombre>
  <articulos>
    <articulo sku="KB-01" cantidad="2">
      <nombre>Teclado mecánico</nombre>
      <precio moneda="USD">129.00</precio>
    </articulo>
    <articulo sku="CB-02" cantidad="1">
      <nombre>Cable USB-C</nombre>
      <precio moneda="USD">19.50</precio>
    </articulo>
  </articulos>
  <nota><![CDATA[Entregar antes de las 17:00 y llamar al llegar.]]></nota>
  <mensaje>Gracias por tu <em>pedido</em>!</mensaje>
  <?origen almacén?>
</pedido>`,
      privacyTitle: "Procesado localmente",
      privacyBody:
        "Tu XML nunca sale de este navegador. No se sube, no se guarda y no se envía a analíticas.",
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Pega XML en el editor, elige una sangría de 2 o 4 espacios y pulsa Formatear XML. Minificar elimina el espacio de formato y Validar indica si el documento está bien formado sin generar salida.",
            "El área de salida es de solo lectura y se vacía cuando cambia la entrada, así que siempre refleja el documento actual. Copiar salida copia exactamente lo que se muestra.",
          ],
        },
        {
          heading: "Qué se conserva",
          paragraphs: [
            "Se conservan los espacios de nombres y sus declaraciones, los atributos y sus valores, los comentarios, las secciones CDATA, las instrucciones de procesamiento, la declaración XML y el DOCTYPE. Los elementos vacíos se escriben como `<a/>`; las referencias a entidades y las comillas de los atributos pueden volver a escaparse, pero los valores analizados no cambian.",
            "Los documentos que usan entidades personalizadas no se pueden analizar porque los navegadores no expanden entidades declaradas en el DTD. El detalle del analizador explica el fallo en lugar de adivinar.",
          ],
        },
        {
          heading: "Contenido mixto y espacios",
          paragraphs: [
            "El formateador solo añade saltos de línea y sangría cuando un elemento contiene elementos hijos y ningún texto o CDATA significativo. Los elementos con contenido mixto se mantienen en línea y los elementos de solo texto conservan cada espacio tal como se escribió. Así la sangría no cambia el texto que lee una persona o un programa.",
            "Minificar elimina solo el texto de espacio en blanco entre hijos de bloque. Nunca elimina texto de elementos mixtos o de solo texto. Si el resultado no se puede demostrar equivalente volviendo a analizarlo y comparando la estructura, no se devuelve salida.",
          ],
        },
        {
          heading: "Seguridad y límites del analizador",
          paragraphs: [
            "El análisis usa el analizador XML nativo del navegador, no HTML ni expresiones regulares. El XML nunca se ejecuta y no se descargan DTD ni entidades externas. Un documento con más de 2048 niveles de anidamiento se rechaza para no arriesgar un desbordamiento de pila.",
            "Los números de línea y columna proceden del mensaje del analizador del navegador cuando están disponibles; el detalle técnico se muestra por separado.",
          ],
        },
        {
          heading: "Privacidad y herramientas relacionadas",
          paragraphs: [
            "Todo ocurre en esta página. Tu XML no se sube, no se guarda en el almacenamiento del navegador ni se incluye en un evento de analíticas.",
            "Para formatear JSON, usa el [formateador JSON](/json-formatter); para mover XML por un canal de solo texto, usa el [codificador Base64](/base64-encoder).",
          ],
        },
      ],
    },
    qrCodeGenerator: {
      title: "Generador de códigos QR — AppKitX",
      metaDescription:
        "Generador de códigos QR gratis y local para URL, texto, correo, teléfono, SMS, Wi-Fi y contactos vCard. Personaliza colores y tamaño y descarga PNG o SVG.",
      name: "Generador de códigos QR",
      description:
        "Genera códigos QR personalizables para enlaces, texto, contactos, Wi-Fi y más, todo en tu navegador.",
      cardDescription:
        "Genera códigos QR personalizables para enlaces, texto, contactos y Wi-Fi.",
      keywords: [
        "qr",
        "código qr",
        "generador de qr",
        "generar qr",
        "wifi qr",
        "vcard",
        "contacto qr",
        "sms qr",
        "url qr",
        "descargar qr",
      ],
      contentTypeLabel: "Tipo de contenido",
      contentTypes: {
        url: "URL / Sitio web",
        text: "Texto plano",
        email: "Correo electrónico",
        phone: "Número de teléfono",
        sms: "SMS",
        wifi: "Red Wi-Fi",
        vcard: "Contacto vCard",
      },
      fields: {
        url: {
          label: "URL del sitio web",
          hint: "Incluye https:// o lo añadiremos nosotros.",
          placeholder: "https://ejemplo.com",
        },
        text: {
          label: "Texto",
          hint: "Cualquier texto, incluidos los saltos de línea.",
          placeholder: "Hola desde AppKitX",
        },
        email: {
          label: "Correo electrónico",
          hint: "Codifica un enlace mailto: que abre la aplicación de correo.",
          placeholder: "nombre@ejemplo.com",
        },
        phone: {
          label: "Número de teléfono",
          hint: "Dígitos y un + inicial opcional. Se eliminan espacios, guiones y paréntesis.",
          placeholder: "+34 600 123 456",
        },
        sms: {
          phone: {
            label: "Número de teléfono",
            hint: "Dígitos y un + inicial opcional. Se eliminan espacios, guiones y paréntesis.",
            placeholder: "+34 600 123 456",
          },
          message: {
            label: "Mensaje (opcional)",
            hint: "Déjalo vacío para abrir la aplicación de mensajes sin borrador.",
            placeholder: "Hola",
          },
        },
        wifi: {
          ssid: {
            label: "Nombre de la red (SSID)",
            hint: "El nombre exacto que aparece en los ajustes de tu dispositivo.",
            placeholder: "Wi-Fi de casa",
          },
          password: {
            label: "Contraseña",
            hint: "Se codifica en el QR. Déjala vacía para una red abierta.",
            placeholder: "Contraseña de la red",
          },
          passwordShow: "Mostrar contraseña de Wi-Fi",
          passwordHide: "Ocultar contraseña de Wi-Fi",
          securityLabel: "Seguridad",
          securityHint: "WPA incluye WPA2 y WPA3.",
          securityOptions: {
            WPA: "WPA/WPA2/WPA3",
            WEP: "WEP",
            nopass: "Ninguna (red abierta)",
          },
          hiddenLabel: "Red oculta",
          hiddenHint: "Actívalo si la red no emite su SSID.",
        },
        vcard: {
          name: {
            label: "Nombre",
            hint: "El nombre visible del contacto.",
            placeholder: "Ada Lovelace",
          },
          phone: {
            label: "Teléfono (opcional)",
            hint: "Dígitos y un + inicial opcional.",
            placeholder: "+34 600 123 456",
          },
          email: {
            label: "Correo electrónico (opcional)",
            hint: "Añade el correo del contacto.",
            placeholder: "ada@ejemplo.com",
          },
          organization: {
            label: "Organización (opcional)",
            hint: "Nombre de la empresa o del grupo.",
            placeholder: "Analytical Engines",
          },
          website: {
            label: "Sitio web (opcional)",
            hint: "Incluye https:// o lo añadiremos nosotros.",
            placeholder: "https://ejemplo.com",
          },
        },
      },
      customization: {
        heading: "Personalizar",
        foregroundLabel: "Color de primer plano",
        backgroundLabel: "Color de fondo",
        sizeLabel: "Tamaño",
        sizeHint: "El PNG y el SVG se exportan a 256, 512 o 1024 px.",
        sizeOptions: {
          small: "Pequeño",
          medium: "Mediano",
          large: "Grande",
        },
        eccLabel: "Corrección de errores",
        eccHint:
          "Los niveles altos resisten más daño pero admiten menos datos.",
        eccOptions: {
          L: "L — Baja (7 %)",
          M: "M — Media (15 %)",
          Q: "Q — Cuartil (25 %)",
          H: "H — Alta (30 %)",
        },
        quietZoneLabel: "Incluir zona de silencio",
        quietZoneHint:
          "Añade el margen estándar de 4 módulos que esperan los escáneres.",
      },
      preview: {
        heading: "Vista previa",
        placeholder: "Escribe contenido para generar un código QR.",
        alt: "Código QR del contenido introducido en el formulario.",
        downloadPng: "Descargar PNG",
        downloadSvg: "Descargar SVG",
        copyImage: "Copiar imagen",
        copied: "Código QR copiado al portapapeles.",
        copyFailed: "No se pudo copiar la imagen. Descarga el PNG.",
        copyUnsupported:
          "Este navegador no puede copiar imágenes. Descarga el PNG.",
        capacityError:
          "El contenido es demasiado largo para un código QR. Acórtalo o elige un nivel de corrección más bajo.",
        privacyTitle: "Generado en tu navegador",
        privacyBody:
          "Tu contenido se codifica localmente y nunca se sube, se almacena ni se envía a un servicio de QR.",
        warnings: {
          inverted:
            "Este código parece invertido. Para escanearlo con fiabilidad, usa un primer plano oscuro sobre un fondo claro.",
          lowContrast:
            "El contraste es bajo y el código puede costar de escanear. Elige un primer plano más oscuro o un fondo más claro.",
        },
      },
      validation: {
        required: "Este campo es obligatorio.",
        invalidEmail: "Introduce un correo electrónico válido.",
        invalidUrl: "Introduce una URL válida, como https://example.com.",
        invalidUrlDomain: "Introduce un dominio web público, como example.com.",
        invalidPhone:
          "Introduce un teléfono válido (3–15 dígitos, con + inicial opcional).",
        wifiPasswordRequired:
          "Introduce la contraseña de la red o elige «Ninguna» para una red abierta.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Elige un tipo de contenido, rellena los campos y la vista previa se actualiza mientras escribes. Escoge colores, tamaño y corrección de errores, y descarga el PNG o el SVG.",
            "Todo se genera en tu navegador. Prueba el código con tu teléfono antes de imprimirlo o publicarlo.",
          ],
        },
        {
          heading: "Qué codifica cada tipo",
          paragraphs: [
            "Las URL se convierten en una dirección web (se añade `https://` si falta). El correo abre un enlace `mailto:`, el teléfono usa `tel:` y el SMS usa un enlace `sms:` con un mensaje codificado opcional.",
            "El Wi-Fi usa el formato `WIFI:` con el SSID, el tipo de seguridad y la contraseña. Los contactos vCard usan `BEGIN:VCARD` con el nombre, teléfono, correo, organización y sitio web que indiques. El texto plano se codifica tal como se escribe; si debe contener datos binarios o estructurados, codifícalo primero con el [codificador Base64](/base64-encoder).",
          ],
        },
        {
          heading: "Consejos de escaneo",
          items: [
            "Usa un primer plano oscuro sobre un fondo claro. El azul pizarra predeterminado sobre blanco tiene un contraste alto.",
            "Mantén la zona de silencio: los escáneres esperan un margen alrededor de los módulos.",
            "Una corrección de errores alta resiste más daño pero admite menos datos; M es un buen valor predeterminado.",
            "Prueba el código descargado con más de un escáner antes de imprimirlo a gran escala.",
          ],
        },
        {
          heading: "Privacidad",
          paragraphs: [
            "Ningún contenido se sube, se almacena ni se envía a un servicio de QR de terceros. El generador funciona por completo en esta página y ningún evento de analítica incluye lo que escribes.",
          ],
        },
      ],
    },
    uuidGenerator: {
      title: "Generador de UUID — AppKitX",
      metaDescription:
        "Generador de UUID v4 gratis: crea uno o hasta 100 identificadores aleatorios en tu navegador, cambia entre mayúsculas o sin guiones y copia un valor o todo el lote.",
      name: "Generador de UUID",
      description:
        "Genera valores UUID v4 estándar, uno o hasta 100 a la vez, con copia individual y por lote, todo en tu navegador.",
      cardDescription:
        "Genera valores UUID v4 aleatorios y cópialos al instante.",
      keywords: [
        "uuid",
        "uuid v4",
        "generador de uuid",
        "generar uuid",
        "guid",
        "uuid aleatorio",
        "identificador único",
        "identificador",
      ],
      quantityLabel: "Cuántos UUID",
      quantityHint: "Elige de 1 a 100 por lote.",
      optionsHeading: "Formato",
      uppercaseLabel: "Mayúsculas",
      uppercaseHint:
        "Muestra A–F en mayúsculas. Los valores existentes no se regeneran.",
      compactLabel: "Quitar guiones",
      compactHint:
        "Muestra los 32 dígitos hexadecimales sin separadores. Los valores existentes no se regeneran.",
      generate: "Generar UUID",
      copyAll: "Copiar todo",
      clear: "Limpiar",
      resultsHeading: "UUID generados",
      countOne: "{count} UUID generado",
      countMany: "{count} UUID generados",
      copyUuid: "Copiar UUID {index}",
      copied: "Copiado al portapapeles.",
      copyFailed:
        "No se pudo copiar. Selecciona el valor y cópialo manualmente.",
      emptyTitle: "Aún no hay UUID",
      emptyBody:
        "Elige cuántos necesitas y genera un lote. Todo se queda en este navegador.",
      privacyTitle: "Generados localmente",
      privacyBody:
        "Los UUID proceden del generador criptográfico de números aleatorios de tu navegador. No se envía nada a un servidor.",
      errors: {
        quantity: "Introduce un número entero del 1 al 100.",
        unsupportedTitle: "Web Crypto no está disponible",
        unsupportedBody:
          "Este navegador no ofrece un generador criptográfico de números aleatorios, así que no se pueden crear UUID seguros. Prueba una versión actual de Chrome, Firefox, Safari o Edge.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Elige una cantidad del 1 al 100, genera el lote y copia un valor o todos a la vez. Los interruptores de formato se aplican a los valores que ya están en pantalla y nunca crean otros nuevos.",
            "Cada UUID procede del generador criptográfico de números aleatorios de tu navegador. No se envía nada a un servidor y ningún valor se guarda.",
          ],
        },
        {
          heading: "Qué es un UUID",
          paragraphs: [
            "Un UUID es un identificador de 128 bits escrito como 32 dígitos hexadecimales en cinco grupos: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`. La forma canónica es minúscula y con guiones.",
            "Los UUID de versión 4 son aleatorios: el decimotercer dígito hexadecimal siempre es `4` y el decimoséptimo es `8`, `9`, `a` o `b`. Esa estructura hace que un valor se reconozca como UUID estándar. Para moverlo por un sistema de solo texto, el [codificador Base64](/base64-encoder) puede codificarlo, el [formateador JSON](/json-formatter) puede validar los documentos que lo contienen y el [generador de hash](/hash-generator) puede producir un resumen para comprobar la integridad.",
          ],
        },
        {
          heading: "Unicidad y seguridad",
          paragraphs: [
            "Los valores UUID v4 se construyen a partir de 122 bits aleatorios. Una colisión es insignificante en la práctica, pero la unicidad es probabilística: ningún registro central la garantiza.",
            "Un UUID es un identificador, no un secreto: cualquiera que lo vea puede reutilizarlo. No lo uses como contraseña, clave de API ni token de autenticación.",
          ],
        },
        {
          heading: "Supuestos y casos límite",
          items: [
            "La cantidad se limita a 100 por lote; genera otro lote cuando necesites más.",
            "El formato sin guiones son los mismos 32 dígitos hexadecimales sin separadores, no un identificador distinto.",
            "El formato en mayúsculas solo cambia la presentación; los UUID no distinguen mayúsculas y minúsculas al compararse.",
            "Si el navegador no dispone de la API Web Crypto, la generación se desactiva y aparece una explicación en lugar de una alternativa menos segura.",
          ],
        },
      ],
    },
    hashGenerator: {
      title: "Generador de hash — AppKitX",
      metaDescription:
        "Generador de hash SHA-256, SHA-384 y SHA-512 gratis: hashea texto en tu navegador con Web Crypto y copia resúmenes hexadecimales en minúsculas. Nada se sube.",
      name: "Generador de hash",
      description:
        "Genera hashes SHA-256, SHA-384 y SHA-512 a partir de texto con la API Web Crypto de tu navegador: rápido, local y listo para copiar.",
      cardDescription:
        "Genera hashes SHA-256, SHA-384 y SHA-512 a partir de texto.",
      keywords: [
        "hash",
        "generador de hash",
        "sha-256",
        "sha256",
        "sha-384",
        "sha384",
        "sha-512",
        "sha512",
        "suma de comprobación",
        "resumen",
        "hash de texto",
      ],
      algorithmLegend: "Algoritmo",
      algorithmHint:
        "Cambiar el algoritmo recalcula el hash a partir del texto actual.",
      algorithms: {
        "SHA-256": "SHA-256",
        "SHA-384": "SHA-384",
        "SHA-512": "SHA-512",
      },
      inputLabel: "Texto para hashear",
      inputHint:
        "Entrada UTF-8; los espacios, los saltos de línea y las mayúsculas afectan al resumen.",
      inputPlaceholder: "Pega o escribe texto…",
      generate: "Generar hash",
      clear: "Limpiar",
      outputLabel: "Hash",
      outputPlaceholder: "—",
      outputHint: "La salida hexadecimal en minúsculas aparece aquí.",
      copyHash: "Copiar hash",
      copied: "Copiado al portapapeles.",
      copyFailed:
        "No se pudo copiar. Selecciona el hash y cópialo manualmente.",
      digestSummary: "{algorithm} · {count} caracteres hexadecimales",
      statusGenerating: "Generando hash {algorithm}…",
      errors: {
        empty: "Introduce el texto que quieres hashear.",
        unsupportedTitle: "Web Crypto no está disponible",
        unsupportedBody:
          "Este navegador no ofrece crypto.subtle.digest, así que no se pueden generar hashes. Prueba una versión actual de Chrome, Firefox, Safari o Edge.",
        digestTitle: "No se pudo generar el hash",
        digestBody:
          "El navegador no pudo calcular el resumen. Inténtalo de nuevo o recarga la página.",
      },
      securityTitle: "Hashear no es cifrar",
      securityBody:
        "Los hashes son unidireccionales y no se pueden revertir. SHA-256, SHA-384 y SHA-512 son hashes de propósito general, no algoritmos para almacenar contraseñas. Usa Argon2id, scrypt o bcrypt para contraseñas.",
      privacyTitle: "Calculado localmente",
      privacyBody:
        "Tu texto y los hashes se quedan en este navegador. No se sube, almacena ni envía nada a un servidor.",
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Elige SHA-256, SHA-384 o SHA-512, introduce el texto y pulsa Generar hash. Cambiar el algoritmo recalcula el resumen a partir del mismo texto sin borrarlo.",
            "Copia el resultado hexadecimal en minúsculas cuando lo necesites. El mismo texto y algoritmo producen siempre el mismo resumen; los espacios, los saltos de línea y las mayúsculas forman parte de la entrada.",
          ],
        },
        {
          heading: "Qué es un hash",
          paragraphs: [
            "Un hash criptográfico convierte cualquier entrada en un resumen de longitud fija: 64 caracteres hexadecimales para SHA-256, 96 para SHA-384 y 128 para SHA-512. Un pequeño cambio en la entrada produce un resumen completamente distinto.",
            "Los hashes son unidireccionales: el resumen no se puede revertir para recuperar el texto. Se usan para comprobar integridad, direccionar contenido, firmas digitales y deduplicación, no para ocultar datos legibles.",
          ],
        },
        {
          heading: "Seguridad y contraseñas",
          paragraphs: [
            "Hashear no es cifrar. Los hashes de propósito general como SHA-256, SHA-384 y SHA-512 son rápidos y no llevan sal por diseño; esas propiedades los hacen inadecuados para almacenar contraseñas.",
            "Almacenar contraseñas requiere un algoritmo específico con sal y un factor de trabajo ajustable, como Argon2id, scrypt o bcrypt. No uses esta herramienta para guardar ni verificar contraseñas de usuarios.",
          ],
        },
        {
          heading: "Supuestos y casos límite",
          items: [
            "La entrada se codifica en UTF-8 antes de hashearse, así que los acentos, el texto CJK y los emoji producen el resumen esperado.",
            "Los saltos de línea, los espacios finales y las mayúsculas son significativos: `abc`, `ABC` y `abc ` producen hashes distintos.",
            "La interfaz rechaza la entrada vacía; las funciones SHA-2 tienen un resumen definido para la cadena vacía, pero esta página exige texto.",
            "La salida hexadecimal siempre está en minúsculas. Compara el resumen completo, no un prefijo corto, al comprobar la integridad.",
            "Para codificar un hash y transportarlo, usa el [codificador Base64](/base64-encoder); para crear un identificador en lugar de un resumen, usa el [generador de UUID](/uuid-generator); para un secreto como una contraseña, usa el [generador de contraseñas](/password-generator) en lugar de un hash rápido.",
          ],
        },
      ],
    },
    randomNumberGenerator: {
      title: "Generador de números aleatorios — AppKitX",
      metaDescription:
        "Generador de números aleatorios gratis: elige enteros en cualquier rango inclusivo, crea hasta 100 a la vez, permite repeticiones o valores únicos y ordena los resultados. Funciona en tu navegador.",
      name: "Generador de números aleatorios",
      description:
        "Genera números enteros aleatorios en un rango inclusivo, con hasta 100 valores por lote, modo único, ordenación y copia con un clic.",
      cardDescription:
        "Elige números enteros aleatorios en cualquier rango, con opciones de valores únicos y orden.",
      keywords: [
        "número aleatorio",
        "números aleatorios",
        "generador de números aleatorios",
        "entero aleatorio",
        "rng",
        "sorteo",
        "números de lotería",
        "dado",
        "muestra aleatoria",
        "elegir un número",
      ],
      rangeHeading: "Rango",
      minimumLabel: "Mínimo",
      maximumLabel: "Máximo",
      quantityLabel: "Cuántos números",
      quantityHint: "Elige de 1 a 100.",
      optionsHeading: "Opciones",
      uniqueLabel: "Números únicos",
      uniqueHint: "Sin repeticiones. Se aplica la próxima vez que generes.",
      sortLabel: "Orden ascendente",
      sortHint: "Reordena los números en pantalla y en los nuevos lotes.",
      generate: "Generar números",
      clear: "Restablecer",
      resultsHeading: "Números generados",
      countOne: "{count} número generado",
      countMany: "{count} números generados",
      copyNumber: "Copiar número {index}",
      copyAll: "Copiar todo",
      copied: "Copiado al portapapeles.",
      copyFailed:
        "No se pudo copiar. Selecciona el número y cópialo manualmente.",
      emptyTitle: "Aún no hay números",
      emptyBody:
        "Define un rango y una cantidad, y genera. Todo se queda en este navegador.",
      privacyTitle: "Generados localmente",
      privacyBody:
        "Los números proceden del generador aleatorio de tu navegador. No se envía nada a un servidor ni se guarda nada.",
      errors: {
        minRequired: "Introduce un valor mínimo.",
        maxRequired: "Introduce un valor máximo.",
        quantityRequired: "Introduce una cantidad.",
        integerInvalid: "Introduce un número entero.",
        integerUnsafe: "Introduce un número entero dentro del rango seguro.",
        quantityRange: "Introduce un número entero del 1 al 100.",
        rangeOrder: "El máximo debe ser mayor o igual que el mínimo.",
        uniqueCapacity:
          "El modo único necesita al menos {count} valores posibles. Este rango solo tiene {available}.",
        unsupportedTitle: "La generación aleatoria no está disponible",
        unsupportedBody:
          "Este navegador no ofrece un generador de números aleatorios seguro, así que no se pueden generar números. Prueba una versión actual de Chrome, Firefox, Safari o Edge.",
        randomSource:
          "No se pudieron generar los números: la fuente aleatoria del navegador no está disponible.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Define el menor y el mayor de los números enteros que quieres, elige cuántos valores generar y pulsa Generar números. Ambos extremos están incluidos, así que un rango de 1 a 6 puede devolver un 1 o un 6.",
            "Las repeticiones se permiten de forma predeterminada. Activa Números únicos cuando necesites una muestra sin repetidos; la herramienta rechaza una cantidad mayor que el rango en lugar de devolver valores duplicados.",
          ],
        },
        {
          heading: "Aleatoriedad y sesgo",
          paragraphs: [
            "Los números proceden de `crypto.getRandomValues()`, la fuente aleatoria segura del navegador, y nunca de `Math.random()`. Cada extracción usa muestreo por rechazo: se descartan los patrones de bytes que superan el mayor múltiplo exacto del rango, así que ningún valor sale favorecido. Los cálculos del rango usan enteros, no coma flotante.",
            "El modo único extrae sin reemplazo barajando solo las posiciones necesarias, así que sigue siendo eficiente aunque el rango contenga billones de valores.",
          ],
        },
        {
          heading: "Cómo usar los resultados",
          paragraphs: [
            "Orden ascendente solo cambia el orden de presentación, así que puedes leer el mismo lote de menor a mayor sin volver a generarlo. Copia un valor desde su fila o todo el lote con Copiar todo.",
            "Los valores generados y el rango se quedan en la página. No se sube nada, no se guarda nada y no se envía nada a analíticas. Para crear identificadores, usa el [generador de UUID](/uuid-generator); para comprobar archivos descargados, usa el [generador de hash](/hash-generator); para crear un secreto fuerte, usa el [generador de contraseñas](/password-generator).",
          ],
        },
        {
          heading: "Supuestos y casos límite",
          items: [
            "El mínimo y el máximo deben ser números enteros dentro del rango seguro de JavaScript: de -9.007.199.254.740.991 a 9.007.199.254.740.991.",
            "El cero y los valores negativos son válidos; un rango puede cruzar el cero.",
            "Hasta 100 números por lote. Vuelve a generar para obtener otro lote.",
            "Si el navegador no puede ofrecer una fuente aleatoria, la generación se desactiva en lugar de usar un método menos seguro.",
          ],
        },
      ],
    },
    passwordGenerator: {
      title: "Generador de contraseñas — AppKitX",
      metaDescription:
        "Generador de contraseñas gratis: crea contraseñas aleatorias en tu navegador con Web Crypto, elige longitud y conjuntos de caracteres, excluye caracteres ambiguos y cópialas con una estimación de entropía y fortaleza.",
      name: "Generador de contraseñas",
      description:
        "Genera contraseñas aleatorias con la fuente criptográfica de tu navegador, longitud y conjuntos de caracteres seleccionables y una estimación de entropía; nada sale de esta página.",
      cardDescription:
        "Genera contraseñas aleatorias con conjuntos de caracteres seleccionables y una estimación de entropía.",
      keywords: [
        "contraseña",
        "generador de contraseñas",
        "contraseña segura",
        "contraseña aleatoria",
        "clave segura",
        "frase de contraseña",
        "conjuntos de caracteres",
        "entropía",
      ],
      lengthLabel: "Longitud de la contraseña",
      lengthHint: "Elige entre 8 y 64 caracteres. Por defecto, 16.",
      charsetsLegend: "Conjuntos de caracteres",
      lowercaseLabel: "Letras minúsculas",
      lowercaseHint: "a–z",
      uppercaseLabel: "Letras mayúsculas",
      uppercaseHint: "A–Z",
      numbersLabel: "Números",
      numbersHint: "0–9",
      symbolsLabel: "Símbolos",
      symbolsHint: "Puntuación ASCII común.",
      excludeAmbiguousLabel: "Excluir caracteres ambiguos",
      excludeAmbiguousHint:
        "Omite 0, O, 1, l e I para que la contraseña sea más fácil de leer en voz alta.",
      generate: "Generar contraseña",
      copy: "Copiar contraseña",
      copied: "Copiado al portapapeles.",
      copyFailed:
        "No se pudo copiar: selecciona la contraseña y cópiala manualmente.",
      resultsHeading: "Contraseña generada",
      strengthLabel: "Fortaleza",
      strengthLabels: {
        weak: "Débil",
        fair: "Aceptable",
        strong: "Fuerte",
        veryStrong: "Muy fuerte",
      },
      entropyValue: "{bits} bits de entropía estimada",
      entropyCaption:
        "Se estima a partir de la longitud de la contraseña y del tamaño del conjunto de caracteres seleccionado. Es una orientación, no una garantía.",
      privacyTitle: "Generada localmente",
      privacyBody:
        "Las contraseñas proceden del generador aleatorio Web Crypto de tu navegador. No se envían a ningún servidor, no se guardan ni se registran; copia la contraseña antes de cerrar o recargar la página.",
      errors: {
        length: "Introduce un número entero del 8 al 64.",
        charsets: "Selecciona al menos un conjunto de caracteres.",
        unsupportedTitle: "Web Crypto no está disponible",
        unsupportedBody:
          "Este navegador no ofrece un generador criptográfico de números aleatorios, así que no se pueden crear contraseñas seguras. Prueba una versión actual de Chrome, Firefox, Safari o Edge.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Elige una longitud de 8 a 64, marca al menos un conjunto de caracteres y pulsa Generar contraseña. Se toma al menos un carácter de cada conjunto seleccionado, el resto procede del conjunto combinado y el resultado se mezcla antes de mostrarse.",
          ],
        },
        {
          heading: "Entropía y fortaleza",
          paragraphs: [
            "La entropía estimada multiplica la longitud de la contraseña por el logaritmo en base 2 del tamaño del conjunto de caracteres. Añadir longitud suele aumentar la fortaleza más rápido que añadir caracteres poco habituales, porque cada carácter extra multiplica el número de combinaciones posibles.",
            "Las etiquetas son una orientación aproximada, no una garantía. La seguridad real también depende de usar una contraseña única para cada cuenta, guardarla en un gestor de contraseñas y activar la autenticación multifactor cuando esté disponible. Una frase de contraseña larga formada por palabras sin relación también puede ser fuerte.",
          ],
        },
        {
          heading: "Usar las contraseñas con seguridad",
          paragraphs: [
            "No reutilices una contraseña entre servicios y no envíes contraseñas generadas por correo electrónico o chat. Pega el valor directamente en el campo de contraseña del servicio o en tu gestor de contraseñas. Las contraseñas de cuenta deben guardarse con un algoritmo lento y con sal para hash de contraseñas, como Argon2, scrypt o bcrypt; un resumen rápido del [generador de hash](/hash-generator) sirve para sumas de comprobación, no para almacenar contraseñas. Para un identificador aleatorio en lugar de un secreto, consulta el [generador de UUID](/uuid-generator) o usa el [generador de números aleatorios](/random-number-generator) para obtener números sin sesgo.",
          ],
        },
        {
          heading: "Privacidad y supuestos",
          paragraphs: [
            "El generador funciona por completo en esta página. Ninguna contraseña se sube, se guarda en el almacenamiento local, se escribe en cookies ni se incluye en eventos de analítica. Recargar o cerrar la página borra el valor mostrado.",
          ],
          items: [
            "La longitud debe ser un número entero del 8 al 64; por defecto es 16.",
            "Debe quedar seleccionado al menos un conjunto de caracteres, y se incluye al menos un carácter de cada conjunto seleccionado.",
            "Los símbolos proceden de un conjunto fijo de puntuación ASCII y las contraseñas no contienen espacios.",
            "Si Web Crypto no está disponible, la generación se detiene en lugar de recurrir a una fuente aleatoria más débil.",
          ],
        },
      ],
    },
    wordCounter: {
      title: "Contador de palabras — AppKitX",
      metaDescription:
        "Contador de palabras gratis: cuenta palabras, caracteres, frases, párrafos y líneas mientras escribes, con tiempo estimado de lectura y de habla. Nada se sube.",
      name: "Contador de palabras",
      description:
        "Cuenta palabras, caracteres, frases, párrafos y líneas mientras escribes, con tiempo estimado de lectura y de habla, todo en tu navegador.",
      cardDescription:
        "Cuenta palabras, caracteres, frases y tiempo de lectura mientras escribes.",
      keywords: [
        "contador de palabras",
        "contar palabras",
        "recuento de palabras",
        "palabras",
        "contador de caracteres",
        "contar caracteres",
        "frases",
        "párrafos",
        "tiempo de lectura",
        "tiempo de habla",
        "estadísticas de texto",
      ],
      inputLabel: "Tu texto",
      inputHint:
        "Pega o escribe texto; las estadísticas se actualizan al momento.",
      inputPlaceholder: "Pega o escribe tu texto aquí…",
      copyText: "Copiar texto",
      copySuccess: "Texto copiado al portapapeles.",
      copyFailure:
        "No se pudo copiar el texto. Selecciónalo y cópialo manualmente.",
      statsHeading: "Estadísticas",
      statsHint:
        "Las palabras cuentan secuencias Unicode de letras, marcas y números; los caracteres cuentan caracteres percibidos por el usuario, no bytes.",
      emptyHint:
        "Empieza a escribir o pega texto para ver los recuentos en vivo.",
      stats: {
        characters: "Caracteres",
        charactersNoSpaces: "Caracteres (sin espacios)",
        words: "Palabras",
        sentences: "Frases",
        paragraphs: "Párrafos",
        lines: "Líneas",
        readingTime: "Tiempo de lectura",
        speakingTime: "Tiempo de habla",
      },
      duration: {
        seconds: "{seconds} s",
        minutes: "{minutes} min",
        minutesSeconds: "{minutes} min {seconds} s",
      },
      privacyTitle: "Contado en tu navegador",
      privacyBody:
        "Tu texto se analiza localmente y nunca se sube, se almacena ni se envía a un servicio de terceros.",
      sections: [
        {
          heading: "Cómo se cuenta",
          paragraphs: [
            "Las palabras se cuentan como secuencias Unicode de letras, marcas combinantes, dígitos y números. Los apóstrofos internos y los separadores decimales permanecen dentro de una palabra; los guiones separan palabras; el contenido formado solo por puntuación o emoji cuenta como cero. Las mayúsculas y minúsculas nunca cambian un recuento; para cambiarlas, usa el [conversor de mayúsculas y minúsculas](/case-converter).",
            "Los caracteres son caracteres percibidos por el usuario, así que un emoji o una letra acentuada cuenta una vez aunque use varias unidades de código. El recuento sin espacios excluye espacios, tabulaciones y saltos de línea. Los navegadores sin `Intl.Segmenter` usan una alternativa integrada para marcas combinantes, selectores de variación, modificadores de emoji, secuencias con zero-width joiner, banderas de indicadores regionales, secuencias de etiquetas y pares CRLF; secuencias poco frecuentes como la composición de jamo hangul aún pueden diferir de la segmentación Unicode completa.",
          ],
        },
        {
          heading: "Frases, párrafos y líneas",
          paragraphs: [
            "Una frase termina en `.`, `!`, `?`, `…`, `।`, `॥` o `۔` cuando va seguido de un espacio o del final de un párrafo. Los puntos y los signos de exclamación e interrogación CJK (`。`, `！`, `？`) también terminan una frase aunque no haya un espacio después. Los signos consecutivos cuentan una vez y los puntos decimales o la puntuación dentro de una URL no dividen la frase. Las abreviaturas como `Dr.` se tratan como final de frase porque no se pueden detectar con fiabilidad.",
            "Los párrafos se separan con líneas en blanco; los saltos de línea simples permanecen dentro de un párrafo. Las líneas solo cuentan si no están vacías.",
          ],
        },
        {
          heading: "Tiempo de lectura y de habla",
          paragraphs: [
            "El tiempo de lectura supone 200 palabras por minuto y el de habla, 130 palabras por minuto. Ambos se redondean al segundo más cercano, con un mínimo de un segundo para texto no vacío. Son estimaciones para planificar, no mediciones de una persona concreta.",
          ],
        },
        {
          heading: "Notas multilingües",
          paragraphs: [
            "Los acentos y los signos de apertura del español no necesitan un tratamiento especial. Las palabras en hindi separadas por espacios se cuentan individualmente y `।` termina una frase. Las escrituras que no separan palabras con espacios, como el chino y el japonés, se cuentan como secuencias entre espacios y puntuación; los límites exactos de palabra en esas escrituras son una decisión lingüística, así que el recuento es una aproximación coherente y no una segmentación de diccionario.",
            "Los emoji son caracteres, pero no palabras. La herramienta nunca trata un símbolo o una puntuación como palabra solo porque sea visible.",
          ],
        },
        {
          heading: "Privacidad",
          paragraphs: [
            "El recuento ocurre por completo en esta página. Nada de lo que pegas se sube, se guarda en el almacenamiento del navegador ni se incluye en un evento de analítica.",
          ],
        },
      ],
    },
    characterCounter: {
      title: "Contador de caracteres — AppKitX",
      metaDescription:
        "Contador de caracteres gratis: cuenta caracteres con y sin espacios, palabras, frases, párrafos, líneas y tiempo de lectura mientras escribes. Compatible con Unicode y todo en tu navegador.",
      name: "Contador de caracteres",
      description:
        "Cuenta puntos de código Unicode, palabras, frases, párrafos, líneas y tiempo de lectura al instante, sin que el texto salga de la página.",
      cardDescription:
        "Cuenta caracteres, palabras, frases, párrafos y tiempo de lectura al instante.",
      keywords: [
        "contador de caracteres",
        "contar caracteres",
        "número de caracteres",
        "contador de letras",
        "caracteres con espacios",
        "caracteres sin espacios",
        "contador de palabras y caracteres",
        "contador de texto",
        "caracteres unicode",
      ],
      inputLabel: "Tu texto",
      inputPlaceholder: "Escribe o pega tu texto aquí…",
      inputHint:
        "Sin límite de longitud. Los recuentos se actualizan mientras escribes.",
      copyText: "Copiar texto",
      clearText: "Borrar texto",
      copySuccess: "Texto copiado al portapapeles.",
      copyFailure:
        "No se pudo copiar. Selecciona el texto y cópialo manualmente.",
      statsHeading: "Recuento en vivo",
      statsHint: "Todos los recuentos se actualizan mientras escribes.",
      readingNote:
        "El tiempo de lectura supone 200 palabras por minuto y se redondea hacia arriba; cualquier texto con contenido muestra al menos un minuto.",
      countOne: "{count} carácter",
      countMany: "{count} caracteres",
      emptyTitle: "Aún no hay nada que contar",
      emptyBody:
        "Empieza a escribir o pega texto arriba. Los recuentos aparecen aquí mientras avanzas.",
      liveSummary: "Caracteres: {characters}. Palabras: {words}.",
      stats: {
        characters: "Caracteres",
        charactersNoSpaces: "Caracteres sin espacios",
        words: "Palabras",
        sentences: "Frases",
        paragraphs: "Párrafos",
        lines: "Líneas",
        readingTime: "Tiempo de lectura",
      },
      readingValue: "{minutes} min",
      privacyTitle: "Contado localmente",
      privacyBody:
        "Tu texto nunca sale de este navegador. No se sube, no se guarda y no se envía a analíticas.",
      sections: [
        {
          heading: "Qué se cuenta",
          paragraphs: [
            "El panel actualiza siete recuentos mientras escribes: caracteres totales, caracteres sin espacios, palabras, frases, párrafos, líneas y tiempo de lectura estimado.",
          ],
        },
        {
          heading: "Caracteres y Unicode",
          paragraphs: [
            "Los caracteres son puntos de código Unicode, no unidades UTF-16 ni grupos de grafemas percibidos por el usuario. Una bandera son dos puntos de código y un emoji de familia unido con cero anchos es cinco. Una `é` precompuesta es un punto de código; una `e` seguida de un acento combinado son dos. Por eso el recuento puede diferir de lo que un procesador de textos llama «caracteres».",
            "El recuento sin espacios elimina todos los puntos de código de espacio en blanco Unicode: espacios, tabuladores, saltos de línea y espacios no separables. El texto original nunca se normaliza ni se reescribe.",
          ],
        },
        {
          heading: "Palabras y frases",
          paragraphs: [
            "Los límites de palabra y frase proceden de `Intl.Segmenter` del navegador, que entiende Unicode y maneja español con acentos, texto mezclado y escrituras sin espacios. Los números cuentan como palabras; la puntuación y los emoji no. Abreviaturas como `Dr.` pueden tratarse como final de frase porque la segmentación ICU no detecta todas las abreviaturas.",
            "Si el navegador no dispone de `Intl.Segmenter`, se usa una alternativa integrada basada en expresiones regulares Unicode; algunas escrituras poco habituales pueden segmentarse de forma algo distinta.",
          ],
        },
        {
          heading: "Párrafos, líneas y tiempo de lectura",
          paragraphs: [
            "Los párrafos son bloques con contenido separados por una o más líneas en blanco; un solo salto de línea permanece dentro del párrafo. Las líneas se delimitan con LF, CRLF o CR, y cada salto explícito cuenta: `a` seguido de un salto son dos líneas, mientras que un editor vacío tiene cero.",
            "El tiempo de lectura supone 200 palabras por minuto, se redondea al minuto completo y muestra al menos un minuto para cualquier texto que no sea solo espacios en blanco. Es una estimación para planificar, no una medición.",
            "Para cambiar mayúsculas y minúsculas sin cambiar el significado, usa el [conversor de mayúsculas](/case-converter); para recuentos de palabras y tiempo de habla con caracteres percibidos, usa el [contador de palabras](/word-counter).",
          ],
        },
        {
          heading: "Privacidad",
          paragraphs: [
            "El recuento ocurre por completo en esta página. Nada de lo que pegues se sube, se guarda en el almacenamiento del navegador ni se incluye en un evento de analíticas.",
          ],
        },
      ],
    },
    caseConverter: {
      title: "Conversor de mayúsculas y minúsculas — AppKitX",
      metaDescription:
        "Conversor de mayúsculas y minúsculas gratis: cambia texto a MAYÚSCULAS, minúsculas, tipo título, tipo oración, camelCase, PascalCase, snake_case, kebab-case y más, en tu navegador.",
      name: "Conversor de mayúsculas y minúsculas",
      description:
        "Convierte texto a mayúsculas, minúsculas, tipo título, tipo oración, camelCase, PascalCase, snake_case, kebab-case y más al instante, en tu navegador.",
      cardDescription:
        "Convierte texto a mayúsculas, minúsculas, tipo título, camelCase y más.",
      keywords: [
        "conversor de mayúsculas",
        "mayúsculas",
        "minúsculas",
        "tipo título",
        "tipo oración",
        "tipo capitalizado",
        "camelcase",
        "pascalcase",
        "snake case",
        "kebab case",
        "constant case",
        "alternado",
        "cambiar mayúsculas",
        "formato de texto",
      ],
      inputLabel: "Tu texto",
      inputHint: "Pega o escribe texto; el resultado se actualiza al momento.",
      inputPlaceholder: "Pega o escribe el texto que quieres convertir…",
      modeLabel: "Conversión",
      modeHint: "Cambiar de modo nunca modifica tu texto original.",
      modes: {
        uppercase: "MAYÚSCULAS",
        lowercase: "minúsculas",
        title: "Tipo título",
        sentence: "Tipo oración",
        capitalized: "Tipo capitalizado",
        camel: "camelCase",
        pascal: "PascalCase",
        snake: "snake_case",
        kebab: "kebab-case",
        constant: "CONSTANT_CASE",
        alternating: "Alternado",
      },
      outputLabel: "Texto convertido",
      outputHint:
        "Resultado de solo lectura. Cópialo o cambia de modo sin modificar tu texto.",
      outputPlaceholder: "El texto convertido aparece aquí.",
      copyOutput: "Copiar resultado",
      copySuccess: "Resultado copiado al portapapeles.",
      copyFailure:
        "No se pudo copiar el resultado. Selecciónalo y cópialo manualmente.",
      privacyTitle: "Convertido en tu navegador",
      privacyBody:
        "Tu texto se convierte localmente y nunca se sube, se almacena ni se envía a un servicio de terceros.",
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Pega o escribe en el panel de entrada y elige una conversión. El resultado se actualiza al momento y es de solo lectura, así que cambiar de modo siempre parte de tu texto original. Usa Copiar resultado para reutilizarlo. Para medir la longitud o el tiempo de lectura del resultado, usa el [contador de palabras](/word-counter).",
          ],
        },
        {
          heading: "Modos de texto",
          paragraphs: [
            "El tipo oración pasa el texto a minúsculas y pone en mayúscula la primera letra de cada línea y de cada frase. El tipo capitalizado pone en mayúscula todas las palabras, incluidas las cortas como «de» y «la». El tipo título mantiene en minúscula una lista breve de artículos, conjunciones y preposiciones del inglés y del español, salvo que sean la primera o la última palabra de una línea o sigan a dos puntos o al final de una frase.",
            "El modo alternado cambia las mayúsculas y minúsculas de cada letra por turno; los espacios y la puntuación no cuentan como letras.",
          ],
        },
        {
          heading: "Modos de programación",
          paragraphs: [
            "camelCase, PascalCase, snake_case, kebab-case y CONSTANT_CASE dividen el texto en palabras y las unen con la convención elegida. Se eliminan la puntuación y los saltos de línea, se descartan los apóstrofos y los límites de camel/Pascal como `helloWorld` o `HTTPServer` se separan antes de convertir.",
          ],
        },
        {
          heading: "Unicode y limitaciones",
          paragraphs: [
            "Las mayúsculas y minúsculas usan las asignaciones Unicode predeterminadas del navegador. Las letras acentuadas del español, el cirílico y el griego cambian de caja; las escrituras sin mayúsculas, como el devanagari, el chino y el árabe, no cambian con los modos de texto. Los modos de programación siguen eliminando sus espacios al unir palabras.",
            "Los nombres propios y las siglas no se deducen: los modos título y capitalizado pasan el resto de cada palabra a minúsculas, así que `AppKitX` se convierte en `Appkitx`. La `i` con punto y sin punto del turco siguen la asignación Unicode predeterminada, no las reglas locales del turco.",
            "El tipo oración trata abreviaturas como `Dr.` como final de frase porque no se pueden detectar con fiabilidad.",
          ],
        },
        {
          heading: "Privacidad",
          paragraphs: [
            "La conversión ocurre por completo en esta página. Nada de lo que pegas se sube, se guarda en el almacenamiento del navegador ni se incluye en un evento de analítica.",
          ],
        },
      ],
    },
    dateCalculator: {
      title: "Calculadora de fechas — AppKitX",
      metaDescription:
        "Calculadora de fechas gratis: cuenta los días entre dos fechas o suma y resta días, semanas, meses y años, con ajuste de fin de mes y el día de la semana.",
      name: "Calculadora de fechas",
      description:
        "Cuenta los días entre dos fechas o suma y resta días, semanas, meses y años.",
      cardDescription: "Días entre fechas, sumar o restar tiempo.",
      keywords: [
        "fecha",
        "días entre",
        "diferencia",
        "sumar",
        "restar",
        "semanas",
        "meses",
        "años",
        "duración",
      ],
      modeLegend: "Modo",
      modes: {
        difference: { optionLabel: "Diferencia" },
        shift: { optionLabel: "Sumar o restar" },
      },
      startLabel: "Fecha de inicio",
      endLabel: "Fecha de fin",
      dateLabel: "Fecha",
      amountLabel: "Cantidad",
      amountHint: "Un número entero; las cantidades negativas restan.",
      unitLabel: "Unidad",
      units: {
        days: "Días",
        weeks: "Semanas",
        months: "Meses",
        years: "Años",
      },
      daysLabel: "Días entre",
      breakdownLabel: "Años, meses y días",
      resultDateLabel: "Fecha resultante",
      weekdayLabel: "Día de la semana",
      errors: {
        emptyStart: "Introduce una fecha de inicio.",
        emptyEnd: "Introduce una fecha de fin.",
        emptyDate: "Introduce una fecha.",
        invalidStart: "Introduce una fecha de inicio válida.",
        invalidEnd: "Introduce una fecha de fin válida.",
        invalidDate: "Introduce una fecha válida.",
        amountRange: "Introduce un número entero.",
        resultRange:
          "La fecha resultante está fuera del rango admitido. Ajusta la fecha o la cantidad.",
      },
      differenceCaption: "De {from} a {to}.",
      shiftAddCaption: "Resultado de sumar {amount} a {date}.",
      shiftSubtractCaption: "Resultado de restar {amount} a {date}.",
      differenceCopy:
        "{days} entre {from} y {to}.\nAños, meses y días: {breakdown}",
      shiftCopy: "{date} ({weekday})",
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Elige Diferencia para contar los días entre dos fechas, o Sumar o restar para desplazar una fecha en días, semanas, meses o años. Introduce las fechas, pulsa Calcular y el resultado aparece debajo: todo se ejecuta en tu navegador.",
          ],
        },
        {
          heading: "Contar los días entre fechas",
          paragraphs: [
            "La diferencia es un recuento exclusivo de días: del 1 de enero al 2 de enero hay un día, y la misma fecha son cero. Si inviertes las fechas, la respuesta es la misma: el recuento siempre es absoluto.",
            "Bajo el recuento de días, el resultado también desglosa el intervalo en años, meses y días de calendario completos, con la misma aritmética de meses que el modo de sumar o restar.",
          ],
        },
        {
          heading: "Sumar y restar tiempo",
          paragraphs: [
            "Los días y las semanas suman recuentos exactos de días, así que no les afectan las longitudes de los meses. Los meses y los años avanzan meses de calendario completos y se ajustan al último día válido del mes de destino: `31 de enero + 1 mes` es `28 de febrero`, o `29 de febrero` en un año bisiesto.",
            "Introduce una cantidad negativa para restar: `31 de marzo − 1 mes` es `28 de febrero`, o `29 de febrero` en un año bisiesto, con el mismo ajuste aplicado hacia atrás.",
          ],
        },
        {
          heading: "Supuestos y casos límite",
          items: [
            "Las fechas se tratan como fechas de calendario simples — `2026-03-01` — sin hora del día ni zona horaria, así que los cambios de horario de verano nunca desplazan un resultado.",
            "Las cantidades son números enteros; las cantidades negativas restan. Las cantidades fraccionarias se rechazan con un mensaje en línea.",
            "El resultado incluye el día de la semana de la fecha resultante en el modo de sumar o restar.",
            "El ajuste de fin de mes se aplica siempre que se mueven meses o años: `31 de agosto + 1 mes` es `30 de septiembre`, y `29 de febrero de 2024 + 1 año` es `28 de febrero de 2025`.",
            "Las fechas admitidas van del `0001-01-01` al `275759-12-31`; los resultados fuera de ese rango se rechazan con un mensaje en línea en lugar de una fecha no válida.",
            "No se sube nada: el cálculo se ejecuta por completo en tu navegador.",
          ],
        },
      ],
    },
    timeZoneConverter: {
      title: "Conversor de zonas horarias — AppKitX",
      metaDescription:
        "Conversor de zonas horarias gratis: convierte una fecha y hora entre las principales zonas horarias IANA, con desfases UTC, cambios de fecha y avisos de horario de verano.",
      name: "Conversor de zonas horarias",
      description:
        "Convierte una fecha y hora entre zonas horarias, con desfases UTC precisos, cambios de fecha y avisos de horario de verano.",
      cardDescription:
        "Convierte una fecha y hora entre zonas horarias con desfases UTC y avisos de horario de verano.",
      keywords: [
        "conversor de zonas horarias",
        "calculadora de zonas horarias",
        "diferencia horaria entre ciudades",
        "convertir hora entre países",
        "horario de verano",
        "cambio de hora",
        "hora UTC",
        "conversor horario",
        "reunión entre zonas horarias",
        "hora en nueva york",
        "hora en tokio",
      ],
      dateLabel: "Fecha",
      dateHint:
        "La fecha en la zona horaria de origen. Por defecto, la de hoy en este dispositivo.",
      timeLabel: "Hora",
      timeHint:
        "La hora local en la zona horaria de origen. Por defecto, la hora actual de este dispositivo.",
      sourceZoneLabel: "Zona horaria de origen",
      sourceZoneHint:
        "La zona horaria en la que se introducen la fecha y la hora.",
      targetZoneLabel: "Zona horaria de destino",
      targetZoneHint: "La zona horaria a la que quieres convertir.",
      useCurrentTime: "Usar la hora actual",
      convertedTimeLabel: "Hora convertida",
      convertedDateLabel: "Fecha convertida",
      weekdayLabel: "Día de la semana",
      sourceOffsetLabel: "Desfase UTC de origen",
      targetOffsetLabel: "Desfase UTC de destino",
      differenceLabel: "Diferencia horaria",
      dayChangeLabel: "Cambio de día",
      sourceSummaryLabel: "Origen",
      targetSummaryLabel: "Destino",
      summaryLine: "{time}, {date} — {label} ({zone})",
      deviceZoneSuffix: "dispositivo",
      zoneLabels: {
        UTC: "UTC",
        "America/New_York": "Nueva York",
        "America/Los_Angeles": "Los Ángeles",
        "America/Chicago": "Chicago",
        "America/Toronto": "Toronto",
        "Europe/London": "Londres",
        "Europe/Madrid": "Madrid",
        "Europe/Paris": "París",
        "Europe/Berlin": "Berlín",
        "Asia/Kolkata": "Calcuta",
        "Asia/Kathmandu": "Katmandú",
        "Asia/Dubai": "Dubái",
        "Asia/Singapore": "Singapur",
        "Asia/Tokyo": "Tokio",
        "Asia/Shanghai": "Shanghái",
        "Australia/Sydney": "Sídney",
        "Pacific/Auckland": "Auckland",
        "Pacific/Chatham": "Chatham",
        "Africa/Johannesburg": "Johannesburgo",
        "America/Sao_Paulo": "São Paulo",
      },
      sameDay: "Mismo día",
      nextDay: "Día siguiente",
      previousDay: "Día anterior",
      daysAhead: "{count} días después",
      daysBehind: "{count} días antes",
      sameTime: "Misma hora",
      differenceAhead: "{duration} por delante",
      differenceBehind: "{duration} por detrás",
      durationHours: "{hours} h",
      durationMinutes: "{minutes} min",
      durationHoursMinutes: "{hours} h {minutes} min",
      dstGap:
        "Esa hora local no existe en {zone} porque los relojes se adelantan {duration} por el horario de verano. Elige una hora local válida.",
      dstAmbiguous:
        "Esa hora local ocurre dos veces en {zone} porque los relojes se atrasan por el horario de verano. Se seleccionó la primera ocurrencia ({offset}).",
      dataNote:
        "Los desfases y las reglas de horario de verano provienen de los datos de zonas horarias de tu navegador. Las fechas admitidas van de 1900 a 2100.",
      comparisonHeading: "Principales zonas horarias",
      comparisonHint:
        "El mismo instante en zonas de referencia fijas. Las horas son locales y pueden caer en otra fecha.",
      comparisonEmpty:
        "Introduce una fecha y hora válidas para ver la comparación.",
      comparisonScrollLabel:
        "Tabla desplazable de comparación de zonas horarias",
      comparisonCaption: "Comparación de zonas horarias",
      comparisonHeaders: {
        zone: "Zona horaria",
        date: "Fecha",
        time: "Hora",
        offset: "Desfase UTC",
        day: "Día",
      },
      copySummary: "Copiar resumen",
      copyText:
        "Conversión de zona horaria\n{sourceTime}, {sourceDate} — {sourceLabel} ({sourceZone})\n→ {targetTime}, {targetDate} — {targetLabel} ({targetZone})\nDesfase de origen: {sourceOffset}\nDesfase de destino: {targetOffset}\nDiferencia horaria: {difference}",
      copyAmbiguousLine:
        "Horario de verano: esta hora local ocurre dos veces; se seleccionó la primera ocurrencia ({offset}).",
      caption:
        "Convertido desde las {sourceTime} del {sourceDate} en {sourceLabel}.",
      errors: {
        date: "Escribe una fecha válida.",
        dateRange: "Escribe una fecha entre 1900 y 2100.",
        time: "Escribe una hora válida.",
        sourceZone: "Elige una zona horaria de origen admitida.",
        targetZone: "Elige una zona horaria de destino admitida.",
        unexpected:
          "No se pudo completar la conversión. Revisa la fecha, la hora y las zonas horarias.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Elige la fecha, la hora y la zona horaria de origen, y después la zona de destino. El conversor interpreta la fecha y la hora como una hora local en la zona de origen y encuentra el instante UTC correspondiente. Luego muestra ese instante en la zona de destino, con ambos desfases UTC.",
            "Al cambiar cualquier dato se borra el resultado anterior para que las cifras en pantalla siempre correspondan a los valores actuales. Todo se ejecuta en tu navegador.",
          ],
        },
        {
          heading: "Horario de verano: huecos y repeticiones",
          paragraphs: [
            "Cuando los relojes se adelantan, algunas horas locales nunca ocurren. Por ejemplo, las 02:30 del 8 de marzo de 2026 no existen en Nueva York. El conversor rechaza una hora dentro de ese hueco y te pide que elijas una hora local válida; nunca desplaza el resultado en silencio.",
            "Cuando los relojes se atrasan, algunas horas locales ocurren dos veces. Por ejemplo, las 01:30 del 1 de noviembre de 2026 ocurren dos veces en Nueva York. El conversor selecciona la primera ocurrencia, muestra qué desfase UTC se usó y te avisa de que la hora local era ambigua.",
          ],
        },
        {
          heading: "Desfases y tabla de comparación",
          paragraphs: [
            "Los desfases se calculan para el instante convertido, no para hoy, así que las fechas de verano e invierno pueden mostrar desfases distintos. Se admiten desfases de media hora y de cuarto de hora como UTC+05:30, UTC+05:45 y UTC+12:45.",
            "La tabla de comparación muestra el mismo instante en zonas de referencia fijas. Una fila puede caer en el día anterior o siguiente respecto a tu fecha de origen.",
          ],
        },
        {
          heading: "Supuestos y límites",
          items: [
            "Las reglas y los desfases de las zonas horarias provienen de los datos IANA del navegador. El conversor no incluye su propia base de datos de zonas horarias.",
            "Las fechas admitidas van de 1900 a 2100. No se puede garantizar la exactitud histórica anterior a los datos disponibles en el navegador.",
            "La herramienta convierte un instante cada vez. No planifica reuniones, no resalta horas laborables, no crea eventos de calendario ni convierte horarios recurrentes.",
            "La lista seleccionada cubre zonas principales y la zona de tu dispositivo. Los identificadores IANA se usan internamente; abreviaturas como EST o IST no se tratan como nombres únicos de zona.",
          ],
        },
        {
          heading: "Privacidad",
          paragraphs: [
            "Todo se calcula en tu navegador. Tus fechas, horas y zonas horarias seleccionadas nunca se suben, se guardan en el almacenamiento del navegador ni se envían a un servicio de terceros.",
          ],
        },
      ],
    },
    ageCalculator: {
      title: "Calculadora de edad — AppKitX",
      metaDescription:
        "Calculadora de edad gratis: calcula la edad en años, meses y días a partir de la fecha de nacimiento, además de los días vividos, a fecha de hoy.",
      name: "Calculadora de edad",
      description:
        "Calcula la edad en años, meses y días a partir de una fecha de nacimiento, además de los días vividos.",
      cardDescription:
        "Edad en años, meses y días desde la fecha de nacimiento.",
      keywords: [
        "edad",
        "cumpleaños",
        "fecha de nacimiento",
        "cuántos años",
        "años",
        "meses",
        "días",
      ],
      birthLabel: "Fecha de nacimiento",
      birthHint:
        "La edad se calcula a fecha de hoy. Los nacidos el 29 de febrero cumplen el 28 de febrero en años no bisiestos.",
      ageLabel: "Edad",
      totalDaysLabel: "Días vividos",
      caption: "A fecha de {date}.",
      copyText: "Edad: {age}\nDías vividos: {days}",
      errors: {
        empty: "Introduce una fecha de nacimiento.",
        invalid: "Introduce una fecha de nacimiento válida.",
        future: "La fecha de nacimiento no puede ser futura.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Introduce la fecha de nacimiento y pulsa Calcular. El resultado muestra la edad en años, meses y días a fecha de hoy, además del número total de días vividos: todo se ejecuta en tu navegador.",
          ],
        },
        {
          heading: "Cómo se calcula la edad",
          paragraphs: [
            "La edad se mide en años, meses y días de calendario completos: aumenta el día del cumpleaños, así que el día del nacimiento cuenta como cero. El total de días es un recuento exacto desde la fecha de nacimiento hasta hoy.",
            "Hoy significa la fecha del calendario local de tu dispositivo, no un reloj de servidor: la leyenda bajo el resultado muestra la fecha exacta utilizada.",
          ],
        },
        {
          heading: "Ejemplo resuelto",
          paragraphs: [
            "Para una fecha de nacimiento del 15 de mayo de 1990 y una fecha de referencia del 2 de diciembre de 2026, el resultado es 36 años, 6 meses y 17 días, es decir, 13.350 días vividos.",
            "El cálculo es: del 15 de mayo de 1990 al 15 de mayo de 2026 hay 36 años completos; del 15 de mayo de 2026 al 15 de noviembre de 2026 hay 6 meses completos; y del 15 de noviembre al 2 de diciembre de 2026 hay 17 días.",
            "La calculadora usa siempre la fecha del calendario local de hoy. La fecha de referencia se fija en este ejemplo para poder comprobar el resultado; si repites el cálculo otro día, el resultado cambiará.",
          ],
        },
        {
          heading: "Cumpleaños el 29 de febrero",
          paragraphs: [
            "Para quien nace un 29 de febrero, el cumpleaños se cuenta el 28 de febrero en los años no bisiestos. Esta es la convención que usa esta herramienta: no es una regla legal universal para la edad oficial.",
          ],
        },
        {
          heading: "Supuestos y casos límite",
          items: [
            "La fecha de nacimiento no puede ser futura; se rechaza con un mensaje en línea.",
            "Las fechas admitidas van del `0001-01-01` al `275759-12-31`; las fechas fuera de ese rango se rechazan con un mensaje en línea.",
            "Solo se cuentan días completos: no intervienen horas, minutos ni zonas horarias, así que el resultado nunca depende de dónde estés.",
            "El cálculo se hace por completo en tu navegador; la fecha que introduces no se sube nunca.",
          ],
        },
      ],
      faq: {
        heading: "Preguntas frecuentes",
        intro:
          "Estas respuestas describen el funcionamiento exacto de esta calculadora.",
        items: [
          {
            question: "¿Cómo se calcula la edad?",
            answer:
              "La calculadora cuenta primero los años completos de calendario, después los meses completos y, por último, los días restantes. No divide el total de días entre 365. La edad aumenta el día del cumpleaños, así que el día de nacimiento cuenta como cero. La cifra de días vividos es un recuento exacto entre las dos fechas.",
          },
          {
            question:
              "¿Cómo se tienen en cuenta los nacimientos del 29 de febrero?",
            answer:
              "En los años no bisiestos, el cumpleaños se cuenta el 28 de febrero; en los años bisiestos, el 29 de febrero. Por ejemplo, una persona nacida el 29 de febrero de 2000 tiene 26 años, 0 meses y 0 días el 28 de febrero de 2026. Es la convención de esta calculadora, no una regla legal universal para la edad oficial.",
          },
          {
            question:
              "¿Puedo calcular mi edad en una fecha concreta en lugar de hoy?",
            answer:
              "Esta calculadora no permite indicar otra fecha: usa siempre la fecha del calendario local del dispositivo, que aparece en la nota bajo el resultado. Para comparar una fecha de nacimiento con una fecha de referencia concreta, usa la [Calculadora de fechas](/date-calculator) en el modo Diferencia; obtendrás el mismo desglose en años, meses y días.",
          },
        ],
      },
    },
    colorContrastChecker: {
      title: "Comprobador de contraste de color — AppKitX",
      metaDescription:
        "Comprobador gratuito de contraste de color WCAG 2.2: evalúa colores de primer plano y fondo para texto normal, texto grande y componentes de interfaz. Funciona en tu navegador.",
      name: "Comprobador de contraste de color",
      description:
        "Comprueba si una pareja de colores de primer plano y fondo cumple los umbrales de contraste WCAG 2.2 AA y AAA para texto normal, texto grande y componentes de interfaz.",
      cardDescription:
        "Comprueba el contraste WCAG 2.2 para texto, texto grande y colores de interfaz.",
      keywords: [
        "comprobador de contraste de color",
        "relación de contraste",
        "contraste wcag",
        "wcag 2.2",
        "accesibilidad",
        "accesibilidad web",
        "contraste aa",
        "contraste aaa",
        "contraste primer plano fondo",
        "contraste de color ui",
      ],
      foregroundLabel: "Color de primer plano",
      foregroundHint: "Texto, iconos o gráficos que quieres comprobar.",
      foregroundPickerLabel: "Elegir color de primer plano",
      backgroundLabel: "Color de fondo",
      backgroundHint: "El color sólido detrás del primer plano.",
      backgroundPickerLabel: "Elegir color de fondo",
      swapLabel: "Intercambiar colores",
      previewLabel: "Vista previa",
      previewNormal: "Muestra de texto normal",
      previewLarge: "Muestra de texto grande",
      previewUi: "Muestra de componente de interfaz",
      ratioCaption: "Primer plano sobre fondo",
      thresholdsHeading: "Umbrales WCAG 2.2",
      normalTextLabel: "Texto normal",
      largeTextLabel: "Texto grande",
      nonTextLabel: "Componentes de interfaz y gráficos",
      aaLabel: "AA",
      aaaLabel: "AAA",
      passLabel: "Cumple",
      failLabel: "No cumple",
      privacyTitle: "Comprobado localmente",
      privacyBody:
        "Ambos colores permanecen en este navegador. No se envían a ningún servidor ni se almacenan.",
      errors: {
        foregroundRequired: "Introduce un color hexadecimal de primer plano.",
        foregroundInvalid:
          "Usa un color hexadecimal de 3 o 6 dígitos, por ejemplo #0f766e.",
        backgroundRequired: "Introduce un color hexadecimal de fondo.",
        backgroundInvalid:
          "Usa un color hexadecimal de 3 o 6 dígitos, por ejemplo #0f766e.",
      },
      sections: [
        {
          heading: "Cómo se calcula el contraste",
          paragraphs: [
            "El comprobador calcula la luminancia relativa WCAG 2.2 de cada color sRGB y devuelve la relación `(lighter + 0.05) / (darker + 0.05)`. Una relación de 1:1 significa igual luminancia; 21:1 corresponde a negro sobre blanco.",
            "La relación es simétrica, así que intercambiar los colores da el mismo número. La vista previa mantiene visible el papel del primer plano en texto normal, texto grande y un componente de interfaz de muestra.",
          ],
        },
        {
          heading: "Umbrales WCAG 2.2",
          paragraphs: [
            "El texto normal necesita al menos 4,5:1 para AA y 7:1 para AAA. El texto grande —18 pt (unos 24 px) normal o 14 pt (unos 18,7 px) en negrita— necesita al menos 3:1 para AA y 4,5:1 para AAA.",
            "Los componentes de interfaz y objetos gráficos necesitan al menos 3:1 para AA según el criterio de éxito 1.4.11. Son umbrales mínimos; la herramienta no audita tu HTML, fuentes, imágenes ni degradados.",
          ],
        },
        {
          heading: "Límites y herramientas relacionadas",
          paragraphs: [
            "Esta herramienta comprueba una pareja opaca de primer plano y fondo cada vez y solo acepta valores hexadecimales de 3 o 6 dígitos; no mezcla transparencia ni toma píxeles de una imagen.",
            "El suavizado de bordes, el tamaño y grosor de la fuente y las condiciones reales de la pantalla también afectan a la legibilidad. Usa el [conversor de color](/color-converter) para cambiar de formato y el [simulador de daltonismo](/color-blindness-simulator) para comparar cómo se ven los colores con diferencias de visión cromática.",
          ],
        },
      ],
    },
    colorConverter: {
      title: "Conversor de color — AppKitX",
      metaDescription:
        "Conversor de color gratuito: cambia valores HEX, RGB y HSL con vista previa en vivo. Admite rgb(), rgba(), hsl(), hsla() y hexadecimal de 8 dígitos en tu navegador.",
      name: "Conversor de color",
      description:
        "Convierte un color entre HEX, RGB y HSL, incluida la transparencia alfa, con una vista previa en vivo y valores CSS listos para copiar.",
      cardDescription:
        "Convierte colores entre HEX, RGB y HSL con una vista previa en vivo.",
      keywords: [
        "conversor de color",
        "hex a rgb",
        "rgb a hex",
        "hex a hsl",
        "hsl a hex",
        "rgb a hsl",
        "conversor rgba",
        "conversor de color css",
        "código de color",
        "color hexadecimal",
      ],
      inputLabel: "Valor de color",
      inputPlaceholder: "#0f766e o rgb(15, 118, 110)",
      inputHint: "Pega un color hexadecimal, rgb(), rgba(), hsl() o hsla().",
      pickerLabel: "Elegir color",
      previewLabel: "Vista previa",
      outputsHeading: "Formatos convertidos",
      hexLabel: "HEX",
      rgbLabel: "RGB",
      hslLabel: "HSL",
      copyLabel: "Copiar {format}",
      privacyTitle: "Convertido localmente",
      privacyBody:
        "El valor de color permanece en este navegador. No se envía a ningún servidor ni se almacena.",
      errors: {
        required: "Introduce un valor de color.",
        invalid:
          "Usa un valor hexadecimal como #0f766e, rgb(15, 118, 110) o hsl(175, 77%, 26%).",
        range:
          "Los canales, la saturación, la luminosidad o el alfa están fuera del rango válido.",
      },
      sections: [
        {
          heading: "Cómo funciona la conversión",
          paragraphs: [
            "Introduce un color en hexadecimal, `rgb()`/`rgba()` o `hsl()`/`hsla()`, o elígelo con el selector. Los canales RGB se redondean a 0–255, el tono gira alrededor de la rueda cromática y la saturación y la luminosidad usan 0–100 %.",
            "HEX, RGB y HSL describen el mismo color sRGB en distintas formas. La vista previa y los tres valores se actualizan mientras escribes.",
          ],
        },
        {
          heading: "Formatos y alfa",
          paragraphs: [
            "El hexadecimal admite `#rgb`, `#rgba`, `#rrggbb` y `#rrggbbaa`; el `#` inicial es opcional. Un color con alfa inferior a 1 se muestra como hexadecimal de 8 dígitos, `rgba(...)` y `hsla(...)`.",
            "Los números HSL se redondean a dos decimales como máximo para mostrarlos. Convertir de nuevo un valor HSL redondeado puede cambiar un canal en 1, así que conserva el valor hexadecimal o RGB cuando necesites un color exacto de 8 bits.",
          ],
        },
        {
          heading: "Límites y herramientas relacionadas",
          paragraphs: [
            "Solo se convierten colores sRGB en los formatos hexadecimal, RGB y HSL indicados; no se admiten colores con nombre, `hwb()`, `lab()` ni otros espacios de color.",
            "Para comprobar el contraste WCAG 2.2, usa el [comprobador de contraste de color](/color-contrast-checker). Para ver cómo se perciben los colores con diferencias de visión cromática, usa el [simulador de daltonismo](/color-blindness-simulator).",
          ],
        },
      ],
    },
    colorBlindnessSimulator: {
      title: "Simulador de daltonismo — AppKitX",
      metaDescription:
        "Simulador de daltonismo gratuito: previsualiza una paleta de colores con simulaciones de protanopía, deuteranopía, tritanopía y acromatopsia en tu navegador.",
      name: "Simulador de daltonismo",
      description:
        "Previsualiza una paleta de cuatro colores con simulaciones de protanopía, deuteranopía, tritanopía y acromatopsia, con valores hexadecimales simulados y una muestra de texto.",
      cardDescription:
        "Previsualiza una paleta con cuatro simulaciones de visión cromática.",
      keywords: [
        "simulador de daltonismo",
        "simulador de ceguera al color",
        "deficiencia de visión cromática",
        "simulador de visión cromática",
        "protanopía",
        "deuteranopía",
        "tritanopía",
        "acromatopsia",
        "paleta accesible",
        "daltonismo",
      ],
      paletteHeading: "Tu paleta",
      paletteHint: "Edita los cuatro colores para verlos con cada simulación.",
      slots: {
        primary: "Primario",
        secondary: "Secundario",
        text: "Texto",
        background: "Fondo",
      },
      pickerLabel: "Elegir {name}",
      originalHeading: "Colores originales",
      sampleText: "Texto de muestra sobre este fondo",
      updatedStatus: "Paleta actualizada.",
      conditions: {
        protanopia: {
          name: "Protanopía",
          description:
            "Simula la ausencia de conos sensibles al rojo en funcionamiento.",
        },
        deuteranopia: {
          name: "Deuteranopía",
          description:
            "Simula la ausencia de conos sensibles al verde en funcionamiento.",
        },
        tritanopia: {
          name: "Tritanopía",
          description:
            "Simula la ausencia de conos sensibles al azul en funcionamiento.",
        },
        achromatopsia: {
          name: "Acromatopsia",
          description:
            "Simula la ceguera total al color como una vista en escala de grises.",
        },
      },
      privacyTitle: "Simulado localmente",
      privacyBody:
        "Los colores de la paleta permanecen en este navegador. No se envían a ningún servidor ni se almacenan.",
      errors: {
        required: "Introduce un color hexadecimal.",
        invalid:
          "Usa un color hexadecimal de 3 o 6 dígitos, por ejemplo #0f766e.",
      },
      sections: [
        {
          heading: "Qué muestra la simulación",
          paragraphs: [
            "Cada color de la paleta pasa por matrices de deficiencia de visión cromática de severidad completa de Machado et al. (2009) en sRGB lineal. La acromatopsia usa luminancia lineal y devuelve valores en escala de grises.",
            "Las cuatro vistas son aproximaciones para comprobaciones de diseño: protanopía, deuteranopía, tritanopía y acromatopsia. La visión cromática real varía y no se muestran formas parciales o anómalas.",
          ],
        },
        {
          heading: "Cómo leer la vista previa",
          paragraphs: [
            "Las muestras de primario, secundario, texto y fondo se muestran tal como se introducen y con cada simulación, junto a los valores hexadecimales simulados. El texto de muestra usa los colores simulados de texto y fondo para comparar mejor la legibilidad.",
            "No es una prueba médica, un diagnóstico ni una garantía de accesibilidad. Usa el [comprobador de contraste de color](/color-contrast-checker) para comprobaciones numéricas de contraste y el [conversor de color](/color-converter) para pasar de un formato a otro.",
          ],
        },
      ],
    },
    imageCompressor: {
      title: "Compresor de imágenes — AppKitX",
      metaDescription:
        "Compresor de imágenes gratuito: reduce el tamaño de archivos JPEG, PNG y WebP en tu navegador. Elige WebP, JPEG o PNG y un nivel de calidad; las imágenes nunca se suben.",
      name: "Compresor de imágenes",
      description:
        "Reduce el tamaño de tus imágenes en el navegador. Elige WebP, JPEG o PNG y un nivel de calidad; los archivos permanecen en tu dispositivo.",
      cardDescription: "Comprime imágenes JPEG, PNG y WebP en tu navegador.",
      keywords: [
        "compresor de imágenes",
        "comprimir imagen",
        "comprimir jpeg",
        "comprimir png",
        "comprimir webp",
        "reducir tamaño de imagen",
        "optimizador de imágenes",
        "compresor de fotos",
      ],
      resultHeading: "Imagen comprimida",
      resultPreviewLabel: "Vista previa comprimida",
      emptyCaption:
        "Elige una imagen para comprimir. Nada sale de este dispositivo.",
      largerWarning:
        "El archivo comprimido es más grande que el original. Prueba una calidad menor u otro formato.",
      sections: [
        {
          heading: "Cómo funciona la compresión",
          paragraphs: [
            "Elige una imagen JPEG, PNG o WebP. Se decodifica y vuelve a codificar en tu navegador sobre un lienzo; se mantienen el ancho y el alto originales.",
            "WebP y JPEG usan el control de calidad. PNG no tiene pérdida e ignora la calidad, así que su tamaño puede ser mayor o menor según el origen.",
          ],
        },
        {
          heading: "Formatos, transparencia y privacidad",
          paragraphs: [
            "JPEG no admite transparencia, así que los píxeles transparentes se rellenan con blanco. WebP y PNG conservan la transparencia. Volver a codificar elimina metadatos como EXIF y la ubicación GPS.",
            "Los archivos nunca salen de tu dispositivo: no hay subidas ni resultados almacenados. Se rechazan archivos de más de 25 MB o imágenes de más de 40 megapíxeles para mantener la página ágil.",
          ],
        },
        {
          heading: "Resultados y herramientas relacionadas",
          paragraphs: [
            "El panel de resultado muestra el nuevo tamaño y la diferencia con el original. Si la salida es mayor, prueba una calidad menor u otro formato.",
            "Para cambiar el ancho y el alto mientras conviertes, usa el [redimensionador de imágenes](/image-resizer).",
          ],
        },
      ],
    },
    imageResizer: {
      title: "Redimensionador y conversor de imágenes — AppKitX",
      metaDescription:
        "Redimensionador y conversor de imágenes gratuito: cambia ancho y alto, bloquea la proporción y convierte JPEG, PNG y WebP en tu navegador sin subir archivos.",
      name: "Redimensionador y conversor de imágenes",
      description:
        "Redimensiona y convierte imágenes JPEG, PNG y WebP en tu navegador. Bloquea la proporción, indica ancho y alto y descarga el resultado sin subir archivos.",
      cardDescription:
        "Redimensiona y convierte imágenes localmente en tu navegador.",
      keywords: [
        "redimensionar imagen",
        "cambiar tamaño de imagen",
        "conversor de imágenes",
        "relación de aspecto",
        "redimensionar jpeg",
        "redimensionar png",
        "redimensionar webp",
        "escalar imagen",
      ],
      dimensionsHeading: "Dimensiones",
      widthLabel: "Ancho (px)",
      heightLabel: "Alto (px)",
      lockLabel: "Bloquear proporción",
      lockHint: "Mantiene las proporciones al cambiar el ancho o el alto.",
      resultHeading: "Imagen redimensionada",
      resultPreviewLabel: "Vista previa redimensionada",
      emptyCaption:
        "Elige una imagen para redimensionar. Nada sale de este dispositivo.",
      errors: {
        widthRequired: "Introduce un ancho.",
        widthInvalid: "Usa solo números enteros.",
        widthRange: "El ancho debe estar entre 1 y 12.000 píxeles.",
        heightRequired: "Introduce un alto.",
        heightInvalid: "Usa solo números enteros.",
        heightRange: "El alto debe estar entre 1 y 12.000 píxeles.",
        tooManyPixels:
          "Las dimensiones son demasiado grandes para procesarlas en el navegador (máximo 40 megapíxeles).",
      },
      sections: [
        {
          heading: "Cómo funciona el redimensionado",
          paragraphs: [
            "Elige una imagen JPEG, PNG o WebP y define el ancho y el alto en píxeles. Con la proporción bloqueada, cambiar un lado actualiza el otro al píxel entero más cercano.",
            "La vista previa y el resultado se actualizan automáticamente. La imagen se dibuja en un lienzo y se vuelve a codificar en tu navegador con el formato de salida elegido.",
          ],
        },
        {
          heading: "Formatos, calidad y límites",
          paragraphs: [
            "Mantén el formato original o elige JPEG, PNG o WebP. JPEG rellena la transparencia con blanco; PNG y WebP la conservan. PNG ignora la calidad; JPEG y WebP la usan.",
            "Los lados deben quedar entre 1 y 12.000 píxeles y dentro de 40 megapíxeles. Volver a codificar elimina metadatos como EXIF y la ubicación GPS, y ampliar no añade detalle que no estuviera en el original.",
          ],
        },
        {
          heading: "Privacidad y herramientas relacionadas",
          paragraphs: [
            "La imagen permanece en tu dispositivo; no se sube ni se almacena, y los resultados no se guardan al salir de la página.",
            "Para reducir el tamaño del archivo sin cambiar las dimensiones, usa el [compresor de imágenes](/image-compressor).",
          ],
        },
      ],
    },
    calorieCalculator: {
      title: "Calculadora de calorías — AppKitX",
      metaDescription:
        "Calculadora de calorías gratuita: estima la TMB adulta y las calorías diarias de mantenimiento (TDEE) con la ecuación Mifflin-St Jeor en unidades métricas o imperiales. Funciona en tu navegador.",
      name: "Calculadora de calorías",
      description:
        "Estima tu energía en reposo (TMB) y tus calorías diarias de mantenimiento (TDEE) con la ecuación Mifflin-St Jeor, en unidades métricas o imperiales.",
      cardDescription:
        "Estima las calorías diarias de mantenimiento y la TMB con tus datos.",
      keywords: [
        "calculadora de calorías",
        "calculadora tdee",
        "calculadora tmb",
        "calorías de mantenimiento",
        "calorías diarias",
        "mifflin st jeor",
        "necesidades calóricas",
        "gasto energético",
      ],
      unitsLegend: "Unidades",
      units: {
        metric: "Métrico",
        imperial: "Imperial",
      },
      sexLegend: "Sexo usado por la fórmula",
      sexes: {
        male: "Hombre",
        female: "Mujer",
      },
      sexHint:
        "La ecuación Mifflin-St Jeor usa el sexo; los resultados son estimaciones para adultos.",
      ageLabel: "Edad (años)",
      ageHint: "Años completos, de 18 a 100.",
      heightCmLabel: "Altura (cm)",
      heightCmHint: "Centímetros, de 100 a 250.",
      heightFeetLabel: "Pies",
      heightInchesLabel: "Pulgadas",
      heightImperialHint: "Altura (pies y pulgadas)",
      weightKgLabel: "Peso (kg)",
      weightLbLabel: "Peso (lb)",
      activityLegend: "Nivel de actividad",
      activities: {
        sedentary: {
          label: "Sedentario",
          hint: "Poco o ningún ejercicio",
        },
        light: {
          label: "Ligeramente activo",
          hint: "Ejercicio ligero 1–3 días por semana",
        },
        moderate: {
          label: "Moderadamente activo",
          hint: "Ejercicio moderado 3–5 días por semana",
        },
        very: {
          label: "Muy activo",
          hint: "Ejercicio intenso 6–7 días por semana",
        },
        extra: {
          label: "Extremadamente activo",
          hint: "Ejercicio muy intenso o trabajo físico",
        },
      },
      resultHeading: "Calorías diarias de mantenimiento estimadas",
      resultCaption:
        "Estimación de energía diaria según tu nivel de actividad.",
      bmrLabel: "TMB (en reposo)",
      factorLabel: "Multiplicador de actividad",
      unit: "kcal/día",
      emptyCaption: "Introduce tus datos para estimar las calorías diarias.",
      privacyTitle: "Calculado localmente",
      privacyBody:
        "Tus datos permanecen en este navegador. No se envían a ningún servidor ni se almacenan.",
      disclaimerTitle: "Estimación, no consejo médico",
      disclaimerBody:
        "Mifflin-St Jeor estima la energía en reposo de adultos. Las necesidades individuales varían; consulta a un profesional sanitario cualificado antes de cambiar tu dieta.",
      errors: {
        ageRequired: "Introduce tu edad.",
        ageInvalid: "Introduce la edad en años completos.",
        ageRange: "La edad debe estar entre 18 y 100.",
        heightCmRequired: "Introduce tu altura en centímetros.",
        heightCmRange: "La altura debe estar entre 100 y 250 cm.",
        heightFeetRequired: "Introduce tu altura en pies.",
        heightFeetRange: "Los pies deben ser un número entero de 3 a 8.",
        heightInchesRequired: "Introduce las pulgadas de tu altura.",
        heightInchesRange: "Las pulgadas deben ser un número entero de 0 a 11.",
        weightRequired: "Introduce tu peso.",
        weightRange: "El peso debe estar entre 30 y 300 kg (66 y 660 lb).",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "La ecuación Mifflin-St Jeor estima la energía en reposo (TMB) a partir del peso en kilogramos, la altura en centímetros, la edad y el sexo: en hombres usa 10 × peso + 6,25 × altura − 5 × edad + 5, y en mujeres usa la misma ecuación con − 161 en lugar de + 5.",
            "Las calorías diarias de mantenimiento (TDEE) multiplican la TMB por un factor de actividad desde 1,2 para sedentario hasta 1,9 para extremadamente activo. El resultado muestra la TMB, el TDEE y el multiplicador usado.",
          ],
        },
        {
          heading: "Ejemplo resuelto",
          paragraphs: [
            "Un hombre de 30 años, 70 kg y 175 cm tiene una TMB de 10×70 + 6,25×175 − 5×30 + 5 = 1.648,75 kcal/día. Con el factor de actividad moderada de 1,55, el mantenimiento es de unas 2.556 kcal/día.",
            "Para una mujer de 25 años, 58 kg y 162 cm, la TMB es 1.345,5 kcal/día; con actividad ligera (1,375) el mantenimiento es de unas 1.850 kcal/día. Los valores se redondean a kcal enteras para mostrarlos.",
          ],
        },
        {
          heading: "Límites y privacidad",
          paragraphs: [
            "Esta calculadora es una estimación solo para adultos de 18 a 100 años. Embarazo, lactancia, niños, deportistas y algunas condiciones médicas necesitan orientación individual; no es consejo médico ni un diagnóstico.",
            "Los cálculos se ejecutan en tu navegador y los datos no se suben ni se almacenan. Planifica el descanso con la [calculadora de sueño](/sleep-calculator).",
          ],
        },
      ],
    },
    sleepCalculator: {
      title: "Calculadora de sueño — AppKitX",
      metaDescription:
        "Calculadora de sueño gratuita: obtén horas recomendadas para dormir a partir de una hora de despertar o viceversa, con ciclos de sueño de 90 minutos y 15 minutos estimados para conciliar el sueño.",
      name: "Calculadora de sueño",
      description:
        "Planifica horas de dormir o de despertar en torno a 4, 5 o 6 ciclos completos de sueño de 90 minutos, con 15 minutos estimados para conciliar el sueño.",
      cardDescription:
        "Planifica horas de dormir o de despertar con ciclos de sueño de 90 minutos.",
      keywords: [
        "calculadora de sueño",
        "calculadora de hora de dormir",
        "calculadora de hora de despertar",
        "ciclos de sueño",
        "a qué hora debo dormir",
        "hora de acostarse",
        "ciclo de sueño de 90 minutos",
      ],
      modeLegend: "Planificar desde",
      modes: {
        wake: "Hora de despertar",
        bed: "Hora de dormir",
      },
      timeLabel: {
        wake: "Hora de despertar",
        bed: "Hora de dormir",
      },
      timeHint: {
        wake: "Usa el formato de 24 horas, por ejemplo 07:00.",
        bed: "Usa el formato de 24 horas, por ejemplo 23:00.",
      },
      resultHeading: {
        wake: "Acuéstate a las",
        bed: "Despiértate a las",
      },
      resultCaption: {
        wake: "Horas de dormir para 4, 5 o 6 ciclos completos antes de tu hora de despertar.",
        bed: "Horas de despertar tras 4, 5 o 6 ciclos completos desde la hora de dormir.",
      },
      cycleLabel: "{count} ciclos",
      durationLabel: "{hours} h {minutes} min",
      dayLabels: {
        previous: "día anterior",
        same: "mismo día",
        next: "día siguiente",
      },
      note: "Supone 15 minutos para conciliar el sueño y ciclos de sueño de 90 minutos. Las necesidades de sueño varían entre personas.",
      privacyTitle: "Planificado localmente",
      privacyBody:
        "Las horas permanecen en este navegador. No se envían a ningún servidor ni se almacenan.",
      errors: {
        timeRequired: "Introduce una hora.",
        timeInvalid: "Introduce una hora válida de 24 horas, como 07:00.",
      },
      sections: [
        {
          heading: "Cómo funciona",
          paragraphs: [
            "Elige si quieres planificar desde una hora de despertar o desde una hora de dormir e introduce una hora. La calculadora suma 15 minutos estimados para conciliar el sueño y suma o resta 4, 5 o 6 ciclos completos de 90 minutos.",
            "Cada resultado muestra la hora de dormir o de despertar sugerida, el tiempo total previsto en la cama y si cae el día anterior, el mismo día o el día siguiente.",
          ],
        },
        {
          heading: "Ejemplo resuelto",
          paragraphs: [
            "Si te despiertas a las 07:00, 6 ciclos más 15 minutos son 9 h 15 min, así que la hora de dormir sugerida es 21:45 del día anterior; 5 ciclos da 23:15 del día anterior y 4 ciclos da 00:45 del mismo día.",
            "Tras acostarte a las 23:00, 4 ciclos dan las 05:15, 5 ciclos las 06:45 y 6 ciclos las 08:15 del día siguiente.",
          ],
        },
        {
          heading: "Límites y privacidad",
          paragraphs: [
            "Es una estimación de planificación, no consejo médico ni diagnóstico. Los ciclos de sueño varían entre personas y noches, y muchas personas necesitan entre 7 y 9 horas; ajústalo según cómo te sientas.",
            "Las horas son locales del reloj y permanecen en tu navegador; nada se sube ni se almacena. Estima tus necesidades energéticas con la [calculadora de calorías](/calorie-calculator).",
          ],
        },
      ],
    },
  },
};
