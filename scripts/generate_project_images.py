#!/usr/bin/env python3
"""Genera las imágenes WebP de la sección Projects desde raw-assets/screenshots/.

Antes de exportar, CENSURA (pixelado, color plano o desenfoque) las zonas con datos de negocio reales (nombres de
clientes, montos, folios de factura) detectadas en la revisión manual de cada
captura; los originales de raw-assets/ quedan intactos. Produce dos tamaños en
public/images/projects/:
  <nombre>-thumb.webp (800px de ancho, para la retícula)
  <nombre>-large.webp (1600px de ancho, para el visor)
Las capturas más angostas que esos anchos (p. ej. móvil) no se amplían.
Los originales ausentes en raw-assets/ se omiten con aviso.

Correr tras cambiar capturas:  python3 scripts/generate_project_images.py
Las dimensiones impresas deben reflejarse en src/content/projects.ts.
Requiere: Pillow (pip install pillow).
"""

import os

from PIL import Image, ImageFilter

SIZES = ((800, "thumb", 80), (1600, "large", 76))
SRC_DIR = "raw-assets/screenshots"
OUT_DIR = "public/images/projects"

# Modos de censura por caja (sin modo: pixelado).
#  - pixelado: bloques de BLOCK px; texto ilegible con textura visible.
#  - FLAT: color plano (promedio de la zona); para cuando la longitud o el
#    color de lo pixelado seguirían delatando un resultado.
#  - BLUR: desenfoque gaussiano fuerte (reducción + blur encadenados) que deja
#    la mancha del texto sin ningún trazo recuperable; conserva mejor el
#    aspecto de la UI que el pixelado.
BLOCK = 12
FLAT = "flat"
BLUR = "blur"
# BLUR: factor de reducción y radios de desenfoque (en la versión reducida y en
# la restaurada). Con texto de ~10 px de alto, la reducción lo deja en <2 px
# antes del primer blur: no queda ningún glifo que reconstruir.
BLUR_SHRINK = 6
BLUR_RADIUS_SMALL = 2.0
BLUR_RADIUS_LARGE = 5.0

# Caja de censura: (x0, y0, x1, y1[, modo]).
Box = tuple[int, int, int, int] | tuple[int, int, int, int, str]

# Precio–volumen: barras (x0, x1, y_tope) medidas del original. La etiqueta
# "N.N M" en pesos ocupa la franja de ~3 a ~9 px sobre el tope de cada barra y
# puede sobresalir unos px a los lados; se tapa esa franja.
YOY_BARS: list[tuple[int, int, int]] = [
    (78, 96, 515),
    (98, 116, 446),
    (146, 164, 499),
    (166, 184, 461),
    (215, 233, 474),
    (235, 253, 449),
    (283, 301, 517),
    (303, 321, 511),
    (351, 369, 430),
    (371, 389, 410),
    (420, 438, 484),
    (440, 458, 475),
    (488, 506, 499),
    (508, 526, 493),
    (556, 574, 467),
    (576, 594, 469),
    (625, 643, 489),
    (645, 663, 494),
    (693, 711, 439),
    (713, 731, 455),
]
YOY_BAR_LABEL_BOXES: list[Box] = [
    (x0 - 8, top - 12, x1 + 8, top - 2, BLUR) for x0, x1, top in YOY_BARS
]

