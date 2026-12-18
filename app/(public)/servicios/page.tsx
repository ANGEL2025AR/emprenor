import type { Metadata } from "next"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, CalendarCheck, ChevronRight, FileText, MapPin, Phone } from "lucide-react"
import { getPublishedServices } from "@/lib/site/get-services"
import { SERVICES_CATALOG, getServiceHeroImage } from "@/lib/site/services-catalog"
import { buildPageMetadata } from "@/lib/site/page-metadata"
import { contactFormUrl } from "@/lib/site/urls"
import { shouldUnoptimizeImage } from "@/lib/site/image-utils"
import { EMPRENOR_LEGAL, EMPRENOR_PROVINCIAS } from "@/lib/company/constants"

export const metadata: Metadata = buildPageMetadata({
  title: "Servicios",
  description:
    "Especialidades integradas en el NOA: construcción, remodelación, terminaciones en seco, herrería, instalaciones, obra vial y urbana, obras institucionales, industria, agro, climatización, mantenimiento y viviendas.",
  path: "/servicios",
})

export default async function ServiciosPage() {
  const services = await getPublishedServices()
  const heroImage = getServiceHeroImage("construccion")

  return (
    <main className="flex flex-col">
      <section className="relative isolate overflow-hidden bg-slate-950 text-white">
        {heroImage && (
          <Image src={heroImage} alt="Obra en ejecución — EMPRENOR" fill priority sizes="100vw" className="-z-20 object-cover" />
        )}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/30" />
        <div className="container px-4 pb-28 pt-12 md:px-6 md:pb-32 md:pt-16 lg:min-h-[520px]">
          <nav aria-label="Migas de pan" className="mb-10 flex items-center gap-1.5 text-sm text-slate-300">
            <Link href="/" className="transition-colors hover:text-white">
              Inicio
            </Link>
            <ChevronRight className="h-3.5 w-3.5 opacity-60" />
            <span className="text-white">Servicios</span>
          </nav>
          <div className="max-w-3xl space-y-6">
            <h1 className="text-4xl font-bold leading-[1.1] tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Servicios integrales de <span className="text-green-400">construcción</span>
            </h1>
            <p className="max-w-2xl text-lg leading-relaxed text-slate-200 text-pretty">
              {SERVICES_CATALOG.length} especialidades coordinadas por un solo equipo, con presupuesto y alcance por
              escrito, en {EMPRENOR_PROVINCIAS.join(", ")}.
            </p>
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
                <Link href="/proyectos">Ver proyectos</Link>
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

      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container px-4 md:px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-green-600">Especialidades</span>
            <h2 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">Todo lo que tu obra necesita</h2>
            <p className="mt-4 text-lg text-slate-600">
              Elegí una especialidad para ver el alcance, el proceso de trabajo y lo que se define en cada propuesta.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => {
              const image = service.heroImage || service.gallery[0] || getServiceHeroImage(service.slug)
              return (
                <Link
                  key={service.slug}
                  href={`/servicios/${service.slug}`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                    {image && (
                      <Image
                        src={image}
                        alt={service.heroImageAlt || `${service.title} — EMPRENOR`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        unoptimized={shouldUnoptimizeImage(image)}
                      />
                    )}
                    <span className="absolute left-4 top-4 rounded-full bg-slate-950/70 px-2.5 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col gap-2 p-6">
                    <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
                    <p className="line-clamp-3 flex-1 text-sm leading-relaxed text-slate-600">
                      {service.shortDescription}
                    </p>
                    <span className="inline-flex items-center pt-2 text-sm font-semibold text-green-700">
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

      <section className="bg-green-700 py-16 text-white">
        <div className="container flex flex-col items-center gap-6 px-4 text-center md:px-6">
          <h2 className="max-w-2xl text-3xl font-bold text-balance">¿Tenés una obra en mente?</h2>
          <p className="max-w-xl text-green-50">
            Contanos qué necesitás y te respondemos con una propuesta de alcance y plazos por escrito.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" className="h-12 bg-white px-7 text-green-800 hover:bg-green-50" asChild>
              <Link href={contactFormUrl()}>
                Solicitar cotización
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="h-12 border-white/50 bg-transparent px-7 text-white hover:bg-white/10 hover:text-white"
              asChild
            >
              <a href={`tel:${EMPRENOR_LEGAL.telefonoPrincipalHref}`}>
                <Phone className="mr-2 h-4 w-4" />
                {EMPRENOR_LEGAL.telefonoPrincipal}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
