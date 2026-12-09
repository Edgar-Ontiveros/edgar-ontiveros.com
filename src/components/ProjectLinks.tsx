import type { Project } from '../content/projects'
import type { SiteContent } from '../content/types'
import { liftClasses } from '../lib/motion'
import { ExternalLinkIcon, GitHubIcon, LockIcon } from './icons'

interface ProjectLinksProps {
  project: Project
  /** Nombre del proyecto, para el nombre accesible de cada enlace. */
  name: string
  texts: SiteContent['projects']
}

const linkClasses = `inline-flex items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm font-medium ${liftClasses}`

/** Enlaces de un proyecto (app web y repositorio), compartidos por la tarjeta
    y la ventana de detalles. */
export function ProjectLinks({ project, name, texts }: ProjectLinksProps) {
  const isPrivate = project.repoVisibility === 'private'
  return (
    <>
      {project.demo && (
        <a
          href={project.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${texts.viewDemo}: ${name}`}
          className={linkClasses}
        >
          <ExternalLinkIcon className="h-4 w-4" />
          {texts.demoLabel}
        </a>
      )}
      {project.repo && (
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            isPrivate
              ? `${texts.viewRepo}: ${name} (${texts.privateRepo})`
              : `${texts.viewRepo}: ${name}`
          }
          className={`group/repo relative ${linkClasses}`}
        >
          <GitHubIcon className="h-5 w-5" />
          {isPrivate && (
            <>
              {/* Candado discreto junto al logo. El tooltip es visual (hover y
                  foco de teclado); el lector de pantalla recibe el dato en el
                  aria-label del enlace. */}
              <LockIcon className="-ml-1 h-3.5 w-3.5 text-muted" />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs whitespace-nowrap text-foreground opacity-0 shadow-lg transition-opacity duration-150 group-hover/repo:opacity-100 group-focus-visible/repo:opacity-100 motion-reduce:transition-none"
              >
                {texts.privateRepo}
              </span>
            </>
          )}
        </a>
      )}
    </>
  )
}
