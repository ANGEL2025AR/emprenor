import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"
import type { ReactNode } from "react"

type PageHeroProps = {
  title: string
  subtitle?: string
  /** Ruta de la foto de fondo (public/ o URL remota ya permitida por next.config). */
  image: string
  imageAlt?: string
  eyebrow?: string
  /** Migas de pan intermedias; la última es la página actual. */
  crumbs?: { label: string; href?: string }[]
  children?: ReactNode
}

/** Encabezado común de las páginas internas: foto a ancho completo, migas de pan, título y bajada. */
export function PageHero({ title, subtitle, image, imageAlt = "", eyebrow, crumbs = [], children }: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      <Image src={image} alt={imageAlt} fill priority unoptimized={image.startsWith("http")} sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/92 via-slate-950/70 to-slate-950/35" />

      <div className="container px-4 py-12 md:px-6 md:py-16">
        {crumbs.length > 0 && (
          <nav aria-label="Migas de pan" className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-slate-300">
            <Link href="/" className="transition-colors hover:text-white">
              Inicio
            </Link>
            {crumbs.map((c, i) => (
              <span key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5 opacity-60" />
                {c.href && i < crumbs.length - 1 ? (
                  <Link href={c.href} className="transition-colors hover:text-white">
                    {c.label}
                  </Link>
                ) : (
                  <span className="text-white">{c.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}
        <div className="max-w-2xl space-y-4">
          {eyebrow && (
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest backdrop-blur">
              {eyebrow}
            </span>
          )}
          <h1 className="text-3xl font-bold leading-tight tracking-tight text-balance md:text-4xl lg:text-[2.75rem]">
            {title}
          </h1>
          {subtitle && <p className="text-base leading-relaxed text-slate-200 text-pretty md:text-lg">{subtitle}</p>}
          {children}
        </div>
      </div>
    </section>
  )
}
