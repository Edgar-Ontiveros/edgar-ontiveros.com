# edgar-ontiveros.com — Estructura y contenido v2

Dirección: **Constelación** · One-page EN/ES · React 19 + TypeScript + Vite + Tailwind v4 · Cloudflare Pages
Copy del sitio en inglés (idioma default); la versión ES se genera como espejo al construir.

---

## 0 · Header (fijo)

- Izquierda: monograma `EO·` en mono cian (favicon usa el mismo).
- Nav por anclas: About · Stack · Experience · Projects · Education · Research · Contact.
- Extremo derecho: toggle **EN/ES** (el sitio es solo de tema oscuro).
- Comportamiento: transparente sobre el hero; con scroll toma fondo `#0A0E1A` translúcido con borde inferior sutil. Ancla activa en cian. Móvil: menú de pantalla completa.

## 1 · Hero

- Fondo: canvas con el **grafo-constelación**. Los nodos son el stack real (Python, FastAPI, PostgreSQL, React, TypeScript, Docker, AWS, scikit-learn, TensorFlow, nginx, GitHub Actions, Pandas). Drift lento, enlaces por proximidad, atracción sutil al cursor; hover sobre un nodo ilumina sus conexiones. Con `prefers-reduced-motion`: constelación estática.
- Copy EN:
  - Eyebrow (mono): `PHYSICS ENGINEER · CHIHUAHUA, MX`
  - H1: **Edgar Ontiveros**
  - Typewriter (cian, cursor ámbar): `Machine Learning Engineer / Developer`
  - Frase de valor: *"I take systems from idea to production — the API, the data model, the interface, and the deploy."*
  - CTAs: **Get in touch** (primario) · **Download CV** (secundario) · iconos GitHub / LinkedIn.
- ES: typewriter `Ingeniero de Machine Learning / Developer`; frase: *"Llevo sistemas de la idea a producción — el API, el modelo de datos, la interfaz y el deploy."*

## 2 · About — `01`

- Layout: foto (la del CV) a la izquierda con marco sutil de nodos; texto a la derecha. Apilado en móvil.
- Copy EN:

> I'm a physics engineer who ended up doing what physicists do best: building models that have to survive contact with reality. Today that means production software — I design REST APIs in FastAPI, model data in PostgreSQL, build interfaces in React, and deploy on AWS with Docker and CI/CD. Machine learning goes in where it solves something real — forecasting, classification, similarity matching — always shipped as an application people use daily, never a notebook that stops at the analysis. Currently building the internal platform used across Herinox's 12 branches; previously, automation and production data systems in aerospace at Safran.

- Metric chips (3): `2+ years shipping` · `9 systems in production` · `12 branches served`
- Idiomas: se omiten en el sitio (quedan en el CV descargable).

## 3 · Stack — `02`

- Grid de categorías; **cada tecnología con su logo**: simple-icons (paquete npm, SVG inline) en monocromo tintado al tema, y color de marca o cian al hover. Si una marca no existe en simple-icons (p. ej. AWS), se usa un SVG local en `raw-assets/icons/`. Los conceptos sin marca (REST APIs, Forecasting) van como chip de texto sin logo.
- Etiqueta de nivel por tecnología: `daily` (cian) / `solid` (gris) / `learning` (ámbar). Sin barras de porcentaje.
- Categorías y etiquetas propuestas (ajustables en iteración):
  - **Backend & APIs**: Python (daily) · FastAPI (daily) · Pydantic (daily) · SQLAlchemy (daily) · Django (solid) · REST APIs (daily)
  - **Databases**: PostgreSQL (daily) · SQL (daily) · Alembic (solid) · SQLite (solid) · Supabase (solid)
  - **Cloud & DevOps**: Docker (daily) · AWS EC2/EBS (solid) · GitHub Actions (solid) · nginx (solid) · Linux (daily)
  - **Machine Learning & Data**: scikit-learn (solid) · TensorFlow/Keras (solid) · Pandas (daily) · NumPy (daily) · Forecasting (solid)
  - **Frontend**: React (daily) · TypeScript (daily) · Vite (daily) · Streamlit (solid)
  - **Testing & Quality**: pytest (daily) · ruff (daily) · mypy (solid) · Git (daily)
  - **BI & ERP**: Power BI (solid) · SAP (solid)

