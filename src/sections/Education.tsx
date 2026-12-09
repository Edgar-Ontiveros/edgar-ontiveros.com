import { useEffect, useRef, useState } from 'react'
import { Lightbox } from '../components/Lightbox'
import type { LightboxItem } from '../components/Lightbox'
import { Section, revealStaggerClasses } from '../components/Section'
import { Timeline, TimelineItem } from '../components/Timeline'
import { CERTIFICATIONS } from '../content/certifications'
import { site } from '../content/site'
import type { SiteContent } from '../content/types'
import { useSpotlight } from '../hooks/useSpotlight'
import { liftClasses } from '../lib/motion'

/**
 * Filas de 4 necesarias para que, en escritorio, la retícula de certificados
 * cierre completa combinando filas de 3 y de 4 (las de 3 van primero, con los
 * más recientes). Existe combinación para cualquier total desde 6.
 */
function rowsOfFour(total: number): number {
  for (let rows = 0; rows * 4 <= total; rows++) {
    if ((total - rows * 4) % 3 === 0) {
      return rows
    }
  }
  return 0
}

/** Certificados que van en filas de 3; los demás, en filas de 4. */
const IN_ROWS_OF_THREE = CERTIFICATIONS.length - rowsOfFour(CERTIFICATIONS.length) * 4

interface EducationProps {
  content: SiteContent
}

export function Education({ content }: EducationProps) {
  const { education } = content
  const [viewerIndex, setViewerIndex] = useState<number | null>(null)
  /** Tarjeta que abrió el visor: el foco regresa ahí al cerrar. */
  const openedFrom = useRef<number | null>(null)
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([])
  const onSpotlightMove = useSpotlight()

  const openViewer = (index: number) => {
    openedFrom.current = index
    setViewerIndex(index)
  }
  const closeViewer = () => setViewerIndex(null)

  // La restauración de foco debe correr DESPUÉS del cleanup del visor (que
  // quita inert de #root): un focus() síncrono en el handler sería un no-op
  // porque la tarjeta aún está dentro del subárbol inert. Los cleanups del
  // hijo desmontado corren antes que este efecto en el mismo commit.
  useEffect(() => {
    if (viewerIndex === null && openedFrom.current !== null) {
      cardRefs.current[openedFrom.current]?.focus()
      openedFrom.current = null
    }
  }, [viewerIndex])

  return (
    <Section id="education" number="05" title={content.nav.labels.education}>
      <Timeline>
        {education.entries.map((entry, index) => (
          <TimelineItem
            key={entry.id}
            index={index}
            logo={site.orgLogos[entry.id]}
            monogram={entry.id.toUpperCase()}
            subtitle={entry.institution}
            title={entry.degree}
            location={entry.location}
            period={entry.period}
          />
        ))}
      </Timeline>

      <h3
        style={{ transitionDelay: '80ms' }}
        className={`mt-12 mb-5 font-display text-lg font-semibold ${revealStaggerClasses}`}
      >
        {education.certificationsTitle}
      </h3>
      {/* Ninguna fila queda con un certificado suelto: en escritorio se combinan
          filas de 3 y de 4; en tablet (2 columnas), si el total es impar, el
          último ocupa la fila completa en horizontal. */}
      <ul role="list" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {CERTIFICATIONS.map((cert, index) => {
          const wideOnTablet =
            CERTIFICATIONS.length % 2 === 1 && index === CERTIFICATIONS.length - 1
          return (
            <li
              key={cert.file}
              className={`h-full ${index < IN_ROWS_OF_THREE ? 'lg:col-span-4' : 'lg:col-span-3'} ${
                wideOnTablet ? 'sm:max-lg:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                ref={(el) => {
                  cardRefs.current[index] = el
                }}
                onClick={() => openViewer(index)}
                onMouseMove={onSpotlightMove}
                aria-haspopup="dialog"
                className={`group spotlight-host relative flex h-full w-full flex-col overflow-hidden rounded-lg border border-border bg-surface p-3 text-left ${liftClasses}`}
              >
                <span
                  style={{ transitionDelay: `${140 + index * 35}ms` }}
                  className={`flex h-full w-full flex-col ${
                    wideOnTablet ? 'sm:max-lg:flex-row sm:max-lg:items-center sm:max-lg:gap-4' : ''
                  } ${revealStaggerClasses}`}
                >
                  {/* Proporción fija + object-contain: Platzi y Udemy no comparten
                    proporción y ninguno debe recortarse. */}
                  <span
                    className={`relative block aspect-4/3 w-full overflow-hidden rounded-md bg-background ${
                      wideOnTablet ? 'sm:max-lg:w-1/2 sm:max-lg:shrink-0' : ''
                    }`}
                  >
                    {/* alt vacío: dentro del botón el título y emisor ya son texto
                      visible (el alt descriptivo vive en la imagen del visor,
                      donde la imagen ES el contenido). */}
                    <img
                      src={cert.preview.thumb}
                      alt=""
                      width={cert.preview.thumbWidth}
                      height={cert.preview.thumbHeight}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-contain"
                    />
                  </span>
                  <span className="mt-3 block px-1 pb-1">
                    {/* lang: los títulos van en el idioma del certificado (español). */}
                    <span lang="es" className="block leading-snug font-medium">
                      {cert.title}
                    </span>
                    <span className="mt-1 block font-mono text-xs text-muted">
                      {cert.issuer} · {cert.year}
                    </span>
                  </span>
                </span>
                <span aria-hidden="true" className="spotlight" />
              </button>
            </li>
          )
        })}
      </ul>

      {viewerIndex !== null && (
        <Lightbox
          items={CERTIFICATIONS.map((cert): LightboxItem => ({
            src: cert.preview.large,
            width: cert.preview.largeWidth,
            height: cert.preview.largeHeight,
            alt: `${cert.title} — ${cert.issuer}`,
            title: cert.title,
            titleLang: 'es',
            subtitle: `${cert.issuer} · ${cert.year}`,
            link: {
              href: `/certificaciones/${cert.file}`,
              label: education.viewPdf,
              srHint: education.opensPdf,
            },
          }))}
          index={viewerIndex}
          labels={content.ui.lightbox}
          onNavigate={setViewerIndex}
          onClose={closeViewer}
        />
      )}
    </Section>
  )
}
