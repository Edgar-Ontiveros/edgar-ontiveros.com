interface OrgLogoProps {
  /** Logo de la organización; sin él se muestra el monograma. */
  logo?: string
  monogram: string
}

/** Logo de empresa o institución en una caja de tamaño fijo. Los assets llevan
    placa blanca horneada cuando su tinta no sobrevive el tema oscuro. */
export function OrgLogo({ logo, monogram }: OrgLogoProps) {
  return (
    <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-border bg-background">
      {logo ? (
        <img src={logo} alt="" loading="lazy" className="h-full w-full object-contain" />
      ) : (
        <span aria-hidden="true" className="font-mono text-[0.6rem] font-semibold text-accent">
          {monogram}
        </span>
      )}
    </span>
  )
}