## 4 · Experience — `03`

Una tarjeta por empresa (logo, nombre, periodo total y ubicación, una sola vez); dentro, sus puestos del más reciente al más antiguo, unidos por un riel con nodos cian, con su periodo en mono y tags de stack.

**Aug 2026 – Present · Machine Learning Engineer & Developer · Herinox — Chihuahua, MX**
*Building the internal software platform used across the company's 12 branches.*
- Design and ship full-stack internal tools — FastAPI, PostgreSQL and React + TypeScript — replacing manual Excel workflows for the sales, purchasing and pricing teams.
- Operate services on AWS EC2 with Docker, nginx and GitHub Actions; tests, linting and type checks gate every production release.
- Apply ML to operations: auto-generating SAP article codes from free-text descriptions (scikit-learn + fuzzy matching) and forecasting sales, demand and inventory across all branches.
`FastAPI · PostgreSQL · React · AWS · Docker · scikit-learn`

**Apr 2026 – Aug 2026 · Data Scientist · Herinox — Chihuahua, MX**
- Built profitability dashboards and margin-analysis tools for 11 branches, processing 12,000+ monthly sales line items.
- Automated pricing workflows and SAP document processing with Python, FastAPI and React.
`Python · FastAPI · React`

**Jul 2025 – Apr 2026 · Manufacturing Engineer 4.0 · Safran Aerosystems — Chihuahua, MX**
- Built Python monitoring for automated production lines, flagging anomalies in live machine data before they reached scrap.
- Led an electric-torque automation project that replaced a manual tightening operation — digitized traceability and reduced torque-related defects.
- **Foto de torque, discreta**: thumbnail (~180 px) dentro de la tarjeta; click abre lightbox con caption *"Electric-torque automation station — Safran Aerosystems"*. En el build se encuadra el crop para dejar fuera a la persona del fondo.
`Python · Industrial automation · Data monitoring`

**Dec 2024 – Jun 2025 · Project Engineer Intern · Safran Aerosystems — Chihuahua, MX**
- Supported the industrial transfer of production lines from Niort, France — standardizing processes and automation for the new site.

## 5 · Projects — `04 · Production systems`

- Subtítulo de sección: *"Systems currently running in production."*
- Dos niveles en desktop: 4 proyectos principales en tarjetas medianas (2 por fila) y 6 compactas (3 por fila); en tablet, 2 columnas, y en móvil, 1. Cada tarjeta: miniatura que rota entre sus capturas horizontales (blur-up y crossfade; fija con reduced-motion), nombre, resumen de una frase, chips de tecnología (3 y "+N" en las compactas) y botón *"Details" / "Detalles"*, que abre una ventana con la descripción completa, la línea de detalle en mono y todas las tecnologías; además, enlace a GitHub en todas y enlace a la app web en producción cuando existe (tomado del README o de la configuración de despliegue de cada repositorio, verificado con 200). Los repositorios privados llevan un candado junto al logo de GitHub con tooltip *"Private repository" / "Repositorio privado"*, que también va en el nombre accesible del enlace. Al hacer clic en la miniatura se abre el visor con todas las capturas y su pie.
- Textos completos (EN/ES), alt y pie de cada captura: `src/content/en.ts` / `es.ts`; datos (orden, enlaces, visibilidad, capturas): `src/content/projects.ts`.

1. **Special Orders System** — In production across 11 branches: sales reps submit special-order requests, buyers answer with up to five quoted options tracked against business-hours SLAs per time zone, and confirmed orders are followed through their SAP Business One purchase orders, read live and read-only from HANA, with credit holds and automatic notifications. FastAPI + PostgreSQL and React/TypeScript in Docker on AWS; schema-level data hiding by role, a row-locking order state machine, scheduled SAP polling, ~1,000 automated tests and OIDC deploys over SSM.
   `FastAPI · PostgreSQL · React + TypeScript · SAP HANA (hdbcli) · AWS · GitHub Actions`
   GitHub `Edgar-Ontiveros/proyecto-cotizaciones` (privado) · app web https://cotizaciones.appsherinox.com/
