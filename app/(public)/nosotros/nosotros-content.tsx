import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, CheckCircle, Clock, Handshake, Lightbulb, MapPin, ShieldCheck, Users } from "lucide-react"
import { PageHero } from "@/components/public/page-hero"
import { contactFormUrl } from "@/lib/site/urls"
import {
  EMPRENOR_BRAND,
  EMPRENOR_LEGAL,
  EMPRENOR_OFICINAS,
  EMPRENOR_PROVINCIAS,
  EMPRENOR_TITULAR,
  EMPRENOR_TIPOS_OBRA,
} from "@/lib/company/constants"

const VALORES = [
  { icon: CheckCircle, title: "Calidad", text: "Materiales y técnicas comprobadas en cada etapa de la obra." },
  { icon: Handshake, title: "Compromiso", text: "Cada proyecto se trata como propio hasta la entrega." },
  { icon: Users, title: "Profesionalismo", text: "Alcance escrito, ética y la documentación que pida el contrato." },
  { icon: Clock, title: "Puntualidad", text: "Plazos acordados y comunicación constante con el cliente." },
  { icon: Lightbulb, title: "Innovación", text: "Métodos constructivos eficientes y sostenibles." },
  { icon: ShieldCheck, title: "Seguridad", text: "Seguridad en obra planificada según la normativa de cada contrato." },
]

const OBRAS = [
  { src: "/proyectos/edificio-municipal-mosconi-fachada.jpg", title: "Municipalidad de Gral. Mosconi", place: "Salta" },
  { src: "/proyectos/upateco-vespucio-fachada.jpg", title: "UPATECO Vespucio", place: "Salta" },
  { src: "/proyectos/edificio-municipal-mosconi-interior.jpg", title: "Interior, Municipalidad de Mosconi", place: "Salta" },
]

export default function NosotrosPage() {
  return (
    <main className="flex flex-col">
      <PageHero
        eyebrow={`Desde ${EMPRENOR_LEGAL.operacionDesde} · NOA`}
        title="Una empresa de obra integral del Norte argentino"
        subtitle="Construcción, remodelación e instalaciones para el sector público, privado, industrial y agropecuario, con planificación y documentación trazable."
        image="/proyectos/edificio-municipal-mosconi-fachada.jpg"
        imageAlt="Fachada del edificio municipal de General Mosconi, obra de EMPRENOR"
        crumbs={[{ label: "Nosotros" }]}
      />

      {/* Historia, misión y visión */}
      <section className="py-14 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-5">
              <span className="text-sm font-semibold uppercase tracking-wider text-green-700">Quiénes somos</span>
              <h2 className="text-3xl font-bold leading-tight text-foreground lg:text-4xl">Nuestra historia</h2>
              <p className="leading-relaxed text-muted-foreground">
                {EMPRENOR_BRAND.nombreExtendido} es la marca comercial de {EMPRENOR_TITULAR.nombreCompleto}. Desde{" "}
                {EMPRENOR_LEGAL.operacionDesde} desarrollamos proyectos de construcción, remodelación e instalaciones en
                el NOA con planificación, calidad y cumplimiento documentado.
              </p>
              <div className="grid gap-6 pt-2 sm:grid-cols-2">
                <div className="border-l-2 border-green-600 pl-4">
                  <h3 className="font-semibold text-foreground">Misión</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    Brindar servicios de construcción y remodelación de alta calidad, dentro de los plazos y presupuestos
                    acordados, con un trabajo profesional y ético.
                  </p>
                </div>
                <div className="border-l-2 border-green-600 pl-4">
                  <h3 className="font-semibold text-foreground">Visión</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                    Ser referente en construcción y servicios en el NOA por la calidad de ejecución y la transparencia
                    comercial.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/proyectos/upateco-vespucio-fachada-real.webp"
                alt="Fachada de UPATECO en Vespucio, obra de EMPRENOR"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="bg-muted/40 py-14 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-green-700">Cómo trabajamos</span>
            <h2 className="mt-2 text-3xl font-bold text-foreground lg:text-4xl">Nuestros valores</h2>
          </div>
          <div className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {VALORES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-green-600/10 text-green-700">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Obras */}
      <section className="py-14 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="text-sm font-semibold uppercase tracking-wider text-green-700">Trayectoria</span>
              <h2 className="mt-2 text-3xl font-bold text-foreground lg:text-4xl">Obras que nos respaldan</h2>
            </div>
            <Button variant="outline" asChild>
              <Link href="/proyectos">
                Ver todos los proyectos <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {OBRAS.map((o) => (
              <Link key={o.src} href="/proyectos" className="group relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src={o.src}
                  alt={o.title}
                  fill
                  sizes="(min-width: 768px) 380px, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <p className="font-semibold leading-snug">{o.title}</p>
                  <p className="text-xs text-slate-300">{o.place}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Cobertura */}
      <section className="bg-muted/40 py-14 md:py-20">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="space-y-4">
              <span className="text-sm font-semibold uppercase tracking-wider text-green-700">Cobertura</span>
              <h2 className="text-3xl font-bold text-foreground lg:text-4xl">Sede en Salta, obras en el NOA</h2>
              <p className="leading-relaxed text-muted-foreground">
                Operamos desde Campamento Vespucio (Salta) y atendemos obras en {EMPRENOR_PROVINCIAS.join(", ")}.
              </p>
              <ul className="flex flex-wrap gap-2 pt-1">
                {EMPRENOR_PROVINCIAS.map((p) => (
                  <li key={p} className="rounded-full border border-green-600/30 bg-green-600/10 px-4 py-1.5 text-sm font-medium text-green-800">
                    {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-5 rounded-2xl border bg-background p-6 shadow-sm">
              {EMPRENOR_OFICINAS.map((o) => (
                <div key={o.nombre} className="flex gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-green-700" />
                  <div>
                    <p className="font-semibold text-foreground">{o.nombre}</p>
                    <p className="text-sm text-muted-foreground">{o.direccion}</p>
                  </div>
                </div>
              ))}
              <div className="border-t pt-4">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Segmentos</p>
                <p className="mt-1 text-sm text-foreground">{EMPRENOR_TIPOS_OBRA.join(" · ")}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-700 py-12 text-white md:py-14">
        <div className="container flex flex-col items-center gap-6 px-4 text-center md:px-6">
          <h2 className="text-2xl font-bold md:text-3xl">¿Listo para trabajar con nosotros?</h2>
          <p className="max-w-xl text-green-50">Contanos tu próxima obra y te respondemos con alcance y presupuesto por escrito.</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="bg-white text-green-800 hover:bg-green-50">
              <Link href={contactFormUrl()}>
                Solicitar cotización <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/50 bg-transparent text-white hover:bg-white/10 hover:text-white">
              <Link href="/proyectos">Ver proyectos</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  )
}
