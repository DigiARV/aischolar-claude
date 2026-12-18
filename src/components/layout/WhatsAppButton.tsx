import { site } from "@content/site";
import { Icon } from "@/components/ui/Icons";

/** wa.me link from `site.whatsapp.chatNumber` (digits only, with country code). Null when not set. */
export const whatsappHref = () => {
  const n = site.whatsapp.chatNumber.replace(/\D/g, "");
  return n.length >= 10 ? `https://wa.me/${n}?text=${encodeURIComponent(site.whatsapp.chatMessage)}` : null;
};

/** Square WhatsApp button used inside the phone CTA bar. */
export function WhatsAppLink({ compact = false }: { compact?: boolean }) {
  const href = whatsappHref();
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label="Ask us a question on WhatsApp" data-track="whatsapp_chat"
      className={`grid shrink-0 place-items-center rounded-[14px] border-2 border-ink bg-mint shadow-brut ${compact ? "size-12" : "size-14"}`}>
      <Icon name="whatsapp" className="size-6" />
    </a>
  );
}

/** Floating "Ask a question" button for tablets and desktops (phones get it inside the CTA bar). */
export function WhatsAppFloat() {
  const href = whatsappHref();
  if (!href) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" data-track="whatsapp_chat"
      className="fixed bottom-6 right-6 z-40 hidden items-center gap-2 rounded-full border-2 border-ink bg-mint px-4 py-3 font-bold shadow-brut transition-transform hover:-translate-y-0.5 sm:inline-flex">
      <Icon name="whatsapp" className="size-6" />Ask a question
    </a>
  );
}
