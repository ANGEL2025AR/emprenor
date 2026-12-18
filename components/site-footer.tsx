import Link from "next/link"
import Image from "next/image"
import { LOGO_DARK_BG } from "@/lib/brand/logo"
import {
  EMPRENOR_BRAND,
  EMPRENOR_CONTACTOS,
  EMPRENOR_LEGAL,
  EMPRENOR_PROVINCIAS,
  EMPRENOR_SOCIAL,
  EMPRENOR_SOCIAL_VERIFIED,
  getCopyrightNotice,
} from "@/lib/company/constants"
import { SERVICES_CATALOG } from "@/lib/site/services-catalog"
import { Mail, Phone, MapPin, Clock, Facebook, Instagram, Linkedin } from "lucide-react"

/** Servicios destacados en el footer; el resto se ve en /servicios. */
const FOOTER_FEATURED_SLUGS = [
  "construccion",
  "remodelacion",
  "instalaciones-electricas",
  "instalaciones-sanitarias",
  "obras-industriales",
  "viviendas-prefabricadas",
] as const

const FEATURED_SERVICES = FOOTER_FEATURED_SLUGS.map((slug) => SERVICES_CATALOG.find((s) => s.slug === slug)).filter(
  (s): s is (typeof SERVICES_CATALOG)[number] => Boolean(s),
)

const COMPANY_LINKS = [
  { href: "/nosotros", label: "Nosotros" },
  { href: "/proyectos", label: "Proyectos" },
  { href: "/licitaciones", label: "Licitaciones" },
  { href: "/trabaja-con-nosotros", label: "Trabajá con nosotros" },
  { href: "/preguntas-frecuentes", label: "Preguntas frecuentes" },
  { href: "/contacto", label: "Contacto" },
] as const

/** Solo lo esencial; el resto de políticas se encuentra en el menú Empresa. */
const LEGAL_LINKS = [
  { href: "/aviso-legal", label: "Aviso legal" },
  { href: "/privacidad", label: "Privacidad" },
  { href: "/cookies", label: "Cookies" },
  { href: "/codigo-etica", label: "Código de ética" },
] as const

const SOCIALS = [
  { href: EMPRENOR_SOCIAL.facebook, label: "Facebook", Icon: Facebook },
  { href: EMPRENOR_SOCIAL.instagram, label: "Instagram", Icon: Instagram },
  { href: EMPRENOR_SOCIAL.linkedin, label: "LinkedIn", Icon: Linkedin },
] as const

const linkClass = "text-slate-400 transition-colors hover:text-white"

export function SiteFooter() {
  const phone = EMPRENOR_CONTACTOS[0]
  const address = EMPRENOR_LEGAL.oficinasOperativas[0].direccion.split(",").slice(0, 3).join(",")

  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="container px-4 py-12 md:px-6 lg:py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div className="space-y-4">
            <Link href="/" className="inline-block" aria-label="EMPRENOR - Inicio">
              <Image
                src={LOGO_DARK_BG.src}
                alt="EMPRENOR"
                width={LOGO_DARK_BG.width}
                height={LOGO_DARK_BG.height}
                unoptimized
                className="h-9 w-auto"
              />
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-slate-400">
              {EMPRENOR_BRAND.descripcion}. Cobertura en {EMPRENOR_PROVINCIAS.join(", ")}.
            </p>
            {EMPRENOR_SOCIAL_VERIFIED && (
              <div className="flex gap-2">
                {SOCIALS.map(({ href, label, Icon }) => (
                  <Link
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-9 w-9 items-center justify-center rounded-md border border-slate-800 text-slate-400 transition-colors hover:border-slate-600 hover:text-white"
                  >
                    <Icon className="h-4 w-4" />
                  </Link>
                ))}
              </div>
            )}
          </div>

          <nav aria-label="Servicios" className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Servicios</h3>
            <ul className="space-y-2.5 text-sm">
              {FEATURED_SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link href={`/servicios/${s.slug}`} className={linkClass}>
                    {s.footerName}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/servicios" className="font-medium text-green-400 transition-colors hover:text-green-300">
                  Ver las {SERVICES_CATALOG.length} especialidades →
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Empresa" className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Empresa</h3>
            <ul className="space-y-2.5 text-sm">
              {COMPANY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">Contacto</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                <a href={`tel:${phone.telHref}`} className={linkClass}>
                  {phone.telefono}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                <a href={`mailto:${EMPRENOR_LEGAL.emailGeneral}`} className={linkClass}>
                  {EMPRENOR_LEGAL.emailGeneral}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                <span className="text-slate-400">{address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-green-400" />
                <span className="text-slate-400">
                  Lun a vie {EMPRENOR_LEGAL.horarioSemana} · Sáb {EMPRENOR_LEGAL.horarioSabado}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-800">
        <div className="container flex flex-col gap-3 px-4 py-5 text-xs text-slate-500 md:flex-row md:items-center md:justify-between md:px-6">
          <p>{getCopyrightNotice()}</p>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {LEGAL_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
