import { WHATSAPP_URL } from "@/lib/constants";
import WhatsAppIcon from "./WhatsAppIcon";

/**
 * Bouton WhatsApp flottant, fixé en bas à droite.
 * Visible sur mobile (sur desktop, le bouton de la navbar suffit).
 * Respecte la "safe area" des iPhone (encoche / barre gestuelle).
 */
export default function WhatsAppFloat() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Réserver une table sur WhatsApp"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#13804A] text-white shadow-lift ring-4 ring-white/70 transition hover:scale-105 hover:bg-[#0F6B3D] active:scale-95 md:hidden"
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
