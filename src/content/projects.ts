/**
 * Proyectos, según docs/estructura-portfolio.md (sección "5 · Projects").
 * Datos sin idioma: los textos por proyecto viven en en.ts/es.ts indexados
 * por ProjectId.
 *
 * Las imágenes se generan con `python3 scripts/generate_project_images.py`
 * (sanea datos sensibles de las capturas y produce los dos tamaños WebP;
 * las dimensiones de abajo salen de lo que imprime ese script). Los
 * `placeholder` (data URI de ~24 px para el blur-up de la miniatura) salen de
 * `python3 scripts/generate_thumb_placeholders.py`.
 *
 * Todos los proyectos enlazan su repositorio de GitHub (`repo`); la
 * visibilidad (`repoVisibility`) sale de `gh repo view --json visibility` y
 * los privados muestran un candado junto al logo. Los sistemas desplegados
 * enlazan su app web (`demo`, con login), tomada del README o de la
 * configuración de despliegue de cada repositorio y verificada con respuesta
 * 200. La etiqueta "Proyecto interno" solo se muestra en tarjetas que no
 * tengan ningún enlace.
 */
export const PROJECT_IDS = [
  'quotes',
  'sales-reporting',
  'bot',
  'payments',
  'pricing',
  'glpi',
  'melanoma',
] as const

export type ProjectId = (typeof PROJECT_IDS)[number]

export interface ProjectScreenshot {
  thumb: string
  thumbWidth: number
  thumbHeight: number
  /** Versión de ~24 px de la miniatura como data URI: se muestra
      desenfocada mientras carga `thumb` (blur-up). */
  placeholder?: string
  large: string
  largeWidth: number
  largeHeight: number
}

export interface Project {
  id: ProjectId
  /** Tecnologías del doc, tal cual (no se traducen). */
  technologies: string[]
  /** Capturas en el orden en que navega el visor; la primera es la miniatura. */
  screenshots: ProjectScreenshot[]
  /** Repositorio en GitHub. */
  repo?: string
  /** Visibilidad del repositorio (`gh repo view --json visibility`): los
      privados llevan candado y lo anuncian en el nombre accesible. */
  repoVisibility?: 'public' | 'private'
  /** App web en producción (pide login). */
  demo?: string
  /** Herramienta interna: sin `repo` ni `demo`, la tarjeta muestra la etiqueta
      de proyecto interno en lugar de enlaces. */
  internal: boolean
}

const IMAGE_DIR = '/images/projects'

/** Capturas de producción de tamaño uniforme (área de página de 1600x900).
    Las demás llevan objetos literales con las dimensiones que imprime el
    script. */
function screenshot(base: string, placeholder: string): ProjectScreenshot {
  return {
    thumb: `${IMAGE_DIR}/${base}-thumb.webp`,
    thumbWidth: 800,
    thumbHeight: 450,
    placeholder,
    large: `${IMAGE_DIR}/${base}-large.webp`,
    largeWidth: 1600,
    largeHeight: 900,
  }
}

