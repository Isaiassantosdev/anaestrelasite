import { site, whatsappHref } from "@/lib/site";

export function WhatsAppButton() {
  const href = whatsappHref();
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      aria-label={external ? "Falar no WhatsApp" : "Fale conosco"}
      className="fixed bottom-5 right-5 z-30 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_12px_30px_-12px_rgba(18,140,126,0.9)] transition hover:scale-105"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.83c0 1.74.46 3.44 1.34 4.94L2 22l5.39-1.41a10 10 0 0 0 4.65 1.18h.01c5.46 0 9.89-4.4 9.89-9.83C21.94 6.4 17.5 2 12.04 2zm5.76 14.15c-.24.68-1.4 1.25-1.94 1.33-.5.07-1.12.1-1.81-.11-.41-.13-.95-.31-1.64-.61-2.88-1.25-4.76-4.15-4.9-4.34-.14-.19-1.16-1.54-1.16-2.94s.73-2.08 1-2.37c.24-.27.64-.39 1.02-.39h.73c.23 0 .55-.09.86.65.32.77 1.08 2.64 1.18 2.83.1.19.16.42.03.67-.13.26-.2.42-.39.64-.19.23-.4.5-.57.67-.19.19-.39.4-.17.77.23.39 1 1.65 2.15 2.67 1.48 1.32 2.72 1.73 3.1 1.92.39.19.61.16.84-.1.23-.26.97-1.13 1.23-1.52.26-.39.52-.32.86-.19.35.13 2.2 1.04 2.58 1.23.39.19.64.29.73.45.1.16.1.94-.14 1.62z" />
      </svg>
      <span className="sr-only">{site.whatsapp ? "WhatsApp" : "Contato"}</span>
    </a>
  );
}