2. **Assisted Melanoma Detection** — Thesis project, not yet deployed: a triage-support tool — not a diagnostic device — that returns a calibrated melanoma probability and a class-activation map for a dermatoscopic image. Trained on ISIC 2020 with deduplicated, patient-grouped splits and a locked test set. Ensemble of three EfficientNetV2-S networks (PyTorch/timm) exported to ONNX and served by FastAPI + ONNX Runtime with a React UI in a single Docker image; Hydra configs, SHA-256-pinned data and an ONNX–PyTorch parity check.
   `PyTorch · timm · ONNX Runtime · FastAPI · React + TypeScript · Docker`
   GitHub `Edgar-Ontiveros/melanoma-detection` (público) · sin app web (no desplegado)
3. **Bot-Herinox — AI Assistant over SAP** — Chat assistant for executives, in production on AWS: Claude answers questions in Spanish through tool calling with exact figures queried live and read-only from SAP Business One (HANA), returned as typed blocks — figures, tables and follow-up actions — with their source. FastAPI + PostgreSQL and a React/TypeScript PWA in Docker on AWS; 22 parameterized SQL queries plus an open-query mode validated on the syntax tree against a table allow-list, a read-only HANA user, rate limits, ~280 tests and CI-gated OIDC deploys.
   `FastAPI · Claude API · SAP HANA (hdbcli) · PostgreSQL · React + TypeScript · AWS`
   GitHub `Edgar-Ontiveros/bot-Herinox` (privado) · app web https://bot.appsherinox.com/
4. **Sales Reporting System — SAP B1 HANA** — Commercial analytics platform for a 10-branch steel distributor: queries SAP Business One (HANA) in real time and read-only over a site-to-site VPN, manages budgets, portfolios and auditing in PostgreSQL, and delivers 53 KPIs validated with ~300 automated tests, 64 of them against live HANA. FastAPI + React/TypeScript in Docker on AWS; SELECT-only runtime guard, RBAC with a full audit log, business-day-equivalent year-over-year comparison, and OIDC-gated CI/CD with manual approval.
   `FastAPI · PostgreSQL · SAP HANA (hdbcli) · React + TypeScript · Docker · AWS`
   GitHub `Edgar-Ontiveros/ventas-proyecto` (privado) · app web https://ventas.appsherinox.com/
5. **Payment Reconciliation System** — In production since October 2026 for Credit & Collections: imports statements from six bank accounts (CSV, TXT and PDF, with the format detected from the content), keeps only customer deposits and reconciles each one against payments in SAP Business One, read-only from HANA — about 95% automatically, with over 99% precision on a held-out period. Teams follow up on each deposit with comments, and deletions leave a permanent record. FastAPI + PostgreSQL and React/TypeScript (Mantine) in Docker on AWS; scheduled re-checks under an advisory lock, SHA-256 duplicate fingerprints, a full audit log, an 85% coverage gate over ~430 tests and OIDC deploys.
   `FastAPI · PostgreSQL · SAP HANA (hdbcli) · React + TypeScript · Docker · AWS`
   GitHub `Edgar-Ontiveros/pagos-herinox` (privado) · app web https://pagos.appsherinox.com/
6. **Accounts Receivable Report** — Deployed in December 2026 for Credit & Collections and management: shows what each customer owes by branch and days overdue, read live and read-only from SAP Business One (HANA) every five minutes. Month-end closings are frozen, so later changes in SAP never alter a reported figure, and the system projects how much must be collected to reach the 95% healthy-portfolio goal. Screenshots show sample data. FastAPI + PostgreSQL and React/TypeScript (Mantine) in Docker on AWS; final closings locked by database triggers, PDF and Excel exports, per-branch access, credit files with an audit log, ~540 automated tests and OIDC deploys.
   `FastAPI · PostgreSQL · SAP HANA (hdbcli) · React + TypeScript · Docker · AWS`
   GitHub `Edgar-Ontiveros/Reporte-Credito_y_Cobranza` (privado) · app web https://cartera.appsherinox.com/