export const PROJECTS: Project[] = [
  {
    id: 'quotes',
    technologies: [
      'FastAPI',
      'PostgreSQL',
      'React + TypeScript',
      'SAP HANA (hdbcli)',
      'AWS',
      'GitHub Actions',
    ],
    screenshots: [
      {
        thumb: `${IMAGE_DIR}/quotes-1-dashboard-thumb.webp`,
        thumbWidth: 800,
        thumbHeight: 450,
        placeholder:
          'data:image/webp;base64,UklGRmQAAABXRUJQVlA4IFgAAABwAwCdASoYAA4APt1gqU2opaQiMAgBEBuJZQC/OGle3+thZlYA/vmKfb8Pwj1TkG3qC6mXW+utxBA7ETOsoqKrlC79RmPxvzYzO0wdLGiFtRYhfCYYpAAA',
        large: `${IMAGE_DIR}/quotes-1-dashboard-large.webp`,
        largeWidth: 1600,
        largeHeight: 900,
      },
      {
        thumb: `${IMAGE_DIR}/quotes-2-order-po-thumb.webp`,
        thumbWidth: 800,
        thumbHeight: 450,
        placeholder:
          'data:image/webp;base64,UklGRmYAAABXRUJQVlA4IFoAAAAwBACdASoYAA4APt1gp00opaOiMAgBEBuJZQCdH8ADA1IliFtEI4CCg/AA/uevfbaxOv8VQE1+IbJ5a0wHxckJmkemPrXzTFpbq/L724mXchMAf3UQY5hBcAA=',
        large: `${IMAGE_DIR}/quotes-2-order-po-large.webp`,
        largeWidth: 1600,
        largeHeight: 900,
      },
      {
        thumb: `${IMAGE_DIR}/quotes-3-requests-thumb.webp`,
        thumbWidth: 800,
        thumbHeight: 450,
        placeholder:
          'data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAACwAwCdASoYAA4APt1apkyopSOiMAgBEBuJZQCdACHhS2DdtZrT0AD+5699trA6YNUIEA2o6HyyA9prEHSMchUCWHuP5OsICYUmDaAysjCHfygd+30AAA==',
        large: `${IMAGE_DIR}/quotes-3-requests-large.webp`,
        largeWidth: 1600,
        largeHeight: 900,
      },
      {
        thumb: `${IMAGE_DIR}/quotes-4-notifications-thumb.webp`,
        thumbWidth: 800,
        thumbHeight: 368,
        placeholder:
          'data:image/webp;base64,UklGRlYAAABXRUJQVlA4IEoAAABwAwCdASoYAAsAPt1kqU2opaQiMAgBEBuJZQCdACHhSyr8psAA/us21LFYn38zDTJ3oTEgpIPMuRLLwrVe6tQYLdp/3B04KFwAAA==',
        large: `${IMAGE_DIR}/quotes-4-notifications-large.webp`,
        largeWidth: 1600,
        largeHeight: 736,
      },
      {
        thumb: `${IMAGE_DIR}/quotes-5-mobile-thumb.webp`,
        thumbWidth: 739,
        thumbHeight: 1600,
        placeholder:
          'data:image/webp;base64,UklGRsQAAABXRUJQVlA4ILgAAABQBQCdASoYADQAPt1goUyopiMiLA5hEBuJZwDR+CDmGpbQlt2ZGjWmqpH/IUo9C60uOeAA/vDi8sbxAYwNuUs9zp8l9clgZz3pt48cTb2ny7WlKZkt+GbGtGxGRZjhpWyVOPWL5LwW2dlj/T0Bc2ylHgN61AKbp17HSGQJFePAPNFVvwenNxfDDHVvgQ9KbOMnKbQQhhIsw3yChmpnqVYwGI2ndLZho9BPB3CBRA7r0vAGNXg3AAAA',
        large: `${IMAGE_DIR}/quotes-5-mobile-large.webp`,
        largeWidth: 739,
        largeHeight: 1600,
      },
    ],
    repo: 'https://github.com/Edgar-Ontiveros/proyecto-cotizaciones',
    repoVisibility: 'private',
    demo: 'https://cotizaciones.appsherinox.com/',
    internal: true,
  },
  {
    id: 'sales-reporting',
    technologies: [
      'FastAPI',
      'PostgreSQL',
      'SAP HANA (hdbcli)',
      'React + TypeScript',
      'Docker',
      'AWS',
    ],
    screenshots: [
      {
        thumb: `${IMAGE_DIR}/sales-1-dashboard-thumb.webp`,
        thumbWidth: 800,
        thumbHeight: 817,
        placeholder:
          'data:image/webp;base64,UklGRpAAAABXRUJQVlA4IIQAAABQBACdASoYABkAPtlWoUyoJKMiMAwBABsJZQDLw8AD7vA+g3BjmF9T+H0AAP7w9uEm0ZhFrgqjpvtiGfKuh3hEQZvQpCNqkVTUWhfMjQaMmuR5Cuvtu5YN4+CZPrV3+uJ40ti469TiGglAOmPXRt8LxJdxVX879TOT+IcCTZM2+djfgAA=',
        large: `${IMAGE_DIR}/sales-1-dashboard-large.webp`,
        largeWidth: 871,
        largeHeight: 889,
      },
      {
        thumb: `${IMAGE_DIR}/sales-2-budget-thumb.webp`,
        thumbWidth: 766,
        thumbHeight: 868,
        placeholder:
          'data:image/webp;base64,UklGRqgAAABXRUJQVlA4IJwAAAAwBQCdASoYABsAPtVWpEyoJKOiMAwBABqJYwDDVJX9nbf4D4m4nBcrnNk9xBchOqetAAD+83rc30D9QmvQfUOVkA57AMtYoUzp6Vshr3z5mYzP2VSl5aqpl/m3OuEU9dwJnh46KynLr+3cAoIe11l3bdWd/GHhqE669vpYnJDsyKOQ4PfvhDi5oUi4dEMtgwxn4xI9Gn4vUS5lAAA=',
        large: `${IMAGE_DIR}/sales-2-budget-large.webp`,
        largeWidth: 766,
        largeHeight: 868,
      },
      {
        thumb: `${IMAGE_DIR}/sales-3-yoy-thumb.webp`,
        thumbWidth: 772,
        thumbHeight: 868,
        placeholder:
          'data:image/webp;base64,UklGRsgAAABXRUJQVlA4ILwAAAAQBgCdASoYABsAPt1cpkyopSOiMAgBEBuJZQDLTKt6A5/8WxE36vGOuY5Dn1f1Abpr73DrTx8kD4AA/vHzOtx6IiSRV5bwsvkm3GtToVVz2ZTuDiBqlQvITro4p6ND+NhP5EJ1lJAn/TRrXjmAo+Ae78f1gLnaJDOH1q4Zb2LDdPrF5u7yWBcLldsYEe2Qs0eSZhIJtxtw4eIRfkRYQ6pexv8K9T47s5zgtaQ6PjREt9XJsn6mAzVTdpAAAA==',
        large: `${IMAGE_DIR}/sales-3-yoy-large.webp`,
        largeWidth: 772,
        largeHeight: 868,
      },
      {
        thumb: `${IMAGE_DIR}/sales-4-mobile-thumb.webp`,
        thumbWidth: 739,
        thumbHeight: 1600,
        placeholder:
          'data:image/webp;base64,UklGRtgAAABXRUJQVlA4IMwAAABQBgCdASoYADQAPt1apE4opKMiLBqsyRAbiWkAzYgIAK7/Or6vo3C5xH2MUvI9np1SPeGTYes7oYbAAAD+87CgrRs0DiaxrOagxrvyZ/ws++E/SJHFf22G/uYShhQgFl0+q10blSxgvQU+jqpbDXFGxJyYVlQ+qGOMsob6IWZQz7LO8mI31gfsaEZrci7k2flelp29RBdg6kc6UMXQmSQg/22ow3G/71Cn0LsCkfK6TadoNLkEGraTuUqj6BpR7e29K39ffWHYUaAkAAA=',
        large: `${IMAGE_DIR}/sales-4-mobile-large.webp`,
        largeWidth: 739,
        largeHeight: 1600,
      },
    ],
    repo: 'https://github.com/Edgar-Ontiveros/ventas-proyecto',
    repoVisibility: 'private',
    demo: 'https://ventas.appsherinox.com/',
    internal: true,
  },
  {
    id: 'bot',
    technologies: [
      'FastAPI',
      'Claude API',
      'SAP HANA (hdbcli)',
      'PostgreSQL',
      'React + TypeScript',
      'AWS',
    ],
    screenshots: [
      screenshot(
        'bot-1-chat',
        'data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAABQAwCdASoYAA4APt1cpkyopSOiMAgBEBuJaQAAetDwuZYAAAD+8RWO6rReUERNAJIWbAvskAPpyymAAAA=',
      ),
      screenshot(
        'bot-2-chat',
        'data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAABQAwCdASoYAA4APt1apkyopSOiMAgBEBuJaQAAetHiyeEQAAD+8RWxpK5dGrZYz5tTc+7qsAgAAA==',
      ),
      screenshot(
        'bot-3-home',
        'data:image/webp;base64,UklGRjgAAABXRUJQVlA4ICwAAADwAgCdASoYAA4APt1cpkyopSOiMAgBEBuJaQAAetCIAAD+8TdMyoxfYlAAAA==',
      ),
    ],
    repo: 'https://github.com/Edgar-Ontiveros/bot-Herinox',
    repoVisibility: 'private',
    demo: 'https://bot.appsherinox.com/',
    internal: true,
  },
  {
    id: 'payments',
    technologies: [
      'FastAPI',
      'PostgreSQL',
      'SAP HANA (hdbcli)',
      'React + TypeScript',
      'Docker',
      'AWS',
    ],
    screenshots: [
      screenshot(
        'payments-1-deposits',
        'data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAACQAwCdASoYAA4APt1cpkyopSOiMAgBEBuJaQAAW+oWvB8D8GzgAP7yX5IKNB05Rin09ppZTLSGFxZB3GaqUC06cRWlyZpsn98NAAAA',
      ),
      screenshot(
        'payments-2-reconciliation',
        'data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAACQAwCdASoYAA4APt1apkyopSOiMAgBEBuJaQAAT6rFYm7fCVgAAP5xXk/QRcstTzynEMzlPOC9MPF7kuYAAA==',
      ),
      screenshot(
        'payments-3-summary',
        'data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADwAgCdASoYAA4APt1apkyopSOiMAgBEBuJaQAAetCIAAD+8PQ652CK/p84iGXsT+9TgMQgca72XyOToyzHD9RAeBz1YHwAAAA=',
      ),
    ],
    repo: 'https://github.com/Edgar-Ontiveros/pagos-herinox',
    repoVisibility: 'private',
    demo: 'https://pagos.appsherinox.com/',
    internal: true,
  },
  {
    id: 'pricing',
    technologies: ['FastAPI', 'PostgreSQL', 'SAP HANA (hdbcli)', 'Pandas', 'React', 'AWS'],
    screenshots: [
      screenshot(
        'pricing-1-home',
        'data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAAAwBACdASoYAA4APt1gp00opaOiMAgBEBuJZQCdH8ADA1xeyfvEannResAA/uAKuOIKaRHjiqAPqs1KPFKT95WuQ7vmJjz2QrFHrYRBwymKsbZt1wAAAA==',
      ),
      screenshot(
        'pricing-2-lists',
        'data:image/webp;base64,UklGRlgAAABXRUJQVlA4IEwAAABwAwCdASoYAA4APt0+s1SooiWjmAEQG4llALsAIeGMM5qqjAAA/urzjaT5t2GKpwOzUg4hBnDbsiqarrDk3gxQgIjeEBEvByfxr5AA',
      ),
      screenshot(
        'pricing-3-variations',
        'data:image/webp;base64,UklGRloAAABXRUJQVlA4IE4AAADQAwCdASoYAA4APt1qqU4opqQiMAgBEBuJZQC7IDZDA1jXwMXcLTAA/uevfT5sd7yG2pP6FZCqYwtcV056f1QPSN0RhEHDKYuGLMK8wAA=',
      ),
    ],
    repo: 'https://github.com/Edgar-Ontiveros/auto-precios',
    repoVisibility: 'private',
    demo: 'https://precios.appsherinox.com/',
    internal: true,
  },
  {
    id: 'glpi',
    technologies: ['GLPI', 'AWS', 'Docker', 'MariaDB', 'GitHub Actions', 'Python'],
    screenshots: [
      screenshot(
        'glpi-1-tickets',
        'data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAACQAwCdASoYAA4APt1cpkyopSOiMAgBEBuJZQDG9CHe1Q3HWRQAAP7KtKre9f9PZHL1R4OIKtqO+Tv0lEFTvtZ7SkY0aioXY4IO+nB0vT1poAdorCAAAA==',
      ),
      screenshot(
        'glpi-2-assets',
        'data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAACQAwCdASoYAA4APt1cpkyopSOiMAgBEBuJZwDImCHfusezq44AAP7Yd8J5cqSUAW2DyMFT+8B3DTNqR6PPTdJAAAA=',
      ),
      screenshot(
        'glpi-3-licenses',
        'data:image/webp;base64,UklGRkgAAABXRUJQVlA4IDwAAABwAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwAAW+svNHTVtRAA/th3wnlzVn0vTMGJCJfW3KB4NIl4AAA=',
      ),
    ],
    repo: 'https://github.com/Edgar-Ontiveros/glpi-herinox',
    repoVisibility: 'private',
    demo: 'https://soporte.appsherinox.com/',
    internal: true,
  },
  {
    id: 'melanoma',
    technologies: ['PyTorch', 'timm', 'ONNX Runtime', 'FastAPI', 'React + TypeScript', 'Docker'],
    screenshots: [
      screenshot(
        'melanoma-1-home',
        'data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAADQAwCdASoYAA4APt1apkyopSOiMAgBEBuJZwAAXKPSWrcm6DhPQAAA/vI4n8/gdiR9Vm05rHatt9vuRl/HIwxv95Bg8nyBtm+UIxRRf1RZrOf4UiAoAA==',
      ),
      screenshot(
        'melanoma-2-result',
        'data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAADwAwCdASoYAA4APt1cpkyopSOiMAgBEBuJaACdACHf7cPppdYDArmAAP7uOtwEIGnD+QkhGd4hw1Rp9uwrclq0opC+9m7/L4GovunOD6AHIQK6yaqszF6BYmaG8lqioSSpX93m5BJHsGAA',
      ),
      screenshot(
        'melanoma-3-result',
        'data:image/webp;base64,UklGRm4AAABXRUJQVlA4IGIAAAAQBACdASoYAA4APt1cpkyopSOiMAgBEBuJYwDE98ADA1o8h4mDeeX6AAD+7eG0b4EM02hKfHkDN3agoj/ntxBZRallN9xNkfWvo8lCzKYQjYQ4jz2xx74b75vB5aA+T6AAAA==',
      ),
    ],
    repo: 'https://github.com/Edgar-Ontiveros/melanoma-detection',
    repoVisibility: 'public',
    internal: false,
  },
]
