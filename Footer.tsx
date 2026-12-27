import { ADDRESS_FULL, EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, PHONE_DISPLAY, PHONE_TEL, WA_DISPLAY, waLink, MSG } from "../lib/site";
import { MARK_SRC } from "./Logo";

interface FooterProps {
  onNavigate: (id: string) => void;
}

const LINKS = [
  { label: "Home", id: "home" },
  { label: "Popular Models", id: "bikes" },
  { label: "Why Shukla Honda", id: "service" },
  { label: "Test Ride", id: "test-ride" },
  { label: "Contact", id: "contact" },
];

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#050505] px-5 pb-24 pt-20 md:px-10 md:pb-10">
      <div
        className="pointer-events-none absolute inset-x-0 -bottom-6 select-none text-center font-display text-[24vw] font-extrabold uppercase leading-none text-outline opacity-60"
        aria-hidden
      >
        Shukla
      </div>
      <div className="relative mx-auto max-w-[1400px]">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1.3fr]">
          <div>
            <div className="flex items-center gap-4">
              <img
                src={MARK_SRC}
                width={200}
                height={200}
                alt="Shukla Honda Prayagraj emblem"
                loading="lazy"
                decoding="async"
                draggable={false}
                className="block h-14 w-14 shrink-0 object-contain"
              />
              <span className="min-w-0">
                <span className="block font-display text-4xl font-bold uppercase leading-none">
                  Shukla <span className="text-honda">Honda</span>
                </span>
                <span className="mt-1 block font-display text-lg font-semibold uppercase tracking-[0.5em] text-white/60">
                  Prayagraj
                </span>
              </span>
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/50">
              Honda scooters and motorcycles, sales, service and genuine parts at Stanley Road, Prayagraj.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/40">Quick Links</p>
            <ul className="mt-5 space-y-3">
              {LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={`#${l.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(l.id);
                    }}
                    className="text-sm text-white/75 transition-colors hover:text-honda"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-white/40">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-white/75">
              <li className="max-w-xs leading-relaxed">{ADDRESS_FULL}</li>
              <li>
                Call: <a href={`tel:${PHONE_TEL}`} className="transition-colors hover:text-honda">{PHONE_DISPLAY}</a>
              </li>
              <li>
                WhatsApp: <a href={waLink(MSG.general)} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-honda">{WA_DISPLAY}</a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="oneline text-[0.8rem] transition-colors hover:text-honda sm:text-sm">{EMAIL}</a>
              </li>
              <li>
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="oneline transition-colors hover:text-honda">{INSTAGRAM_HANDLE}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row md:pr-24">
          <p>© 2026 Shukla Honda Prayagraj. All rights reserved.</p>
          <p>
            Demo website by <span className="font-semibold text-white/70">Nexvora</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