7. **Branch Price List Generator** — In production since October 2026: calculates the sale-price lists of 8 branches from SAP Business One master data read live and read-only from HANA, delivers SAP-ready load files, records why every price changed and then verifies that SAP loaded each list. FastAPI + PostgreSQL/Alembic and React in Docker on AWS; fail-closed validation, generation as a background job over a process pool, zero differences against the legacy engine across 45,112 branch–item pairs, 272 tests and OIDC deploys with health-check rollback.
   `FastAPI · PostgreSQL · SAP HANA (hdbcli) · Pandas · React · AWS`
   GitHub `Edgar-Ontiveros/auto-precios` (privado) · app web https://precios.appsherinox.com/
8. **Time & Attendance System** — In production since November 2026 for Human Resources: reads 10 time clocks across the branches every five minutes without ever modifying them, stores each punch exactly as received, calculates attendance with configurable rules and produces the weekly timecard of each employee as a PDF ready to sign. Screenshots show sample data. FastAPI + PostgreSQL and React/TypeScript (Mantine) in Docker on AWS; a read-only clock reader restricted to an allow-list of functions, idempotent loads, mandatory two-factor sign-in, hourly encrypted backups to S3 with tested restores, ~540 automated tests and OIDC deploys.
   `FastAPI · PostgreSQL · React + TypeScript · Docker · AWS · GitHub Actions`
   GitHub `Edgar-Ontiveros/checador-herinox` (privado) · app web https://checador.appsherinox.com/
9. **Herinox Corporate Website** — Public website of a steel distributor with 12 branches in 7 Mexican states, redesigned in November 2026: product catalog with specification sheets, an animated timeline over the branch map, and a quote form that emails each request to the chosen branch. The home page draws steel parts out of thousands of animated points. Laravel 13 (PHP 8.3) with Blade and MySQL; canvas animation computed in a Web Worker, WebP images sized to their layout, reduced-motion support, Cloudflare Turnstile and rate limiting on the form, and a Docker environment that mirrors the shared hosting.
   `Laravel · PHP · MySQL · JavaScript · Docker`
   GitHub `Edgar-Ontiveros/landing-herinox` (privado) · sitio público https://www.herinox.com.mx/
10. **IT Service Desk — GLPI** — IT service management for a three-company group, in production since October 2026: a self-service portal in Spanish, ticket categories with business-hours SLAs, and an inventory of 522 assets and 67 licenses loaded and verified with idempotent scripts over the GLPI REST API. GLPI 11 on AWS (EC2 behind CloudFront, SSM, ECR) with Docker Compose and MariaDB; OIDC-authenticated GitHub Actions deploys, secrets only in SSM Parameter Store and a custom PHP plugin for IT equipment handover forms.
   `GLPI · AWS · Docker · MariaDB · GitHub Actions · Python`
   GitHub `Edgar-Ontiveros/glpi-herinox` (privado) · app web https://soporte.appsherinox.com/

- Capturas: de producción (melanoma, de la demo local con ejemplos de ISIC 2020), 1600×900, saneadas con el desenfoque de `scripts/generate_project_images.py` (cada caja documentada ahí). Pedidos Especiales conserva además las de notificaciones y móvil; Ventas, sus 4 capturas originales. Cartera y Reloj Checador usan capturas con datos inventados (manual de uso y base de demostración) y la landing, las del sitio público: no llevan censura.

## 6 · Education & Certifications — `05`

- **B.Sc. in Physics Engineering** — Autonomous University of Chihuahua (2019–2024). Detalle: Vice President, Student Council.
- **Certifications**: grid de tarjetas compactas sin filas incompletas (desktop: filas de 3 y de 4; tablet: 2 columnas y, si el total es impar, la última a lo ancho) (emisor · nombre · año · link a credencial cuando exista). **Pendiente: lista del PDF de LinkedIn.**

## 7 · Research — `06`

Tres tarjetas horizontales (imagen izquierda, contenido derecha), cada una con evidencia:

1. **Early melanoma detection with AI** — 1st Scientific Research Summer, UACH (2023)
   Led a research project on early melanoma detection using convolutional neural networks — a VGG16 transfer-learning classifier over dermatoscopic images reaching an 88% F1-score. Presented at UACH.
   Imagen: foto presentando (la frontal). `TensorFlow/Keras · VGG16 · Deep learning`
