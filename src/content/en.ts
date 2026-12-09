import type { SiteContent } from './types'

export const en: SiteContent = {
  nav: {
    ariaLabel: 'Main navigation',
    labels: {
      about: 'About',
      stack: 'Stack',
      experience: 'Experience',
      projects: 'Projects',
      education: 'Education',
      research: 'Research',
      contact: 'Contact',
    },
  },
  hero: {
    eyebrow: 'PHYSICS ENGINEER · CHIHUAHUA, MX',
    name: 'Edgar Ontiveros',
    taglines: ['Machine Learning Engineer', 'Full Stack Developer', 'Cloud Engineer'],
    valueProp:
      'I take systems from idea to production — the API, the data model, the interface, and the deploy.',
    constellationLabel: 'Technologies in the constellation',
    ctaContact: 'Get in touch',
    ctaDownloadCv: 'Download CV',
    githubLabel: 'Edgar Ontiveros on GitHub',
    linkedinLabel: 'Edgar Ontiveros on LinkedIn',
    whatsappLabel: 'Edgar Ontiveros on WhatsApp',
    emailLabel: 'Email Edgar Ontiveros',
  },
  stack: {
    categories: {
      backend: 'Backend & APIs',
      databases: 'Databases',
      cloud: 'Cloud & DevOps',
      ml: 'Machine Learning & Data',
      frontend: 'Frontend',
      quality: 'Testing & Quality',
      bi: 'BI & ERP',
    },
  },
  about: {
    paragraphs: [
      "I'm a physics engineer who ended up doing what physicists do best: building models that have to survive contact with reality. Today that means production software — I design REST APIs in FastAPI, model data in PostgreSQL, build interfaces in React, and deploy on AWS with Docker and CI/CD.",
      'Machine learning goes in where it solves something real — forecasting, classification, similarity matching — always shipped as an application people use daily, never a notebook that stops at the analysis.',
      "Currently building the internal platform used across Herinox's 11 branches; previously, automation and production data systems in aerospace at Safran.",
    ],
    photoAlt: 'Portrait of Edgar Ontiveros',
    metrics: [
      { value: '2+', label: 'years shipping' },
      { value: '4', label: 'systems in production' },
      { value: '11', label: 'branches served' },
    ],
  },
  experience: {
    companies: [
      {
        id: 'herinox',
        company: 'Herinox',
        period: 'Apr 2026 – Present',
        location: 'Chihuahua, MX',
        roles: [
          {
            id: 'herinox',
            role: 'Machine Learning Engineer & Developer',
            period: 'Aug 2026 – Present',
            intro: "Building the internal software platform used across the company's 11 branches.",
            bullets: [
              'Design and ship full-stack internal tools — FastAPI, PostgreSQL and React + TypeScript — replacing manual Excel workflows for the sales, purchasing and pricing teams.',
              'Operate services on AWS EC2 with Docker, nginx and GitHub Actions; tests, linting and type checks gate every production release.',
              'Apply ML to operations: auto-generating SAP article codes from free-text descriptions (scikit-learn + fuzzy matching) and forecasting sales, demand and inventory across all branches.',
            ],
            technologies: ['FastAPI', 'PostgreSQL', 'React', 'AWS', 'Docker', 'scikit-learn'],
          },
          {
            id: 'herinox-data-scientist',
            role: 'Data Scientist',
            period: 'Apr 2026 – Aug 2026',
            bullets: [
              'Built profitability dashboards and margin-analysis tools for 11 branches, processing 12,000+ monthly sales line items.',
              'Automated pricing workflows and SAP document processing with Python, FastAPI and React.',
            ],
            technologies: ['Python', 'FastAPI', 'React'],
          },
        ],
      },
      {
        id: 'safran',
        company: 'Safran Aerosystems',
        period: 'Dec 2024 – Apr 2026',
        location: 'Chihuahua, MX',
        roles: [
          {
            id: 'safran-manufacturing',
            role: 'Manufacturing Engineer 4.0',
            period: 'Jul 2025 – Apr 2026',
            bullets: [
              'Built Python monitoring for automated production lines, flagging anomalies in live machine data before they reached scrap.',
              'Led an electric-torque automation project that replaced a manual tightening operation — digitized traceability and reduced torque-related defects.',
            ],
            technologies: ['Python', 'Industrial automation', 'Data monitoring'],
            photo: {
              alt: 'Electric-torque station on the production line: automated screwdriver, torque controller and station signage',
              caption: 'Electric-torque automation station — Safran Aerosystems',
              buttonLabel: 'View photo of the electric-torque station',
            },
          },
          {
            id: 'safran-intern',
            role: 'Project Engineer Intern',
            period: 'Dec 2024 – Jun 2025',
            bullets: [
              'Supported the industrial transfer of production lines from Niort, France — standardizing processes and automation for the new site.',
            ],
          },
        ],
      },
    ],
  },
  projects: {
    subtitle: 'Systems currently running in production.',
    internalTag: 'Internal project',
    viewScreenshots: 'View screenshots',
    viewRepo: 'View repository on GitHub',
    privateRepo: 'Private repository',
    demoLabel: 'Web App',
    viewDemo: 'Open web app',
    detailsLabel: 'Details',
    viewDetails: 'View project details',
    closeDetails: 'Close details',
    items: {
      quotes: {
        name: 'Special Orders System',
        summary:
          'Special-order requests, quotes and SLAs for 11 branches, followed through to their purchase orders in SAP.',
        description:
          'In production across 11 branches: sales reps submit special-order requests, buyers answer with up to five quoted options tracked against business-hours SLAs per time zone, and confirmed orders are followed through their SAP Business One purchase orders, read live and read-only from HANA, with credit holds and automatic notifications.',
        detail:
          'FastAPI + PostgreSQL and React/TypeScript in Docker on AWS; schema-level data hiding by role, a row-locking order state machine, scheduled SAP polling, ~1,000 automated tests and OIDC deploys over SSM.',
        screenshots: [
          {
            alt: 'Special orders dashboard for the last three months with request volume, SLA band, median business hours, conversion and SAP order indicators, plus weekly trend and time-per-stage charts',
            caption: 'Management dashboard',
          },
          {
            alt: 'Special order detail with the winning quoted option and its line items, the two SAP purchase orders linked to it with their status and dates, and the change history and comments',
            caption: 'Order with its SAP purchase orders',
          },
          {
            alt: 'Special order request list with folio, client, date, status, SLA band, priority and amount per request',
            caption: 'Request tracking',
          },
          {
            alt: 'Buyer panel with the open notification tray showing assigned requests and a partially received purchase order alert',
            caption: 'Buyer panel and notifications',
          },
          {
            alt: 'Sign-in screen of the system on a mobile phone',
            caption: 'Mobile sign in',
          },
        ],
      },
      'sales-reporting': {
        name: 'Sales Reporting System — SAP B1 HANA',
        summary:
          'Commercial analytics with 53 KPIs, budgets and year-over-year comparison on live SAP HANA data.',
        description:
          'Commercial analytics platform for a 10-branch steel distributor: queries SAP Business One (HANA) in real time and read-only over a site-to-site VPN, manages budgets, portfolios and auditing in PostgreSQL, and delivers 53 KPIs validated with ~300 automated tests, 64 of them against live HANA.',
        detail:
          'FastAPI + React/TypeScript in Docker on AWS; SELECT-only runtime guard, RBAC with a full audit log, business-day-equivalent year-over-year comparison, and OIDC-gated CI/CD with manual approval.',
        screenshots: [
          {
            alt: 'Director dashboard of the sales reporting system with cut-off date and period filters, KPI cards for net sales, gross margin, new clients, invoices and operating profit, and twelve-month trend charts',
            caption: 'Director dashboard',
          },
          {
            alt: 'Budget page with a per-branch budget compliance bar chart against the 100% target, a traffic-light legend and a table of monthly budget, daily budget, estimated and actual sales per branch',
            caption: 'Budget compliance by branch',
          },
          {
            alt: 'Price–volume page comparing sales against the same month of the previous year by equivalent business days, with paired bars per branch and a table of sales, variation, kilograms and price per kilogram',
            caption: 'Year-over-year comparison by business days',
          },
          {
            alt: 'Director dashboard of the sales reporting system on a mobile phone, with the filter summary and stacked KPI cards',
            caption: 'Mobile dashboard',
          },
        ],
      },
      bot: {
        name: 'Bot-Herinox — AI Assistant over SAP',
        summary:
          'Chat assistant that answers executives’ questions with exact, sourced figures from SAP.',
        description:
          'Chat assistant for executives, deployed on AWS and in a pilot phase: Claude answers questions in Spanish through tool calling with exact figures queried live and read-only from SAP Business One (HANA), returned as typed blocks — figures, tables and follow-up actions — with their source.',
        detail:
          'FastAPI + PostgreSQL and a React/TypeScript PWA in Docker on AWS; 22 parameterized SQL queries plus an open-query mode validated on the syntax tree against a table allow-list, a read-only HANA user, rate limits, ~280 tests and CI-gated OIDC deploys.',
        screenshots: [
          {
            alt: 'Bot-Herinox chat answering “Sales of the month by branch” with the period total, subtotal before tax, credit notes and a per-branch table of invoices, total with tax and credit notes',
            caption: 'Answer with live SAP data',
          },
          {
            alt: 'Bot-Herinox chat asking which item to look up and then answering with its available stock in kilograms by warehouse, links to its movements and sales, and the SAP source line',
            caption: 'Item stock by warehouse',
          },
          {
            alt: 'Bot-Herinox home screen with a greeting, suggested questions and the question box',
            caption: 'Home screen',
          },
        ],
      },
      payments: {
        name: 'Payment Reconciliation System',
        summary:
          'Imports statements from six bank accounts and matches about 95% of deposits to SAP automatically.',
        description:
          'In production since October 2026 for Credit & Collections: imports statements from six bank accounts (CSV, TXT and PDF, with the format detected from the content), keeps only customer deposits and reconciles each one against payments in SAP Business One, read-only from HANA — about 95% automatically, with over 99% precision on a held-out period. Teams follow up on each deposit with comments, and deletions leave a permanent record.',
        detail:
          'FastAPI + PostgreSQL and React/TypeScript (Mantine) in Docker on AWS; scheduled re-checks under an advisory lock, SHA-256 duplicate fingerprints, a full audit log, an 85% coverage gate over ~430 tests and OIDC deploys.',
        screenshots: [
          {
            alt: "Payments board grouped by bank account, listing each deposit's date, amount, payer and concept, payment method, branch, days pending and status, with deposits already registered in SAP struck through",
            caption: 'Deposits and reconciliation status',
          },
          {
            alt: "Detail panel of a deposit registered in SAP, showing the SAP payment, client, applied invoice and how it was reconciled, next to the deposit's bank data",
            caption: 'Deposit reconciled against SAP',
          },
          {
            alt: 'Top of the payments board with pending, unidentified, registered-today and returned counters, the SAP connection status and filters by account, status, branch, payment method and period',
            caption: 'Summary and filters',
          },
        ],
      },
      receivables: {
        name: 'Accounts Receivable Report',
        summary:
          'Receivables by branch and age, read from SAP every five minutes, with month-end closings that never change.',
        description:
          'Deployed in December 2026 for Credit & Collections and management: shows what each customer owes by branch and days overdue, read live and read-only from SAP Business One (HANA) every five minutes. Month-end closings are frozen, so later changes in SAP never alter a reported figure, and the system projects how much must be collected to reach the 95% healthy-portfolio goal. Screenshots show sample data.',
        detail:
          'FastAPI + PostgreSQL and React/TypeScript (Mantine) in Docker on AWS; final closings locked by database triggers, PDF and Excel exports, per-branch access, credit files with an audit log, ~540 automated tests and OIDC deploys.',
        screenshots: [
          {
            alt: 'Accounts receivable cover page with invented data: total portfolio, change against the previous closing and the healthy-portfolio percentage against its 95% goal',
            caption: 'Live cover page (sample data)',
          },
          {
            alt: 'Closings page with invented data: form to take a closing at a given date and a table with a preliminary and a final closing, who took each one and its total',
            caption: 'Month-end closings (sample data)',
          },
          {
            alt: 'Customer follow-up on a mobile phone, with the comment form and the comment history',
            caption: 'Customer follow-up on mobile (sample data)',
          },
        ],
      },
      landing: {
        name: 'Herinox Corporate Website',
        summary:
          'Redesign of the public website: product catalog, interactive branch map and quote requests.',
        description:
          'Public website of a steel distributor with 12 branches in 7 Mexican states, redesigned in November 2026: product catalog with specification sheets, an animated timeline over the branch map, and a quote form that emails each request to the chosen branch. The home page draws steel parts out of thousands of animated points.',
        detail:
          'Laravel 13 (PHP 8.3) with Blade and MySQL; canvas animation computed in a Web Worker, WebP images sized to their layout, reduced-motion support, Cloudflare Turnstile and rate limiting on the form, and a Docker environment that mirrors the shared hosting.',
        screenshots: [
          {
            alt: 'Home page of the Herinox website with the headline “Acero inoxidable para cada proyecto” and a pipe elbow drawn with thousands of points over a photo of the machine shop',
            caption: 'Home page with the point animation',
          },
          {
            alt: 'Product section of the Herinox website with photo cards for stainless steel, machinery steel and carbon steel',
            caption: 'Product catalog',
          },
          {
            alt: 'Branch section with a 2001–2026 timeline, a map of Mexico with the branch locations and a list of branches filtered by state',
            caption: 'Timeline and branch map',
          },
          {
            alt: 'Home page of the Herinox website on a mobile phone',
            caption: 'Mobile home page',
          },
        ],
      },
      pricing: {
        name: 'Branch Price List Generator',
        summary:
          'Calculates the sale-price lists of 8 branches, explains every change and verifies the load into SAP.',
        description:
          'In production since October 2026: calculates the sale-price lists of 8 branches from SAP Business One master data read live and read-only from HANA, delivers SAP-ready load files, records why every price changed and then verifies that SAP loaded each list.',
        detail:
          'FastAPI + PostgreSQL/Alembic and React in Docker on AWS; fail-closed validation, generation as a background job over a process pool, zero differences against the legacy engine across 45,112 branch–item pairs, 272 tests and OIDC deploys with health-check rollback.',
        screenshots: [
          {
            alt: 'Price list generator home with the pre-run checks (SAP data, exchange rate, supplier list and carbon steel parameters) and the branches to calculate',
            caption: 'Pre-run checks and branches',
          },
          {
            alt: "Generated run summary with the number of prices going up and down, new items and items losing their price, and the SAP load status of each branch's list",
            caption: 'Branch lists and SAP load status',
          },
          {
            alt: 'Changes report filtered to price increases, listing item, description, branch, previous and new price, percentage change and the reason for each change',
            caption: 'Price changes with their reasons',
          },
        ],
      },
      attendance: {
        name: 'Time & Attendance System',
        summary:
          'Reads the time clocks of the branches every five minutes and turns punches into timecards ready to sign.',
        description:
          'Deployed on AWS since November 2026 and being validated with Human Resources: reads 10 time clocks across the branches every five minutes without ever modifying them, stores each punch exactly as received, calculates attendance with configurable rules and produces the weekly timecard of each employee as a PDF ready to sign. Screenshots show sample data.',
        detail:
          'FastAPI + PostgreSQL and React/TypeScript (Mantine) in Docker on AWS; a read-only clock reader restricted to an allow-list of functions, idempotent loads, mandatory two-factor sign-in, hourly encrypted backups to S3 with tested restores, ~540 automated tests and OIDC deploys.',
        screenshots: [
          {
            alt: 'Weekly attendance view with invented employees: the status of each day, days worked, absences, incomplete days and issues per person',
            caption: 'Weekly view (sample data)',
          },
          {
            alt: 'Timecard of an invented employee with the punches of each day, status, lateness, meal time, hours worked, overtime and attendance summary',
            caption: 'Employee timecard (sample data)',
          },
          {
            alt: 'Issues page with invented employees, grouped by type: unpaired punches, no schedule and no group',
            caption: 'Issues to review (sample data)',
          },
        ],
      },
      glpi: {
        name: 'IT Service Desk — GLPI',
        summary:
          'Self-service support portal, SLAs and an inventory of 522 assets for a three-company group.',
        description:
          'IT service management for a three-company group, in production since October 2026: a self-service portal in Spanish, ticket categories with business-hours SLAs, and an inventory of 522 assets and 67 licenses loaded and verified with idempotent scripts over the GLPI REST API.',
        detail:
          'GLPI 11 on AWS (EC2 behind CloudFront, SSM, ECR) with Docker Compose and MariaDB; OIDC-authenticated GitHub Actions deploys, secrets only in SSM Parameter Store and a custom PHP plugin for IT equipment handover forms.',
        screenshots: [
          {
            alt: "GLPI ticket list with counters for open, new, pending, assigned, planned, solved and closed tickets, and each ticket's status, dates, priority, category and resolution deadline",
            caption: 'Service desk tickets',
          },
          {
            alt: "GLPI computer inventory listing each asset's entity, status, manufacturer, type, model, location and last update",
            caption: 'Asset inventory',
          },
          {
            alt: 'GLPI software license list with each license, its entity and the program it covers',
            caption: 'License management',
          },
        ],
      },
      melanoma: {
        name: 'Assisted Melanoma Detection',
        summary:
          'Thesis project: calibrated melanoma probability and activation map for dermatoscopic images.',
        description:
          'Thesis project, not yet deployed: a triage-support tool — not a diagnostic device — that returns a calibrated melanoma probability and a class-activation map for a dermatoscopic image. Trained on ISIC 2020 with deduplicated, patient-grouped splits and a locked test set.',
        detail:
          'Ensemble of three EfficientNetV2-S networks (PyTorch/timm) exported to ONNX and served by FastAPI + ONNX Runtime with a React UI in a single Docker image; Hydra configs, SHA-256-pinned data and an ONNX–PyTorch parity check.',
        screenshots: [
          {
            alt: 'Home screen of the melanoma detection tool with an upload area for a dermatoscopic image and four example images from the ISIC 2020 dataset (CC BY-NC 4.0)',
            caption: 'Analysis screen',
          },
          {
            alt: 'Analysis result for an ISIC 2020 melanoma example: calibrated probability against the base rate, a refer-to-dermatology recommendation and a class-activation map over the lesion',
            caption: 'Result: referred lesion',
          },
          {
            alt: 'Analysis result for a benign ISIC 2020 example: low calibrated probability below the referral threshold, with its class-activation map',
            caption: 'Result: lesion below the threshold',
          },
        ],
      },
    },
  },
  education: {
    entries: [
      {
        id: 'uach',
        institution: 'Autonomous University of Chihuahua',
        degree: 'B.Sc. in Physics Engineering',
        location: 'Chihuahua, MX',
        period: '2019–2024',
      },
    ],
    certificationsTitle: 'Certifications',
    opensPdf: 'opens PDF in a new tab',
    viewPdf: 'View PDF',
  },
  research: {
    items: {
      melanoma: {
        title: 'Early melanoma detection with AI',
        event: '1st Scientific Research Summer, UACH · 2023',
        description:
          'Led a research project on early melanoma detection using convolutional neural networks — a VGG16 transfer-learning classifier over dermatoscopic images reaching an 88% F1-score. Presented at UACH.',
        tags: ['TensorFlow/Keras', 'VGG16', 'Deep learning'],
        media: [
          {
            label: 'Presentation',
            alt: 'Edgar presenting the melanoma detection project at UACH, next to the projected poster',
            title: 'Presenting the project at UACH',
            subtitle: '1st Scientific Research Summer · 2023',
          },
          {
            label: 'Recognition',
            alt: 'Recognition for the active participation in the 1st Scientific Research Summer, issued by the UACH Faculty of Engineering',
            title: 'Reconocimiento — I Verano de Investigación Científica',
            titleLang: 'es',
            subtitle: 'UACH Faculty of Engineering · 2023',
          },
        ],
      },
      fresnel: {
        title: 'Fresnel coefficients for solar-panel optimization',
        event: 'LXVII National Physics Congress, SMF · Oct 2024',
        description:
          'Theoretical-experimental validation of Fresnel coefficients with a He-Ne laser, applied to anti-reflective coating design for solar panels. Presented as first author (poster, Optics session).',
        tags: ['Optics', 'Experimental physics'],
        media: [
          {
            label: 'At the congress',
            alt: 'Edgar presenting the Fresnel coefficients poster to an attendee at the LXVII National Physics Congress',
            title: 'Poster session at the LXVII National Physics Congress',
            subtitle: 'Sociedad Mexicana de Física · Oct 2024',
          },
          {
            label: 'Poster (Spanish)',
            alt: 'Full poster: theoretical-experimental analysis of Fresnel coefficients and their potential application to solar-panel optimization, in Spanish',
            title:
              'Análisis Teórico-Experimental de los Coeficientes de Fresnel y su Potencial Aplicación en la Optimización de Paneles Solares',
            titleLang: 'es',
            subtitle: 'Poster · LXVII National Physics Congress · Oct 2024',
          },
          {
            label: 'Certificate',
            alt: 'Certificate of participation in the LXVII National Physics Congress, issued by the Mexican Physical Society',
            title: 'Certificado de participación — LXVII Congreso Nacional de Física',
            titleLang: 'es',
            subtitle: 'Sociedad Mexicana de Física · Oct 2024',
          },
          {
            label: 'Poster credential',
            alt: 'Letter from the Mexican Physical Society confirming the poster presentation in the Optics session',
            title: 'Constancia de presentación de póster — sesión de Óptica',
            titleLang: 'es',
            subtitle: 'Sociedad Mexicana de Física · Oct 2024',
          },
        ],
      },
      raman: {
        title: 'Raman spectroscopy for liquor quality control',
        event: 'UACH',
        description:
          'Quantified ethanol in six commercial liquors and screened for toxic alcohols (methanol, isopropanol) via Raman spectroscopy — calibration curves by linear regression (R² 0.997) validated label claims.',
        tags: ['Spectroscopy', 'Data analysis', 'Regression'],
        media: [
          {
            label: 'Poster (Spanish)',
            alt: 'Full poster: ethanol quantification and detection of toxic contaminants in commercial liquors via Raman spectroscopy, in Spanish',
            title:
              'Cuantificación de Etanol y Detección de Contaminantes Tóxicos en Licores Comerciales mediante Espectroscopía Raman',
            titleLang: 'es',
            subtitle: 'Poster · UACH',
          },
        ],
      },
    },
  },
  contact: {
    blurb:
      "Open to opportunities — if you're building something where machine learning meets production, let's talk.",
    github: 'GitHub',
    linkedin: 'LinkedIn',
    whatsapp: 'WhatsApp',
  },
  footer: {
    navAriaLabel: 'Footer navigation',
    tagline: 'Built with React + Vite · Deployed on Cloudflare Pages',
  },
  ui: {
    languageToggle: {
      label: 'Cambiar a español',
      code: 'ES',
    },
    menu: {
      open: 'Open menu',
      close: 'Close menu',
    },
    lightbox: {
      close: 'Close viewer',
      previous: 'Previous',
      next: 'Next',
      of: 'of',
    },
    skipToContent: 'Skip to content',
  },
}
