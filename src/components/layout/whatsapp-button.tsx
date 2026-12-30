import { FaWhatsapp } from "react-icons/fa";
import { whatsappUrl } from "@/lib/site";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Send an enquiry on WhatsApp"
      className="fixed right-4 bottom-4 z-40 grid size-14 place-items-center rounded-full border border-white/45 bg-ink text-white transition-colors duration-300 hover:bg-white hover:text-ink sm:right-6 sm:bottom-6"
    >
      <FaWhatsapp aria-hidden className="size-7" />
    </a>
  );
}
