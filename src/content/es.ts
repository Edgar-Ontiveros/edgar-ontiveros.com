import type { SiteContent } from './types'

export const es: SiteContent = {
  nav: {
    ariaLabel: 'Navegación principal',
    labels: {
      about: 'Sobre mí',
      stack: 'Stack',
      experience: 'Experiencia',
      projects: 'Proyectos',
      education: 'Educación',
      research: 'Investigación',
      contact: 'Contacto',
    },
  },
  hero: {
    eyebrow: 'INGENIERO FÍSICO · CHIHUAHUA, MX',
    name: 'Edgar Ontiveros',
    taglines: ['Machine Learning Engineer', 'Full Stack Developer', 'Cloud Engineer'],
    valueProp:
      'Llevo sistemas de la idea a producción — el API, el modelo de datos, la interfaz y el deploy.',
    constellationLabel: 'Tecnologías de la constelación',
    ctaContact: 'Contáctame',
    ctaDownloadCv: 'Descargar CV',
    githubLabel: 'Edgar Ontiveros en GitHub',
    linkedinLabel: 'Edgar Ontiveros en LinkedIn',
    whatsappLabel: 'Edgar Ontiveros en WhatsApp',
    emailLabel: 'Escribir a Edgar Ontiveros',
  },
  stack: {
    categories: {
      backend: 'Backend y APIs',
      databases: 'Bases de datos',
      cloud: 'Cloud y DevOps',
      ml: 'Machine Learning y datos',
      frontend: 'Frontend',
      quality: 'Testing y calidad',
      bi: 'BI y ERP',
    },
  },
  about: {
    paragraphs: [
      'Soy ingeniero físico y terminé haciendo lo que mejor hacen los físicos: construir modelos que tienen que sobrevivir al contacto con la realidad. Hoy eso significa software en producción — diseño APIs REST en FastAPI, modelo datos en PostgreSQL, construyo interfaces en React y despliego en AWS con Docker y CI/CD.',
      'El machine learning entra donde resuelve algo real — forecasting, clasificación, similarity matching — siempre entregado como una aplicación que la gente usa a diario, nunca un notebook que se queda en el análisis.',
      'Actualmente construyo la plataforma interna que usan las 11 sucursales de Herinox; antes, automatización y sistemas de datos de producción en la industria aeroespacial, en Safran.',
    ],
    photoAlt: 'Retrato de Edgar Ontiveros',
    metrics: [
      { value: '2+', label: 'años entregando software' },
      { value: '4', label: 'sistemas en producción' },
      { value: '11', label: 'sucursales atendidas' },
    ],
  },
  experience: {
    companies: [
      {
        id: 'herinox',
        company: 'Herinox',
        period: 'Abr 2026 – Actual',
        location: 'Chihuahua, MX',
        roles: [
          {
            id: 'herinox',
            role: 'Machine Learning Engineer & Developer',
            period: 'Ago 2026 – Actual',
            intro:
              'Construyendo la plataforma interna de software que usan las 11 sucursales de la empresa.',
            bullets: [
              'Diseño y entrego herramientas internas full-stack — FastAPI, PostgreSQL y React + TypeScript — que reemplazan flujos manuales de Excel para los equipos de ventas, compras y precios.',
              'Opero los servicios en AWS EC2 con Docker, nginx y GitHub Actions; tests, linting y chequeo de tipos condicionan cada release a producción.',
              'Aplico ML a la operación: generación automática de códigos de artículo SAP a partir de descripciones libres (scikit-learn + fuzzy matching) y forecasting de ventas, demanda e inventario en todas las sucursales.',
            ],
            technologies: ['FastAPI', 'PostgreSQL', 'React', 'AWS', 'Docker', 'scikit-learn'],
          },
          {
            id: 'herinox-data-scientist',
            role: 'Data Scientist',
            period: 'Abr 2026 – Ago 2026',
            bullets: [
              'Construí dashboards de rentabilidad y herramientas de análisis de margen para 11 sucursales, procesando más de 12,000 partidas de venta al mes.',
              'Automaticé los flujos de precios y el procesamiento de documentos SAP con Python, FastAPI y React.',
            ],
            technologies: ['Python', 'FastAPI', 'React'],
          },
        ],
      },
      {
        id: 'safran',
        company: 'Safran Aerosystems',
        period: 'Dic 2024 – Abr 2026',
        location: 'Chihuahua, MX',
        roles: [
          {
            id: 'safran-manufacturing',
            role: 'Ingeniero de Manufactura 4.0',
            period: 'Jul 2025 – Abr 2026',
            bullets: [
              'Construí monitoreo en Python para líneas de producción automatizadas, señalando anomalías en datos de máquina en vivo antes de que llegaran a scrap.',
              'Lideré un proyecto de automatización de torque eléctrico que reemplazó una operación manual de apriete — trazabilidad digitalizada y menos defectos de torque.',
            ],
            technologies: ['Python', 'Industrial automation', 'Data monitoring'],
            photo: {
              alt: 'Estación de torque eléctrico en la línea de producción: atornillador automatizado, controlador de torque y señalización de la estación',
              caption: 'Estación de automatización de torque eléctrico — Safran Aerosystems',
              buttonLabel: 'Ver foto de la estación de torque eléctrico',
            },
          },
          {
            id: 'safran-intern',
            role: 'Practicante de Ingeniería de Proyectos',
            period: 'Dic 2024 – Jun 2025',
            bullets: [
              'Apoyé la transferencia industrial de líneas de producción desde Niort, Francia — estandarizando procesos y automatización para la nueva planta.',
            ],
          },
        ],
      },
    ],
  },
  projects: {
    subtitle: 'Sistemas corriendo en producción hoy.',
    internalTag: 'Proyecto interno',
    viewScreenshots: 'Ver capturas',
    viewRepo: 'Ver repositorio en GitHub',
    privateRepo: 'Repositorio privado',
    demoLabel: 'App web',
    viewDemo: 'Abrir app web',
    detailsLabel: 'Detalles',
    viewDetails: 'Ver detalles del proyecto',
    closeDetails: 'Cerrar detalles',
    items: {
      quotes: {
        name: 'Pedidos Especiales',
        summary:
          'Solicitudes, cotizaciones y SLA de pedidos especiales en 11 sucursales, con seguimiento hasta su orden de compra en SAP.',
        description:
          'En producción en 11 sucursales: los vendedores envían solicitudes de pedido especial, los compradores responden con hasta cinco opciones cotizadas medidas con SLA en horario hábil por zona horaria, y los pedidos confirmados se siguen a través de sus órdenes de compra de SAP Business One, leídas en vivo y en solo lectura desde HANA, con liberaciones de crédito y notificaciones automáticas.',
        detail:
          'FastAPI + PostgreSQL y React/TypeScript en Docker sobre AWS; ocultamiento de datos por rol a nivel de esquema, máquina de estados del pedido con bloqueo de fila, consulta programada a SAP, ~1,000 pruebas automatizadas y despliegues por OIDC vía SSM.',
        screenshots: [
          {
            alt: 'Dashboard de pedidos especiales de los últimos tres meses con indicadores de volumen de solicitudes, banda de SLA, mediana de horas hábiles, conversión y pedidos en SAP, y gráficas de tendencia semanal y tiempo por etapa',
            caption: 'Dashboard de gestión',
          },
          {
            alt: 'Detalle de un pedido especial con la opción cotizada ganadora y sus partidas, las dos órdenes de compra de SAP vinculadas con su estatus y fechas, y el historial de cambios y los comentarios',
            caption: 'Pedido con sus órdenes de compra de SAP',
          },
          {
            alt: 'Lista de solicitudes de pedido especial con folio, cliente, fecha, estado, banda de SLA, prioridad y monto por solicitud',
            caption: 'Seguimiento de solicitudes',
          },
          {
            alt: 'Panel del comprador con la bandeja de notificaciones abierta mostrando solicitudes asignadas y una alerta de orden de compra parcialmente recibida',
            caption: 'Panel del comprador y notificaciones',
          },
          {
            alt: 'Pantalla de inicio de sesión del sistema en un teléfono móvil',
            caption: 'Inicio de sesión móvil',
          },
        ],
      },
      'sales-reporting': {
        name: 'Sistema de Reporte de Ventas — SAP B1 HANA',
        summary:
          'Analítica comercial con 53 KPI, presupuestos y comparación anual sobre datos de SAP HANA en vivo.',
        description:
          'Plataforma de analítica comercial para un distribuidor de acero con 10 sucursales: consulta SAP Business One (HANA) en tiempo real y en solo lectura a través de una VPN sitio a sitio, gestiona presupuestos, carteras y auditoría en PostgreSQL, y entrega 53 KPIs validados con ~300 pruebas automatizadas, 64 de ellas contra HANA real.',
        detail:
          'FastAPI + React/TypeScript en Docker sobre AWS; guardia en runtime que solo admite SELECT, RBAC con bitácora de auditoría completa, comparación anual por días hábiles equivalentes y CI/CD por OIDC con aprobación manual.',
        screenshots: [
          {
            alt: 'Tablero del Director del sistema de reporte de ventas con filtros de corte y periodo, tarjetas KPI de venta sin IVA, margen bruto, clientes nuevos, facturas y utilidad operativa, y gráficas de tendencia de doce meses',
            caption: 'Tablero del Director',
          },
          {
            alt: 'Página de presupuesto con gráfica de barras de cumplimiento por sucursal contra la meta del 100 %, leyenda de semáforo y tabla de presupuesto mensual, diario, venta estimada y venta real por sucursal',
            caption: 'Cumplimiento del presupuesto por sucursal',
          },
          {
            alt: 'Página precio–volumen que compara la venta contra el mismo mes del año anterior por días hábiles equivalentes, con barras pareadas por sucursal y tabla de venta, variación, kilos y precio por kilo',
            caption: 'Comparación anual por días hábiles',
          },
          {
            alt: 'Tablero del Director del sistema de reporte de ventas en un teléfono móvil, con el resumen de filtros y las tarjetas KPI apiladas',
            caption: 'Tablero móvil',
          },
        ],
      },
      bot: {
        name: 'Bot-Herinox — Asistente de IA sobre SAP',
        summary:
          'Asistente de chat que responde a directivos con cifras exactas de SAP y su fuente.',
        description:
          'Asistente de chat para directivos, desplegado en AWS y en fase piloto: Claude responde preguntas en español mediante tool calling con cifras exactas consultadas en vivo y en solo lectura en SAP Business One (HANA), devueltas como bloques tipados —cifras, tablas y acciones de seguimiento— con su fuente.',
        detail:
          'FastAPI + PostgreSQL y una PWA en React/TypeScript en Docker sobre AWS; 22 consultas SQL parametrizadas más un modo de consulta abierta validado sobre el árbol sintáctico contra una lista de tablas permitidas, usuario de HANA de solo lectura, límites de uso, ~280 pruebas y despliegues por OIDC condicionados a CI.',
        screenshots: [
          {
            alt: 'Chat de Bot-Herinox respondiendo «Ventas del mes por sucursal» con el total del periodo, subtotal sin IVA, notas de crédito y una tabla por sucursal de facturas, total con IVA y notas de crédito',
            caption: 'Respuesta con datos de SAP en vivo',
          },
          {
            alt: 'Chat de Bot-Herinox que pregunta qué artículo consultar y después responde con su existencia disponible en kilos por almacén, enlaces a sus movimientos y ventas, y la línea de fuente de SAP',
            caption: 'Existencia de un artículo por almacén',
          },
          {
            alt: 'Pantalla de inicio de Bot-Herinox con un saludo, preguntas sugeridas y la caja para escribir la pregunta',
            caption: 'Pantalla de inicio',
          },
        ],
      },
      payments: {
        name: 'Sistema de Conciliación de Pagos',
        summary:
          'Importa los estados de seis cuentas bancarias y concilia con SAP cerca del 95 % de los depósitos en automático.',
        description:
          'En producción desde octubre de 2026 para Crédito y Cobranza: importa los estados de cuenta de seis cuentas bancarias (CSV, TXT y PDF, con el formato detectado por su contenido), conserva solo los abonos de clientes y concilia cada uno contra los pagos de SAP Business One, en solo lectura desde HANA: alrededor del 95 % en automático, con más de 99 % de precisión en un periodo fuera de muestra. El equipo da seguimiento a cada depósito con comentarios y toda eliminación deja un registro permanente.',
        detail:
          'FastAPI + PostgreSQL y React/TypeScript (Mantine) en Docker sobre AWS; reverificación programada con candado consultivo, huella SHA-256 contra duplicados, bitácora de auditoría completa, umbral de 85 % de cobertura sobre ~430 pruebas y despliegues por OIDC.',
        screenshots: [
          {
            alt: 'Tablero de abonos agrupado por cuenta bancaria, con fecha, importe, ordenante y concepto, forma de pago, sucursal, días pendientes y estado de cada depósito; los ya registrados en SAP aparecen tachados',
            caption: 'Depósitos y estado de conciliación',
          },
          {
            alt: 'Panel de detalle de un depósito registrado en SAP, con el pago de SAP, el cliente, la factura aplicada y cómo se concilió, junto a los datos bancarios del depósito',
            caption: 'Depósito conciliado contra SAP',
          },
          {
            alt: 'Parte superior del tablero de abonos con los contadores de pendientes, sin identificar, registrados hoy y devueltos, el estado de la conexión con SAP y filtros por cuenta, estado, sucursal, forma de pago y periodo',
            caption: 'Resumen y filtros',
          },
        ],
      },
      receivables: {
        name: 'Reporte de Cartera',
        summary:
          'Cartera por sucursal y antigüedad, leída de SAP cada cinco minutos, con cierres de mes que no cambian.',
        description:
          'Desplegado en diciembre de 2026 para Crédito y Cobranza y Dirección: muestra lo que debe cada cliente por sucursal y días de atraso, leído en vivo y en solo lectura desde SAP Business One (HANA) cada cinco minutos. Los cierres de mes quedan congelados, así que un cambio posterior en SAP no altera una cifra ya reportada, y el sistema proyecta cuánto hay que cobrar para llegar a la meta de 95 % de cartera sana. Las capturas muestran datos de ejemplo.',
        detail:
          'FastAPI + PostgreSQL y React/TypeScript (Mantine) en Docker sobre AWS; cierres definitivos protegidos con disparadores en la base, exportación a PDF y Excel, acceso por sucursal, expedientes de crédito con bitácora, ~540 pruebas automatizadas y despliegues por OIDC.',
        screenshots: [
          {
            alt: 'Carátula de cuentas por cobrar con datos inventados: cartera total, cambio contra el cierre anterior y porcentaje de cartera sana contra su meta de 95 %',
            caption: 'Carátula en vivo (datos de ejemplo)',
          },
          {
            alt: 'Pantalla de cierres con datos inventados: formulario para tomar un cierre a una fecha y tabla con un cierre preliminar y uno definitivo, quién tomó cada uno y su total',
            caption: 'Cierres de mes (datos de ejemplo)',
          },
          {
            alt: 'Seguimiento de un cliente en un teléfono móvil, con el formulario de comentarios y su historial',
            caption: 'Seguimiento en móvil (datos de ejemplo)',
          },
        ],
      },
      landing: {
        name: 'Sitio Web Corporativo de Herinox',
        summary:
          'Rediseño del sitio público: catálogo de productos, mapa interactivo de sucursales y solicitudes de cotización.',
        description:
          'Sitio público de una distribuidora de acero con 12 sucursales en 7 estados, rediseñado en noviembre de 2026: catálogo con fichas de especificaciones, línea del tiempo animada sobre el mapa de sucursales y un formulario de cotización que envía cada solicitud por correo a la sucursal elegida. La portada dibuja piezas de acero con miles de puntos animados.',
        detail:
          'Laravel 13 (PHP 8.3) con Blade y MySQL; animación en canvas calculada en un Web Worker, imágenes WebP al tamaño en que se muestran, respeto a la reducción de movimiento, Cloudflare Turnstile y límite de envíos en el formulario, y un entorno Docker que reproduce el hosting compartido.',
        screenshots: [
          {
            alt: 'Portada del sitio de Herinox con el título «Acero inoxidable para cada proyecto» y un codo de tubería dibujado con miles de puntos sobre una foto del taller',
            caption: 'Portada con la animación de puntos',
          },
          {
            alt: 'Sección de productos del sitio de Herinox con tarjetas fotográficas de acero inoxidable, acero máquina y acero carbón',
            caption: 'Catálogo de productos',
          },
          {
            alt: 'Sección de sucursales con una línea del tiempo de 2001 a 2026, un mapa de México con las ubicaciones y la lista de sucursales con filtro por estado',
            caption: 'Línea del tiempo y mapa de sucursales',
          },
          { alt: 'Portada del sitio de Herinox en un teléfono móvil', caption: 'Portada en móvil' },
        ],
      },
      pricing: {
        name: 'Generador de Listas de Precios',
        summary:
          'Calcula las listas de precios de 8 sucursales, explica cada cambio y verifica su carga en SAP.',
        description:
          'En producción desde octubre de 2026: calcula las listas de precios de venta de 8 sucursales a partir del maestro de SAP Business One leído en vivo y en solo lectura desde HANA, entrega los archivos listos para cargar en SAP, registra por qué cambió cada precio y después verifica que SAP cargó cada lista.',
        detail:
          'FastAPI + PostgreSQL/Alembic y React en Docker sobre AWS; validación fail-closed, generación como trabajo en segundo plano con un pool de procesos, cero diferencias contra el motor anterior en 45,112 pares sucursal–artículo, 272 pruebas y despliegues por OIDC con rollback por health check.',
        screenshots: [
          {
            alt: 'Inicio del generador de listas de precios con las verificaciones previas (datos de SAP, tipo de cambio, lista del proveedor y parámetros de acero al carbón) y las sucursales a calcular',
            caption: 'Verificaciones previas y sucursales',
          },
          {
            alt: 'Resumen de una corrida generada con el número de precios que suben y bajan, artículos nuevos y artículos que pierden precio, y el estado de carga en SAP de la lista de cada sucursal',
            caption: 'Listas por sucursal y su carga en SAP',
          },
          {
            alt: 'Reporte de variaciones filtrado a los precios que suben, con artículo, descripción, sucursal, precio anterior y nuevo, variación porcentual y el motivo de cada cambio',
            caption: 'Variaciones con su motivo',
          },
        ],
      },
      attendance: {
        name: 'Reloj Checador',
        summary:
          'Lee los relojes de las sucursales cada cinco minutos y convierte las checadas en tarjetas listas para firma.',
        description:
          'Desplegado en AWS desde noviembre de 2026 y en validación con Recursos Humanos: lee 10 relojes checadores de las sucursales cada cinco minutos sin modificarlos nunca, guarda cada checada tal como llega, calcula la asistencia con reglas configurables y genera la tarjeta semanal de cada empleado en PDF, lista para firma. Las capturas muestran datos de ejemplo.',
        detail:
          'FastAPI + PostgreSQL y React/TypeScript (Mantine) en Docker sobre AWS; lector de relojes de solo lectura limitado a una lista cerrada de funciones, cargas idempotentes, segundo factor obligatorio, respaldos cifrados a S3 cada hora con restauración probada, ~540 pruebas automatizadas y despliegues por OIDC.',
        screenshots: [
          {
            alt: 'Vista semanal de asistencia con empleados inventados: estado de cada día, días trabajados, faltas, días incompletos e inconsistencias por persona',
            caption: 'Vista semanal (datos de ejemplo)',
          },
          {
            alt: 'Tarjeta checadora de un empleado inventado con las checadas de cada día, estado, retardo, comida, tiempo trabajado, tiempo extra y resumen de asistencias',
            caption: 'Tarjeta del empleado (datos de ejemplo)',
          },
          {
            alt: 'Pantalla de inconsistencias con empleados inventados, agrupadas por tipo: checadas sin emparejar, sin horario y sin grupo',
            caption: 'Inconsistencias por revisar (datos de ejemplo)',
          },
        ],
      },
      glpi: {
        name: 'Mesa de Servicio de TI — GLPI',
        summary:
          'Portal de soporte, SLA e inventario de 522 activos para un grupo de tres empresas.',
        description:
          'Gestión de servicios de TI para un grupo de tres empresas, en producción desde octubre de 2026: portal de autoservicio en español, categorías de tickets con SLA en horario hábil e inventario de 522 activos y 67 licencias cargado y verificado con scripts idempotentes sobre la API REST de GLPI.',
        detail:
          'GLPI 11 en AWS (EC2 detrás de CloudFront, SSM, ECR) con Docker Compose y MariaDB; despliegues con GitHub Actions autenticados por OIDC, secretos solo en SSM Parameter Store y un plugin propio en PHP para las responsivas de equipo de TI.',
        screenshots: [
          {
            alt: 'Lista de tickets de GLPI con contadores de casos abiertos, entrantes, pendientes, asignados, planeados, resueltos y cerrados, y el estado, fechas, prioridad, categoría y tiempo de resolución de cada ticket',
            caption: 'Tickets de la mesa de servicio',
          },
          {
            alt: 'Inventario de computadoras de GLPI con la entidad, estado, fabricante, tipo, modelo, ubicación y última modificación de cada activo',
            caption: 'Inventario de activos',
          },
          {
            alt: 'Lista de licencias de software de GLPI con cada licencia, su entidad y el programa que cubre',
            caption: 'Control de licencias',
          },
        ],
      },
      melanoma: {
        name: 'Detección asistida de melanoma',
        summary:
          'Proyecto de tesis: probabilidad calibrada de melanoma y mapa de activación para imágenes dermatoscópicas.',
        description:
          'Proyecto de tesis, aún sin desplegar: herramienta de apoyo a la priorización —no un dispositivo de diagnóstico— que entrega una probabilidad calibrada de melanoma y un mapa de activación para una imagen dermatoscópica. Entrenada con ISIC 2020, con particiones por paciente sin duplicados y un conjunto de prueba bloqueado.',
        detail:
          'Ensamble de tres EfficientNetV2-S (PyTorch/timm) exportado a ONNX y servido con FastAPI + ONNX Runtime y una interfaz React en una sola imagen Docker; configuración con Hydra, datos fijados por SHA-256 y verificación de paridad ONNX–PyTorch.',
        screenshots: [
          {
            alt: 'Pantalla principal de la herramienta de detección de melanoma con un área para subir una imagen dermatoscópica y cuatro imágenes de ejemplo del dataset ISIC 2020 (CC BY-NC 4.0)',
            caption: 'Pantalla de análisis',
          },
          {
            alt: 'Resultado del análisis de un ejemplo de melanoma de ISIC 2020: probabilidad calibrada frente a la tasa base, recomendación de referir a dermatología y mapa de activación sobre la lesión',
            caption: 'Resultado: lesión referida',
          },
          {
            alt: 'Resultado del análisis de un ejemplo benigno de ISIC 2020: probabilidad calibrada baja, por debajo del umbral de referencia, con su mapa de activación',
            caption: 'Resultado: lesión bajo el umbral',
          },
        ],
      },
    },
  },
  education: {
    entries: [
      {
        id: 'uach',
        institution: 'Universidad Autónoma de Chihuahua',
        degree: 'Licenciatura en Ingeniería Física',
        location: 'Chihuahua, MX',
        period: '2019–2024',
      },
    ],
    certificationsTitle: 'Certificaciones',
    opensPdf: 'abre el PDF en una pestaña nueva',
    viewPdf: 'Ver PDF',
  },
  research: {
    items: {
      melanoma: {
        title: 'Detección temprana de melanoma con IA',
        event: 'I Verano de Investigación Científica, UACH · 2023',
        description:
          'Lideré un proyecto de investigación sobre detección temprana de melanoma con redes neuronales convolucionales — un clasificador VGG16 con transfer learning sobre imágenes dermatoscópicas que alcanzó un F1-score de 88%. Presentado en la UACH.',
        tags: ['TensorFlow/Keras', 'VGG16', 'Deep learning'],
        media: [
          {
            label: 'Presentación',
            alt: 'Edgar presentando el proyecto de detección de melanoma en la UACH, junto al póster proyectado',
            title: 'Presentando el proyecto en la UACH',
            subtitle: 'I Verano de Investigación Científica · 2023',
          },
          {
            label: 'Reconocimiento',
            alt: 'Reconocimiento por la participación activa en el I Verano de Investigación Científica, otorgado por la Facultad de Ingeniería de la UACH',
            title: 'Reconocimiento — I Verano de Investigación Científica',
            subtitle: 'Facultad de Ingeniería, UACH · 2023',
          },
        ],
      },
      fresnel: {
        title: 'Coeficientes de Fresnel para optimización de paneles solares',
        event: 'LXVII Congreso Nacional de Física, SMF · Oct 2024',
        description:
          'Validación teórico-experimental de los coeficientes de Fresnel con un láser de He-Ne, aplicada al diseño de recubrimientos antirreflejantes para paneles solares. Presentado como primer autor (póster, sesión de Óptica).',
        tags: ['Óptica', 'Física experimental'],
        media: [
          {
            label: 'En el congreso',
            alt: 'Edgar presentando el póster de coeficientes de Fresnel a un asistente en el LXVII Congreso Nacional de Física',
            title: 'Sesión de pósters en el LXVII Congreso Nacional de Física',
            subtitle: 'Sociedad Mexicana de Física · Oct 2024',
          },
          {
            label: 'Póster',
            alt: 'Póster completo: análisis teórico-experimental de los coeficientes de Fresnel y su potencial aplicación en la optimización de paneles solares',
            title:
              'Análisis Teórico-Experimental de los Coeficientes de Fresnel y su Potencial Aplicación en la Optimización de Paneles Solares',
            subtitle: 'Póster · LXVII Congreso Nacional de Física · Oct 2024',
          },
          {
            label: 'Certificado',
            alt: 'Certificado de participación en el LXVII Congreso Nacional de Física, expedido por la Sociedad Mexicana de Física',
            title: 'Certificado de participación — LXVII Congreso Nacional de Física',
            subtitle: 'Sociedad Mexicana de Física · Oct 2024',
          },
          {
            label: 'Constancia de póster',
            alt: 'Constancia de la Sociedad Mexicana de Física que acredita la presentación del póster en la sesión de Óptica',
            title: 'Constancia de presentación de póster — sesión de Óptica',
            subtitle: 'Sociedad Mexicana de Física · Oct 2024',
          },
        ],
      },
      raman: {
        title: 'Espectroscopía Raman para control de calidad de licores',
        event: 'UACH',
        description:
          'Cuantifiqué etanol en seis licores comerciales y busqué alcoholes tóxicos (metanol, isopropanol) mediante espectroscopía Raman — curvas de calibración por regresión lineal (R² 0.997) que validaron lo declarado en las etiquetas.',
        tags: ['Espectroscopía', 'Análisis de datos', 'Regresión'],
        media: [
          {
            label: 'Póster',
            alt: 'Póster completo: cuantificación de etanol y detección de contaminantes tóxicos en licores comerciales mediante espectroscopía Raman',
            title:
              'Cuantificación de Etanol y Detección de Contaminantes Tóxicos en Licores Comerciales mediante Espectroscopía Raman',
            subtitle: 'Póster · UACH',
          },
        ],
      },
    },
  },
  contact: {
    blurb:
      'Abierto a oportunidades — si estás construyendo algo donde el machine learning se encuentra con producción, hablemos.',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    whatsapp: 'WhatsApp',
  },
  footer: {
    navAriaLabel: 'Navegación del pie de página',
    tagline: 'Construido con React + Vite · Desplegado en Cloudflare Pages',
  },
  ui: {
    languageToggle: {
      label: 'Switch to English',
      code: 'EN',
    },
    menu: {
      open: 'Abrir menú',
      close: 'Cerrar menú',
    },
    lightbox: {
      close: 'Cerrar visor',
      previous: 'Anterior',
      next: 'Siguiente',
      of: 'de',
    },
    skipToContent: 'Saltar al contenido',
  },
}