# Cajas (x0, y0, x1, y1[, modo]) en coordenadas del original de cada captura
# sobre datos sensibles. Documentar aquí QUÉ tapa cada caja al agregar
# capturas nuevas.
REDACTIONS: dict[str, list[Box]] = {
    # Capturas de producción de 1600x900 (área de página, sin la interfaz del
    # navegador). El nombre de Edgar (dueño del sitio) en cabeceras y saludos
    # queda visible; se tapan los de cualquier otra persona.
    #
    # Dashboard de Pedidos Especiales, últimos 3 meses: valor del KPI "Pedido
    # SAP (MXN)" con su línea "origen" (MXN/USD) y los dos importes de la
    # línea "Referencia (cotizadas hoy)". Las métricas operativas (conteos,
    # horas, %) y las gráficas quedan. El KPI (texto grande) lleva dos
    # pasadas.
    "cotizaciones-1-tablero.png": [
        (1368, 244, 1564, 362, BLUR),
        (1368, 244, 1564, 362, BLUR),
        (428, 388, 738, 408, BLUR),
    ],
    # Solicitud con su pedido en SAP (MTZ-681, dos OC):
    #  - Opción ganadora: importe en USD, tipo de cambio y consolidado en MXN;
    #    columnas Precio unit., Importe y Proveedor de la tabla de partidas
    #    (No., Cotizado, Moneda y Entrega quedan).
    #  - Tarjetas "Pedido en SAP": número de cada OC, la línea con proveedor,
    #    subtotal, IVA, total y TC, y el nombre del encargado de compras.
    #    Estatus, sucursal, fechas y "Sin entradas/factura" quedan.
    #  - Historial y comentarios: nombres de quien hizo cada cambio y de quien
    #    comentó (los estados y el texto genérico del comentario quedan).
    "cotizaciones-2-pedido-oc.png": [
        (664, 120, 1218, 142, BLUR),
        (676, 194, 872, 256, BLUR),
        (884, 194, 1066, 256, BLUR),
        (1370, 194, 1556, 256, BLUR),
        (396, 340, 520, 362, BLUR),
        (246, 363, 956, 384, BLUR),
        (392, 400, 540, 417, BLUR),
        (396, 502, 520, 524, BLUR),
        (246, 526, 1048, 547, BLUR),
        (392, 563, 540, 580, BLUR),
        (280, 730, 383, 747, BLUR),
        (280, 800, 383, 817, BLUR),
        (280, 870, 360, 887, BLUR),
        (934, 719, 1018, 736, BLUR),
    ],
    # Solicitudes: columna Cliente (empresas y personas) y columna Monto con
    # importes de referencia. Folio, fecha, estado, banda y prioridad quedan.
    "cotizaciones-3-solicitudes.png": [
        (418, 300, 722, 900, BLUR),
        (1122, 300, 1320, 900, BLUR),
    ],
    # Panel de comprador con notificaciones (1600x736): nombre del usuario en
    # la cabecera, columna Cliente y el número de OC de SAP citado en la
    # notificación de recepción parcial.
    "cotizaciones-4-notificaciones.jpg": [
        (1455, 16, 1548, 40),
        (298, 338, 700, 700),
        (1126, 404, 1202, 427),
    ],
    # cotizaciones-5-movil.jpg: pantalla de acceso, sin datos de negocio.
    #
    # Tablero del Director de ventas (871x889). Criterio: se tapan valores
    # absolutos en pesos y conteos de negocio; quedan la UI, los porcentajes
    # y los nombres de sucursal de la línea de filtros (sin valor asociado).
    #  - Valor de los KPI Venta sin IVA, Margen bruto, Clientes nuevos y
    #    Facturas (la línea "% vs mes anterior" bajo cada uno queda).
    #  - Ejes en pesos de Venta sin IVA, Margen bruto y Utilidad operativa,
    #    y eje de conteo de Clientes nuevos; las curvas/barras quedan.
    "reporte-ventas-1-tablero.jpg": [
        (26, 356, 176, 375, BLUR),
        (196, 356, 346, 375, BLUR),
        (366, 356, 516, 375, BLUR),
        (536, 356, 686, 375, BLUR),
        (26, 494, 68, 634, BLUR),
        (454, 494, 496, 634, BLUR),
        (26, 722, 68, 864, BLUR),
        (450, 722, 498, 864, BLUR),
    ],
    # Presupuesto (766x868). Sucursal anónima: barras, semáforos y porcentajes
    # quedan; se tapan los nombres de sucursal y todo importe en pesos.
    #  - Nombres de sucursal del eje de la gráfica de cumplimiento.
    #  - Tabla lateral: columnas Presupuesto al corte, Venta real y Variación
    #    (la columna Cumplimiento en % queda).
    #  - Línea de totales: importes de Presupuesto al corte, Venta real,
    #    Variación y Proyección de cierre (el % de cumplimiento global queda).
    #  - Tabla inferior: columna Sucursal y columnas de pesos (presupuestos,
    #    ventas y diferencia); el semáforo y "Días de venta" quedan.
    "reporte-ventas-2-presupuesto.jpg": [
        (26, 328, 106, 530, BLUR),
        (486, 326, 754, 530, BLUR),
        (204, 564, 252, 581, BLUR),
        (298, 564, 346, 581, BLUR),
        (393, 564, 440, 581, BLUR),
        (525, 564, 573, 581, BLUR),
        (12, 630, 122, 830, BLUR),
        (170, 630, 645, 830, BLUR),
    ],
    # Precio–volumen (772x868). Se tapan el eje en pesos, la etiqueta de valor
    # sobre cada barra (franja fija encima de cada barra), los nombres de
    # sucursal del eje X y de la tabla, y las columnas de la tabla (pesos,
    # kilos y $/KG). Quedan las barras pareadas, el % de variación bajo cada
    # sucursal, el resumen "N de 10 sucursales crecieron" y la fila TOTAL
    # (solo su etiqueta).
    "reporte-ventas-3-vs-anio.jpg": [
        (24, 386, 62, 546, BLUR),
        *YOY_BAR_LABEL_BOXES,
        (24, 547, 754, 558, BLUR),
        (14, 646, 176, 842, BLUR),
        (178, 626, 772, 844, BLUR),
    ],
    # Tablero del Director en móvil (739x1600): valor de los KPI Venta sin
    # IVA, Margen bruto, Clientes nuevos y Facturas; sus "% vs mes anterior"
    # y los nombres de sucursal de la línea de filtros quedan.
    "reporte-ventas-4-movil.jpg": [
        (48, 834, 348, 876, BLUR),
        (398, 805, 692, 848, BLUR),
        (48, 1130, 348, 1168, BLUR),
        (398, 1130, 692, 1172, BLUR),
    ],
    # bot-Herinox, en las tres: saldo de consultas del mes ("$N de $N
    # disponibles") en la cabecera.
    #
    # "Ventas del mes por sucursal": total del periodo, subtotal sin IVA,
    # importe y número de notas de crédito, número de facturas en el texto y
    # columnas Facturas, Total con IVA y Notas de crédito de la tabla (los
    # nombres de sucursal quedan). El total (~40 px de alto) lleva dos
    # pasadas: con una sola aún se distinguían los grupos de dígitos.
    "bot-1-chat.png": [
        (1036, 58, 1204, 78, BLUR),
        (388, 188, 756, 240, BLUR),
        (388, 188, 756, 240, BLUR),
        (1052, 280, 1198, 302, BLUR),
        (516, 323, 538, 343, BLUR),
        (1062, 322, 1198, 344, BLUR),
        (419, 371, 454, 391, BLUR),
        (640, 466, 692, 752, BLUR),
        (818, 466, 954, 752, BLUR),
        (1068, 466, 1182, 752, BLUR),
    ],
    # "Existencia de un artículo": nombre del esquema de SAP en las dos líneas
    # "Fuente", número de OC de la pregunta siguiente y la línea cortada al pie
    # con el nombre y usuario de quien la capturó. Artículo, almacén y
    # existencias quedan.
    "bot-2-chat.png": [
        (1036, 58, 1204, 78, BLUR),
        (543, 225, 732, 243, BLUR),
        (543, 641, 732, 659, BLUR),
        (1096, 700, 1176, 722, BLUR),
        (388, 757, 1200, 779, BLUR),
    ],
    # Pantalla de inicio: solo el saldo de la cabecera.
    "bot-3-inicio.png": [
        (1036, 58, 1204, 78, BLUR),
    ],
    # Pagos, lista agrupada por cuenta: número de la cuenta bancaria y total en
    # pesos del grupo ("N pagos" queda), columnas Importe y Cliente/concepto
    # (ordenantes, conceptos y referencias) y el folio de SAP bajo cada
    # "Registrado". Fecha, forma de pago, banco, sucursal, días y estados
    # quedan.
    "pagos-1-depositos.png": [
        (416, 106, 516, 128, BLUR),
        (1440, 105, 1562, 128, BLUR),
        (408, 140, 504, 900, BLUR),
        (512, 140, 880, 900, BLUR),
        *[(1444, y - 10, 1545, y + 10, BLUR) for y in (175, 231, 348, 404, 459, 515, 571, 627, 683, 799)],
    ],
    # Detalle de un abono conciliado:
    #  - Lista atenuada del fondo: número de cuenta e importes y clientes.
    #  - Cabecera: importe (texto grande, dos pasadas), ordenante y concepto
    #    (con referencia).
    #  - "En SAP": folio del pago, cliente con su código, importe, usuario que
    #    capturó, folio e importe de la factura aplicada. Sucursal, fecha,
    #    medio y "Cómo se concilió" quedan.
    #  - "En el banco": ordenante, cuenta CLABE del ordenante, RFC, concepto y
    #    referencia. Cuenta (banco), fecha y forma de pago quedan.
    "pagos-2-conciliacion.png": [
        (416, 106, 516, 128, BLUR),
        (408, 140, 820, 900, BLUR),
        (848, 74, 1034, 112, BLUR),
        (848, 74, 1034, 112, BLUR),
        (848, 114, 1200, 138, BLUR),
        (848, 142, 1030, 164, BLUR),
        (848, 374, 962, 396, BLUR),
        (848, 422, 1150, 464, BLUR),
        (1204, 422, 1294, 444, BLUR),
        (1204, 543, 1250, 563, BLUR),
        (848, 614, 960, 636, BLUR),
        (1464, 614, 1556, 636, BLUR),
        (1204, 790, 1506, 812, BLUR),
        (848, 840, 1020, 862, BLUR),
        (1204, 840, 1340, 862, BLUR),
        (848, 885, 1030, 900, BLUR),
        (1204, 885, 1280, 900, BLUR),
    ],
    # Resumen del tablero de abonos: importes MXN/USD bajo "Pendientes",
    # importes de la línea "N pagos · se muestran N", y de la lista: número de
    # cuenta, total del grupo, importes, clientes y folios de SAP. Los conteos
    # de las tarjetas, filtros y estados quedan.
    "pagos-3-resumen.png": [
        (292, 228, 440, 268, BLUR),
        (502, 570, 782, 592, BLUR),
        (416, 658, 516, 680, BLUR),
        (1440, 657, 1562, 680, BLUR),
        (408, 692, 504, 900, BLUR),
        (512, 692, 880, 900, BLUR),
        (1444, 717, 1545, 737, BLUR),
        (1444, 773, 1545, 793, BLUR),
        (1444, 888, 1545, 900, BLUR),
    ],
    # Listas de Precios, inicio: nombre del proveedor de la lista de acero
    # inoxidable en el título de la verificación y en el encabezado de la
    # columna de sucursales. El tipo de cambio y las sucursales quedan.
    "precios-1-inicio.png": [
        (169, 506, 260, 528, BLUR),
        (1215, 371, 1293, 389, BLUR),
    ],
    # precios-2-listas.png: conteos de cambios y estado de carga en SAP por
    # sucursal; sin datos sensibles, no lleva cajas.
    #
    # Variaciones ("Suben"): columna "Precio en SAP → Precio nuevo". Artículo,
    # descripción, sucursal, Δ % y motivo quedan.
    "precios-3-variaciones.png": [
        (812, 400, 1022, 900, BLUR),
    ],
    # GLPI, casos: columna Título (muchos llevan nombres de personas o de
    # terceros) y columnas Solicitante y Asignado a. Contadores, estado,
    # fechas, prioridad, categoría y tiempo en resolver quedan.
    "glpi-1-tickets.png": [
        (140, 305, 482, 737, BLUR),
        (986, 305, 1286, 737, BLUR),
    ],
    # Inventario de computadoras: columnas Nombre (nombre del equipo), Número
    # de serial y Usuario. Entidad, estado, fabricante, tipo, modelo,
    # ubicación y fecha quedan.
    "glpi-2-activos.png": [
        (116, 172, 206, 830, BLUR),
        (484, 172, 662, 830, BLUR),
        (1386, 172, 1545, 830, BLUR),
    ],
    # Licencias: fragmento final de la clave ("…XXXX") en el nombre de cada
    # licencia; "Microsoft Office 2016 – clave", entidad y programa quedan.
    "glpi-3-licencias.png": [
        (290, 158, 342, 642, BLUR),
    ],
    # melanoma-*.png: demo local con imágenes de ejemplo del ISIC 2020
    # Challenge Dataset (CC BY-NC 4.0); sin censura.
    #
    # cartera-*.jpg (capturas del manual de uso) y checador-*.png (base de
    # demostración): personas, clientes e importes inventados; sin censura.
    # La tarjeta va recortada a 1200x1125, sin la nota del pie.
    #
    # landing-*.png: sitio público www.herinox.com.mx; sin censura.
}

