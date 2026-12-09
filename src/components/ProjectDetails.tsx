import { useEffect, useRef } from 'react'
import type { Project } from '../content/projects'
import type { SiteContent } from '../content/types'
import { CloseIcon } from './icons'
import { ProjectLinks } from './ProjectLinks'
import { TechChips } from './TechChips'

interface ProjectDetailsProps {
  project: Project
  texts: SiteContent['projects']
  onClose: () => void
}

/**
 * Ventana con la descripción completa de un proyecto. Usa <dialog> nativo con
 * showModal(): el navegador deja inerte el fondo, cierra con Esc y devuelve el
 * foco al botón que la abrió. Todo cierre pasa por dialog.close(), y el evento
 * `close` avisa al padre para desmontarla. Sin transiciones (cumple
 * prefers-reduced-motion por diseño).
 */
export function ProjectDetails({ project, texts, onClose }: ProjectDetailsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const item = texts.items[project.id]

  useEffect(() => {
    const dialog = dialogRef.current
    if (dialog && !dialog.open) {
      dialog.showModal()
    }
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  const close = () => dialogRef.current?.close()

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="project-details-title"
      onClose={onClose}
      // El contenido cubre todo el dialog: un clic cuyo target es el propio
      // dialog cayó en el fondo.
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          close()
        }
      }}
      className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-lg border border-border bg-surface text-foreground backdrop:bg-background/85 backdrop:backdrop-blur-sm"
    >
      <div className="p-5 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <h3 id="project-details-title" className="font-display text-xl font-semibold sm:text-2xl">
            {item.name}
          </h3>
          <button
            type="button"
            onClick={close}
            aria-label={texts.closeDetails}
            className="rounded-md border border-border bg-background p-2 text-muted transition-colors hover:border-accent hover:text-foreground"
          >
            <CloseIcon />
          </button>
        </div>
        <p className="mt-5 leading-relaxed text-muted">{item.description}</p>
        <p className="mt-5 border-l-2 border-accent pl-4 font-mono text-xs leading-relaxed text-muted">
          {item.detail}
        </p>
        <TechChips technologies={project.technologies} className="mt-6" />
        <div className="mt-6 flex flex-wrap gap-2">
          <ProjectLinks project={project} name={item.name} texts={texts} />
        </div>
      </div>
    </dialog>
  )
}
