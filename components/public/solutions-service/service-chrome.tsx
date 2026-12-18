import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ChevronRight, MapPin, Phone, CalendarCheck, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { EMPRENOR_BRAND, EMPRENOR_LEGAL, EMPRENOR_PROVINCIAS } from "@/lib/company/constants"
import { SERVICES_CATALOG, getServiceHeroImage } from "@/lib/site/services-catalog"
import { contactFormUrl } from "@/lib/site/urls"

type HeroProps = {
  title: string
  highlight?: string
  subtitle?: string
  image?: string
  imageAlt?: string
  breadcrumbLabel: string
}

/** Encabezado de cada especialidad: foto a ancho completo, migas de pan y llamadas a la acción. */
export function ServicePhotoHero({ title, highlight, subtitle, image, imageAlt, breadcrumbLabel }: HeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-slate-950 text-white">
      {image && (
        <Image
          src={image}
          alt={imageAlt || `${breadcrumbLabel} — ${EMPRENOR_BRAND.siglas}`}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
      )}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/65 to-slate-950/20" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-gradient-to-t from-slate-950/80 to-transparent" />

      <div className="container px-4 pb-28 pt-12 md:px-6 md:pb-32 md:pt-16 lg:min-h-[560px]">
        <nav aria-label="Migas de pan" className="mb-10 flex items-center gap-1.5 text-sm text-slate-300">
          <Link href="/" className="transition-colors hover:text-white">
            Inicio
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          <Link href="/servicios" className="transition-colors hover:text-white">
            Servicios
          </Link>
          <ChevronRight className="h-3.5 w-3.5 opacity-60" />
          <span className="text-white">{breadcrumbLabel}</span>
        </nav>

        <div className="max-w-3xl space-y-6">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest backdrop-blur">
            Especialidad · {EMPRENOR_BRAND.siglas}
          </span>
          <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">
            {title} {highlight && <span className="text-green-400">{highlight}</span>}
          </h1>
          {subtitle && <p className="max-w-2xl text-lg leading-relaxed text-slate-200 text-pretty">{subtitle}</p>}
          <div className="flex flex-col gap-3 pt-2 sm:flex-row">
            <Button size="lg" className="h-12 bg-green-600 px-7 text-white hover:bg-green-700" asChild>
              <Link href={contactFormUrl()}>
                Solicitar cotización
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-white/40 bg-white/5 px-7 text-white backdrop-blur hover:bg-white/15 hover:text-white"
              asChild
            >
              <a href={`tel:${EMPRENOR_LEGAL.telefonoPrincipalHref}`}>
                <Phone className="mr-2 h-4 w-4" />
                {EMPRENOR_LEGAL.telefonoPrincipal}
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 border-t border-white/10 bg-slate-950/60 backdrop-blur-md">
        <ul className="container grid grid-cols-1 gap-x-8 gap-y-2 px-4 py-4 text-sm text-slate-200 sm:grid-cols-3 md:px-6">
          <li className="flex items-center gap-2.5">
            <CalendarCheck className="h-4 w-4 shrink-0 text-green-400" />
            Operación desde {EMPRENOR_LEGAL.operacionDesde}
          </li>
          <li className="flex items-center gap-2.5">
            <MapPin className="h-4 w-4 shrink-0 text-green-400" />
            {EMPRENOR_PROVINCIAS.join(" · ")}
          </li>
          <li className="flex items-center gap-2.5">
            <FileText className="h-4 w-4 shrink-0 text-green-400" />
            Alcance y plazos por escrito
          </li>
        </ul>
      </div>
    </section>
  )
}

/** Tres especialidades más, con foto, para seguir recorriendo el catálogo. */
export function RelatedServices({ currentSlug }: { currentSlug: string }) {
  const index = SERVICES_CATALOG.findIndex((s) => s.slug === currentSlug)
  const others = SERVICES_CATALOG.filter((s) => s.slug !== currentSlug)
  const start = index >= 0 ? index % others.length : 0
  const picks = [0, 1, 2].map((i) => others[(start + i) % others.length])

  return (
    <section className="bg-slate-50 py-16 md:py-20">
      <div className="container px-4 md:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-green-600">Más especialidades</span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900">Un solo equipo para toda la obra</h2>
          </div>
          <Link href="/servicios" className="inline-flex items-center text-sm font-semibold text-green-700 hover:text-green-800">
            Ver las {SERVICES_CATALOG.length} especialidades
            <ArrowRight className="ml-1.5 h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {picks.map((s) => {
            const image = getServiceHeroImage(s.slug)
            return (
              <Link
                key={s.slug}
                href={`/servicios/${s.slug}`}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                  {image && (
                    <Image
                      src={image}
                      alt={`${s.title} — ${EMPRENOR_BRAND.siglas}`}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="space-y-2 p-5">
                  <h3 className="text-lg font-semibold text-slate-900">{s.title}</h3>
                  <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">{s.shortDescription}</p>
                  <span className="inline-flex items-center pt-1 text-sm font-semibold text-green-700">
                    Ver servicio
                    <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