2. **Fresnel coefficients for solar-panel optimization** — LXVII National Physics Congress, SMF (Oct 2024)
   Theoretical-experimental validation of Fresnel coefficients with a He-Ne laser, applied to anti-reflective coating design for solar panels. Presented as first author (poster, Optics session).
   Imagen: foto en el congreso. Botón: **View poster (PDF, Spanish)**. `Optics · Experimental physics`
3. **Raman spectroscopy for liquor quality control** — UACH → **[pendiente: año]**
   Quantified ethanol in six commercial liquors and screened for toxic alcohols (methanol, isopropanol) via Raman spectroscopy — calibration curves by linear regression (R² 0.997) validated label claims.
   Botón: **View poster (PDF, Spanish)**. `Spectroscopy · Data analysis · Regression`

Nota: el CNN vive solo aquí; no se repite en Projects.

## 8 · Contact — `07`

- Copy EN: *"Open to opportunities — if you're building something where machine learning meets production, let's talk."*
- Email grande clicable (`mailto:edgarontiverosfm@gmail.com`) + botones LinkedIn · GitHub · Download CV.
- Sin teléfono visible, sin formulario.

## 9 · Footer

`© 2026 Edgar Ontiveros · Built with React + Vite · Deployed on Cloudflare Pages` + mini-nav de anclas.

---

## Assets (raw-assets/)

Mapeo de insumos → uso en el sitio. Todo lo colocado aquí terminará publicado.

| Archivo | Uso |
|---|---|
| `cv/edgar-ontiveros-cv.pdf` | Botón Download CV (hero y contacto) |
| `photos/cv-photo.jpg` | About |
| `photos/safran-torque.jpg` | Tarjeta Safran (thumbnail + lightbox; crop excluye persona del fondo) |
| `photos/research-melanoma.jpg` | Tarjeta Research 1 |
| `photos/research-congress.jpg` | Tarjeta Research 2 |
| `posters/poster-fresnel.pdf` | Botón View poster (Research 2) |
| `posters/poster-raman.pdf` | Botón View poster (Research 3) |
| `screenshots/cotizaciones.png` · `auto-precios.png` · `generador-codigos.png` · `ordenes-compra.png` | Tarjetas de Projects |
| `certs/` | Certificaciones (cuando estén) |
| `icons/` | SVGs de marcas que falten en simple-icons (p. ej. AWS) |

Pipeline: los originales viven en `raw-assets/`; el build genera versiones optimizadas (WebP, tamaños responsivos) en `public/`.

## Transversal (calidad profesional)

- **i18n**: siempre arranca en EN (sin auto-detección ni persistencia); toggle ES durante la visita; `content/en.ts` + `content/es.ts` con el mismo type — TypeScript obliga a mantener ambos completos.
- **Tema**: solo oscuro (Constelación); sin variante clara ni `prefers-color-scheme`.
- **Accesibilidad WCAG AA**: contraste verificado, foco visible, navegación por teclado, alt text en todas las imágenes, `prefers-reduced-motion` respetado (grafo estático, sin typewriter en loop).
- **SEO / compartibilidad**: `<title>` "Edgar Ontiveros — Machine Learning Engineer / Developer", meta description, Open Graph + Twitter Card con og-image propia (1200×630 con la constelación), favicon monograma, sitemap y robots.
- **Performance**: imágenes en WebP con lazy loading, fuentes self-hosted con subset y `font-display: swap`, canvas pausado fuera del viewport y en pestañas inactivas. Objetivo Lighthouse 90+ móvil.

## Pendientes

| Ítem | Estado |
|---|---|
| PDF de LinkedIn (certificaciones) | Pendiente |
| Foto del CV en resolución original | Pendiente |
| Screenshots de los 10 proyectos | ✔ Saneadas o con datos de ejemplo (2026-12-09) |
| Año del trabajo de Raman | Pendiente |
| Foto torque Safran | ✔ Recibida |
| Fotos presentación melanoma + congreso | ✔ Recibidas |
| Pósters PDF (Fresnel, Raman) | ✔ Recibidos |
