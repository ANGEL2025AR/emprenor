import type { Metadata } from "next"
import { PageHero } from "@/components/public/page-hero"
import ContactoClient from "./contacto-client"
import { buildPageMetadata } from "@/lib/site/page-metadata"

export const metadata: Metadata = buildPageMetadata({
  title: "Contacto",
  description:
    "Pedí un presupuesto. Sede en Campamento Vespucio, Salta. Atención en Salta, Jujuy, Tucumán y Formosa.",
  path: "/contacto",
})

export default async function ContactoPage({
  searchParams,
}: {
  searchParams: Promise<{ servicio?: string }>
}) {
  const { servicio } = await searchParams
  return (
    <main className="flex flex-col">
      <PageHero
        eyebrow="Contacto"
        title="Conversemos sobre tu próxima obra"
        subtitle="Contanos qué necesitás y coordinamos una visita técnica. Te respondemos en horario comercial."
        image="/proyectos/upateco-vespucio-fachada-real.webp"
        imageAlt="Fachada de la obra UPATECO en Vespucio, Salta"
        crumbs={[{ label: "Contacto" }]}
      />
      <ContactoClient initialService={servicio} />
    </main>
  )
}
