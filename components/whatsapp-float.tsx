import { MessageCircle } from "lucide-react"
import { EMPRENOR_WHATSAPP_CHAT } from "@/lib/company/constants"

/** Acceso flotante al chat. Solo el icono: el número no se muestra en pantalla. */
export function WhatsAppFloat() {
  const href = `https://wa.me/${EMPRENOR_WHATSAPP_CHAT.number}?text=${encodeURIComponent(EMPRENOR_WHATSAPP_CHAT.message)}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Abrir el chat de WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg ring-1 ring-black/5 transition hover:scale-105 hover:bg-[#20BA5A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#25D366]"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  )
}
