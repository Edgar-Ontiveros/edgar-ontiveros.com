import type { ReactNode } from 'react'
import { OrgLogo } from './OrgLogo'
import { revealStaggerClasses } from './Section'

/** Línea de tiempo vertical (Educación). */
export function Timeline({ children }: { children: ReactNode }) {
  return (
    <ol role="list" className="relative ml-1 border-l border-border">
      {children}
    </ol>
  )
}

interface TimelineItemProps {
  /** Índice para el stagger de entrada. */
  index: number
  /** Logo de la organización; sin él se muestra el monograma. */
  logo?: string
  monogram: string
  /** Institución (línea en --accent). */
  subtitle: string
  /** Grado, destacado en Space Grotesk. */
  title: string
  location: string
  period: string
}

export function TimelineItem({
  index,
  logo,
  monogram,
  subtitle,
  title,
  location,
  period,
}: TimelineItemProps) {
  return (
    <li className="relative pb-8 pl-5 last:pb-2 sm:pl-8">
      <span
        aria-hidden="true"
        className="absolute top-8 -left-[5px] h-2.5 w-2.5 rounded-full bg-accent"
      />
      <div
        style={{ transitionDelay: `${index * 80}ms` }}
        className={`rounded-lg border border-border bg-surface p-5 sm:p-6 ${revealStaggerClasses}`}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-4">
            <OrgLogo logo={logo} monogram={monogram} />
            <div>
              <p className="font-mono text-sm text-accent">{subtitle}</p>
              <h3 className="mt-1 font-display text-lg font-semibold sm:text-xl">{title}</h3>
              <p className="mt-1 text-sm text-muted">{location}</p>
            </div>
          </div>
          <span className="self-start rounded-full border border-border bg-background px-3 py-1 font-mono text-xs whitespace-nowrap text-muted">
            {period}
          </span>
        </div>
      </div>
    </li>
  )
}