SCREENSHOTS: list[tuple[str, str]] = [
    ("reporte-ventas-1-tablero.jpg", "sales-1-dashboard"),
    ("reporte-ventas-2-presupuesto.jpg", "sales-2-budget"),
    ("reporte-ventas-3-vs-anio.jpg", "sales-3-yoy"),
    ("reporte-ventas-4-movil.jpg", "sales-4-mobile"),
    ("cotizaciones-1-tablero.png", "quotes-1-dashboard"),
    ("cotizaciones-2-pedido-oc.png", "quotes-2-order-po"),
    ("cotizaciones-3-solicitudes.png", "quotes-3-requests"),
    ("cotizaciones-4-notificaciones.jpg", "quotes-4-notifications"),
    ("cotizaciones-5-movil.jpg", "quotes-5-mobile"),
    ("bot-1-chat.png", "bot-1-chat"),
    ("bot-2-chat.png", "bot-2-chat"),
    ("bot-3-inicio.png", "bot-3-home"),
    ("pagos-1-depositos.png", "payments-1-deposits"),
    ("pagos-2-conciliacion.png", "payments-2-reconciliation"),
    ("pagos-3-resumen.png", "payments-3-summary"),
    ("precios-1-inicio.png", "pricing-1-home"),
    ("precios-2-listas.png", "pricing-2-lists"),
    ("precios-3-variaciones.png", "pricing-3-variations"),
    ("glpi-1-tickets.png", "glpi-1-tickets"),
    ("glpi-2-activos.png", "glpi-2-assets"),
    ("glpi-3-licencias.png", "glpi-3-licenses"),
    ("cartera-1-caratula.jpg", "receivables-1-cover"),
    ("cartera-2-cierres.jpg", "receivables-2-closings"),
    ("cartera-3-seguimiento.jpg", "receivables-3-mobile"),
    ("checador-1-semana.png", "attendance-1-week"),
    ("checador-2-tarjeta.png", "attendance-2-timecard"),
    ("checador-3-inconsistencias.png", "attendance-3-issues"),
    ("landing-1-portada.png", "landing-1-home"),
    ("landing-2-productos.png", "landing-2-products"),
    ("landing-3-sucursales.png", "landing-3-branches"),
    ("landing-4-movil.png", "landing-4-mobile"),
    ("melanoma-1-inicio.png", "melanoma-1-home"),
    ("melanoma-2-resultado.png", "melanoma-2-result"),
    ("melanoma-3-resultado.png", "melanoma-3-result"),
]


