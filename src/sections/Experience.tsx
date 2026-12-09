import { useEffect, useRef, useState } from 'react'
import { Lightbox } from '../components/Lightbox'
import { OrgLogo } from '../components/OrgLogo'
import { Section, revealStaggerClasses } from '../components/Section'
import { TechChips } from '../components/TechChips'
import { site } from '../content/site'
import type { SiteContent } from '../content/types'

interface ExperienceProps {
  content: SiteContent
}

/** Monograma de fallback cuando no hay logo de la empresa: iniciales. */
function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((word) => word[0])
    .join('')
    .slice(0, 3)
    .toUpperCase()
}

export function Experience({ content }: ExperienceProps) {
  const { experience } = content
  const [photoOpen, setPhotoOpen] = useState(false)
  const photoButtonRef = useRef<HTMLButtonElement | null>(null)
  const photoWasOpen = useRef(false)

  // Restauración de foco tras el cleanup del visor (que quita inert de #root):
  // mismo patrón que la galería de certificados.
  useEffect(() => {
    if (photoOpen) {
      photoWasOpen.current = true
      return
    }
    if (photoWasOpen.current) {
      photoWasOpen.current = false
      photoButtonRef.current?.focus()
    }
  }, [photoOpen])

  const photoRole = experience.companies
    .flatMap((company) => company.roles)
    .find((role) => role.photo && site.rolePhotos[role.id])
  const photoAsset = photoRole ? site.rolePhotos[photoRole.id] : undefined

  return (
    <Section id="experience" number="03" title={content.nav.labels.experience}>
      {/* Una tarjeta por empresa: el logo y los datos comunes van una sola vez
          y los puestos se encadenan debajo con un riel alineado al centro del
          logo (28 px = la mitad de su caja). */}
      <ol role="list" className="flex flex-col gap-6">
        {experience.companies.map((company, companyIndex) => (
          <li key={company.id}>
            <article
              style={{ transitionDelay: `${companyIndex * 80}ms` }}
              className={`rounded-lg border border-border bg-surface p-5 sm:p-8 ${revealStaggerClasses}`}
            >
              <header className="flex items-center gap-4 border-b border-border pb-5 sm:pb-6">
                <OrgLogo logo={site.orgLogos[company.id]} monogram={initials(company.company)} />
                <div>
                  <h3 className="font-display text-xl font-semibold sm:text-2xl">
                    {company.company}
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {company.period} · {company.location}
                  </p>
                </div>
              </header>

              <ol role="list" className="pt-6">
                {company.roles.map((role) => {
                  const photo = role.photo && site.rolePhotos[role.id]
                  return (
                    <li
                      key={role.id}
                      className="group/role relative pb-10 pl-7 last:pb-0 sm:pl-[4.5rem]"
                    >
                      {/* Tramo del riel hasta el siguiente puesto. */}
                      <span
                        aria-hidden="true"
                        className="absolute top-5 -bottom-1 left-1 w-px bg-border group-last/role:hidden sm:left-7"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-2 left-1 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-accent sm:left-7"
                      />
                      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                        <h4 className="font-display text-lg font-semibold">{role.role}</h4>
                        <p className="font-mono text-xs whitespace-nowrap text-accent">
                          {role.period}
                        </p>
                      </div>
                      {role.intro && (
                        <p className="mt-2 text-sm text-muted italic sm:text-base">{role.intro}</p>
                      )}
                      <div className="mt-3 flex flex-col gap-5 lg:flex-row lg:gap-8">
                        <div className="flex-1">
                          <ul role="list" className="flex flex-col gap-2.5">
                            {role.bullets.map((bullet) => (
                              <li
                                key={bullet}
                                className="flex gap-3 text-sm leading-relaxed text-muted sm:text-base"
                              >
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60"
                                />
                                <span>{bullet}</span>
                              </li>
                            ))}
                          </ul>
                          {role.technologies && (
                            <TechChips technologies={role.technologies} className="mt-4" />
                          )}
                        </div>
                        {role.photo && photo && (
                          <figure className="w-48 shrink-0">
                            <button
                              type="button"
                              ref={photoButtonRef}
                              onClick={() => setPhotoOpen(true)}
                              aria-label={role.photo.buttonLabel}
                              aria-haspopup="dialog"
                              className="block w-full overflow-hidden rounded-md border border-border transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-accent motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                            >
                              {/* alt vacío: el aria-label del botón ya nombra la
                                  acción y el alt descriptivo vive en la imagen
                                  del visor. */}
                              <img
                                src={photo.thumb}
                                alt=""
                                width={photo.thumbWidth}
                                height={photo.thumbHeight}
                                loading="lazy"
                                className="aspect-3/2 w-full object-cover"
                              />
                            </button>
                            <figcaption className="mt-2 font-mono text-xs text-muted">
                              {role.photo.caption}
                            </figcaption>
                          </figure>
                        )}
                      </div>
                    </li>
                  )
                })}
              </ol>
            </article>
          </li>
        ))}
      </ol>

      {photoOpen && photoRole?.photo && photoAsset && (
        <Lightbox
          items={[
            {
              src: photoAsset.large,
              width: photoAsset.largeWidth,
              height: photoAsset.largeHeight,
              alt: photoRole.photo.alt,
              title: photoRole.photo.caption,
            },
          ]}
          index={0}
          labels={content.ui.lightbox}
          onNavigate={() => {}}
          onClose={() => setPhotoOpen(false)}
        />
      )}
    </Section>
  )
}
