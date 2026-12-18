import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { EMPRENOR_HOME_STATS, EMPRENOR_LEGAL, EMPRENOR_MARKETING } from "@/lib/company/constants"
import { SERVICES_CATALOG, getServiceHeroImage } from "@/lib/site/services-catalog"
import { contactFormUrl } from "@/lib/site/urls"
import { ArrowRight, CheckCircle, Phone, Clock, Users, Award, Target } from "lucide-react"
import FeaturedProjects from "@/components/home/featured-projects"
import { PublicHeroSection } from "@/components/home/public-hero-section"
import { WorksMapSection } from "@/components/home/works-map-section"
import { SectorsSection } from "@/components/home/sectors-section"
import { WorkProcessSection } from "@/components/home/work-process-section"
import { QualitySection } from "@/components/home/quality-section"
import { CoverageSection } from "@/components/home/coverage-section"

const FEATURED_SLUGS = [
  "construccion",
  "remodelacion",
  "instalaciones-electricas",
  "instalaciones-sanitarias",
  "obras-industriales",
  "viviendas-prefabricadas",
] as const

const featuredServices = FEATURED_SLUGS.map((slug) => SERVICES_CATALOG.find((service) => service.slug === slug)).filter(
  (service): service is (typeof SERVICES_CATALOG)[number] => Boolean(service),
)

const statIcons = { CheckCircle, Clock, Users, Award } as const

const stats = EMPRENOR_HOME_STATS.map((stat) => ({
  ...stat,
  icon: statIcons[stat.icon],
}))

const features = [
  {
    title: "Alcance por escrito",
    description: "Materiales, controles y entregables se definen en el presupuesto y en el contrato de cada obra.",
    icon: Award,
  },
  {
    title: "Un interlocutor",
    description: "Consulta, presupuesto y seguimiento de la obra se coordinan con un mismo equipo comercial y técnico.",
    icon: Users,
  },
  {
    title: "Cumplimiento de Plazos",
    description: "El cronograma se acuerda por escrito y se informa el avance durante la obra.",
    icon: Clock,
  },
  {
    title: "Presupuestos Claros",
    description: "El presupuesto detalla alcance y precio antes de empezar la obra.",
    icon: Target,
  },
]

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <PublicHeroSection slug="home" variant="immersive" />

      <section className="py-10 bg-slate-900">
        <div className="container px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <stat.icon className="w-6 h-6 text-green-500 mx-auto mb-3" />
                <div className="text-3xl font-bold text-white mb-1">{stat.number}</div>
                <div className="text-sm text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-slate-50" id="servicios">
        <div className="container px-4 md:px-6">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-green-600">Servicios</span>
            <h2 className="mt-2 mb-4 text-3xl font-bold text-slate-900 md:text-4xl">Especialidades con un solo equipo</h2>
            <p className="text-lg text-slate-600">
              {SERVICES_CATALOG.length} especialidades de construcción e instalaciones, coordinadas por un mismo interlocutor.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((service) => {
              const image = getServiceHeroImage(service.slug)
              return (
                <Link
                  key={service.slug}
                  href={`/servicios/${service.slug}`}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                    {image && (
                      <Image
                        src={image}
                        alt={`${service.title} — EMPRENOR`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="space-y-2 p-5">
                    <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
                    <p className="line-clamp-2 text-sm leading-relaxed text-slate-600">{service.shortDescription}</p>
                    <span className="inline-flex items-center pt-1 text-sm font-semibold text-green-700">
                      Ver servicio
                      <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
          <div className="mt-10 text-center">
            <Button size="lg" variant="outline" className="border-slate-300" asChild>
              <Link href="/servicios">
                Ver las {SERVICES_CATALOG.length} especialidades
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                ¿Por qué elegir <span className="text-green-600">EMPRENOR</span>?
              </h2>
              <p className="text-lg text-slate-600 mb-8">
                {EMPRENOR_MARKETING.operacionDesdeLabel} acompañamos proyectos en el NOA con planificación, calidad y cumplimiento. Nuestro compromiso es entregar obra clara, segura y dentro del alcance acordado.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {features.map((feature, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">{feature.title}</h3>
                      <p className="text-sm text-slate-600">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl shadow-2xl overflow-hidden aspect-[4/3] relative">
                <Image
                  src={EMPRENOR_MARKETING.homeTrustImage}
                  alt={EMPRENOR_MARKETING.homeTrustImageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center">
                    <Award className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">{EMPRENOR_MARKETING.operacionDesdeLabel}</div>
                    <div className="text-slate-600">en el NOA</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeaturedProjects />
      <WorksMapSection />
      <SectorsSection />
      <WorkProcessSection />
      <QualitySection />
      <CoverageSection />

      <section className="py-16 bg-green-700">
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">¿Listo para comenzar tu proyecto?</h2>
            <p className="text-lg text-green-50 mb-8">
              Pedí una cotización. Coordinamos el relevamiento y el presupuesto según la obra.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-green-600 hover:bg-green-50 h-12 px-7 text-base" asChild>
                <Link href={contactFormUrl()}>
                  Solicitar Cotización
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 h-12 px-7 text-base bg-transparent" asChild>
                <Link href={`tel:${EMPRENOR_LEGAL.telefonoPrincipalHref}`}>
                  <Phone className="mr-2 w-4 h-4" />
                  Llamar Ahora
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