def redact(image: Image.Image, box: Box) -> None:
    """Censura irreversible de la región según el modo de la caja."""
    x0, y0, x1, y1 = box[:4]
    mode = box[4] if len(box) == 5 else None
    region = image.crop((x0, y0, x1, y1))
    w, h = region.size
    if mode == BLUR:
        small = region.resize(
            (max(1, w // BLUR_SHRINK), max(1, h // BLUR_SHRINK)), Image.BILINEAR
        ).filter(ImageFilter.GaussianBlur(BLUR_RADIUS_SMALL))
        result = small.resize((w, h), Image.BILINEAR).filter(
            ImageFilter.GaussianBlur(BLUR_RADIUS_LARGE)
        )
    else:
        block = 100_000 if mode == FLAT else BLOCK
        small = region.resize((max(1, w // block), max(1, h // block)), Image.BILINEAR)
        result = small.resize((w, h), Image.NEAREST)
    image.paste(result, (x0, y0, x1, y1))


def main() -> None:
    os.makedirs(OUT_DIR, exist_ok=True)
    total = 0
    for src, base in SCREENSHOTS:
        path = f"{SRC_DIR}/{src}"
        if not os.path.exists(path):
            # Los originales no viajan entre máquinas: se regeneran solo las
            # capturas cuyo original esté disponible localmente.
            print(f"{base}: sin original en {SRC_DIR}, se omite")
            continue
        image = Image.open(path).convert("RGB")
        for box in REDACTIONS.get(src, []):
            redact(image, box)
        for target, suffix, quality in SIZES:
            # Nunca se amplía: capturas más angostas que el objetivo (móvil)
            # conservan su ancho nativo.
            width = min(target, image.width)
            height = round(width / image.width * image.height)
            resized = image.resize((width, height), Image.LANCZOS)
            out = f"{OUT_DIR}/{base}-{suffix}.webp"
            resized.save(out, "WEBP", quality=quality, method=6)
            size = os.path.getsize(out)
            total += size
            print(f"{base}-{suffix}.webp  {width}x{height}  {size / 1024:.0f} KB")
    print(f"TOTAL: {total / 1024:.0f} KB")


if __name__ == "__main__":
    main()
