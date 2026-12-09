import { showsChipIcon } from '../lib/chipIcon'
import { TechIcon } from './TechIcon'

interface TechChipsProps {
  technologies: string[]
  /** Máximo de chips visibles; el resto se resume en un "+N". */
  limit?: number
  className?: string
}

/** "PostgreSQL 17" → "PostgreSQL": el chip muestra la versión del doc, pero
    el icono se resuelve por el nombre base de la marca. */
const iconName = (tech: string) => tech.replace(/\s+\d+$/, '')

const chipClasses =
  'flex items-center gap-1.5 rounded-md border border-border bg-background px-2 py-1 font-mono text-xs text-muted'

/** Chips de tecnología de un proyecto. */
export function TechChips({ technologies, limit, className }: TechChipsProps) {
  const visible = technologies.slice(0, limit)
  const hidden = technologies.length - visible.length
  return (
    <ul role="list" className={`flex flex-wrap gap-1.5 ${className ?? ''}`}>
      {visible.map((tech) => (
        <li key={tech} className={chipClasses}>
          {showsChipIcon(iconName(tech)) && (
            <TechIcon name={iconName(tech)} className="h-3.5 w-3.5" />
          )}
          {tech}
        </li>
      ))}
      {hidden > 0 && <li className={chipClasses}>+{hidden}</li>}
    </ul>
  )
}
