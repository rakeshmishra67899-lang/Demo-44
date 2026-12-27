import Reveal, { MaskText } from "./Reveal";
import { IconArrowUpRight, IconInstagram, IconMail, IconPhone, IconPin, IconWhatsApp } from "./icons";
import { ADDRESS_LINES, DIRECTIONS_URL, EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL, MSG, PHONE_DISPLAY, PHONE_TEL, WA_DISPLAY, waLink } from "../lib/site";

const ROWS = [
  { icon: IconPin, label: "Visit us", value: ADDRESS_LINES.join(", "), href: DIRECTIONS_URL, ext: true },
  { icon: IconPhone, label: "Call", value: PHONE_DISPLAY, href: `tel:${PHONE_TEL}` },
  { icon: IconWhatsApp, label: "WhatsApp", value: WA_DISPLAY, href: waLink(MSG.general), ext: true },
  { icon: IconMail, label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, nowrap: true },
  { icon: IconInstagram, label: "Instagram", value: INSTAGRAM_HANDLE, href: INSTAGRAM_URL, ext: true, nowrap: true },
];

function MapCard() {
  return (
    <div className="relative h-full min-h-[24rem] overflow-hidden rounded-[30px] border border-white/10 bg-[#0b0b0d]">
      <svg viewBox="0 0 600 560" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id="mg" cx="50%" cy="48%" r="60%">
            <stop offset="0" stopColor="#2a0008" />
            <stop offset="1" stopColor="#0b0b0d" />
          </radialGradient>
          <pattern id="blocks" width="60" height="60" patternUnits="userSpaceOnUse">
            <rect x="6" y="6" width="48" height="48" rx="6" fill="#ffffff" fillOpacity="0.03" />
          </pattern>
        </defs>
        <rect width="600" height="560" fill="url(#mg)" />
        <rect width="600" height="560" fill="url(#blocks)" />
        {/* minor roads */}
        <g stroke="#ffffff" strokeOpacity="0.1" strokeWidth="6" fill="none" strokeLinecap="round">
          <path d="M-20 120 L620 180" />
          <path d="M-20 460 L620 400" />
          <path d="M120 -20 L170 580" />
          <path d="M470 -20 L430 580" />
          <path d="M-20 330 Q 200 360 380 300 T 620 280" />
        </g>
        {/* Stanley Road */}
        <path d="M-20 280 C 150 250, 260 320, 420 270 S 560 250, 620 230" stroke="#e4002b" strokeOpacity="0.9" strokeWidth="12" fill="none" strokeLinecap="round" />
        <path d="M-20 280 C 150 250, 260 320, 420 270 S 560 250, 620 230" stroke="#fff" strokeOpacity="0.55" strokeWidth="2" strokeDasharray="10 14" fill="none" />
        <text x="70" y="248" fill="#fff" fillOpacity="0.55" fontSize="15" letterSpacing="5" fontWeight="600" transform="rotate(-6 70 248)">
          STANLEY ROAD
        </text>
        <text x="410" y="470" fill="#fff" fillOpacity="0.25" fontSize="12" letterSpacing="4" fontWeight="600">
          PRAYAGRAJ
        </text>
      </svg>

      {/* pin */}
      <div className="absolute left-[52%] top-[48%] -translate-x-1/2 -translate-y-full">
        <div className="relative flex flex-col items-center">
          <div className="float-y rounded-2xl bg-white px-4 py-2.5 text-center text-black shadow-2xl">
            <p className="font-display text-xl font-bold uppercase leading-none">Shukla Honda</p>
            <p className="mt-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.25em] text-black/55">Opening soon</p>
          </div>
          <div className="mt-1 h-3 w-3 rotate-45 -translate-y-3 bg-white" />
          <span className="relative -mt-1 flex h-5 w-5 items-center justify-center">
            <span className="ping-soft absolute h-full w-full rounded-full bg-honda" />
            <span className="relative h-3.5 w-3.5 rounded-full border-2 border-white bg-honda" />
          </span>
        </div>
      </div>

      <a
        href={DIRECTIONS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-white absolute bottom-5 right-5 !px-5 !py-3 text-sm"
      >
        Open in Maps <IconArrowUpRight className="text-base" />
      </a>
    </div>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-16 overflow-hidden bg-black px-5 py-24 md:px-10 md:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-honda/60 to-transparent" />
      <div className="mx-auto max-w-[1400px]">
        <Reveal>
          <span className="kicker">Contact</span>
        </Reveal>
        <MaskText
          as="h2"
          className="mt-5 font-display text-[clamp(3rem,8vw,7.5rem)] font-extrabold uppercase leading-[0.88] tracking-tight"
          lines={["Come Say", <span key="h" className="text-honda">Namaste</span>]}
        />

        <div className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="flex flex-col gap-3">
            {ROWS.map((r, i) => (
              <Reveal key={r.label} delay={i * 0.07}>
                <a
                  href={r.href}
                  {...(r.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4 pr-5 transition-all duration-500 hover:translate-x-2 hover:border-honda/60 hover:bg-white/[0.06] sm:p-5"
                >
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/[0.06] text-2xl text-honda transition-all duration-500 group-hover:bg-honda group-hover:text-white">
                    <r.icon />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-white/45">{r.label}</span>
                    <span
                      className={`mt-1 block font-medium leading-snug text-white ${
                        r.nowrap ? "oneline text-[0.84rem] sm:text-base" : "break-words text-[0.98rem] sm:text-lg"
                      }`}
                    >
                      {r.value}
                    </span>
                  </span>
                  <IconArrowUpRight className="shrink-0 text-xl text-white/30 transition-all duration-500 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-honda" />
                </a>
              </Reveal>
            ))}
            <Reveal delay={0.4} className="mt-3">
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-red w-full sm:w-auto">
                <IconPin className="text-xl" /> Get Directions
              </a>
            </Reveal>
          </div>

          <Reveal delay={0.15} className="min-h-[24rem]">
            <MapCard />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
