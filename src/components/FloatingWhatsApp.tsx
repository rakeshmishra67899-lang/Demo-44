import { IconWhatsApp } from "./icons";
import { MSG, waLink } from "../lib/site";

export default function FloatingWhatsApp({ visible }: { visible: boolean }) {
  return (
    <a
      href={waLink(MSG.general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Shukla Honda on WhatsApp"
      className={`group fixed bottom-5 right-5 z-[950] flex items-center gap-3 transition-all duration-700 [transition-timing-function:cubic-bezier(.16,1,.3,1)] md:bottom-7 md:right-7 ${
        visible ? "translate-y-0 scale-100 opacity-100" : "translate-y-10 scale-75 opacity-0"
      }`}
    >
      <span className="pointer-events-none hidden translate-x-3 rounded-full bg-white px-4 py-2 text-sm font-semibold text-black opacity-0 shadow-xl transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 md:block">
        Chat with us
      </span>
      <span className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-[1.9rem] text-white shadow-[0_14px_34px_-6px_rgba(37,211,102,0.7)] transition-transform duration-500 group-hover:scale-110 md:h-16 md:w-16 md:text-[2.1rem]">
        <span className="ping-soft absolute inset-0 rounded-full bg-[#25D366]/60" />
        <IconWhatsApp className="relative" />
      </span>
    </a>
  );
}
