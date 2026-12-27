import Reveal, { MaskText } from "./Reveal";
import { IconCheck, IconExchange, IconRoute, IconWallet, IconWhatsApp, IconWrench } from "./icons";
import { MSG, waLink } from "../lib/site";

const CARDS = [
  { icon: IconWallet, title: "Easy Finance and EMI", text: "Low down payment, quick approvals and EMI plans that fit your monthly budget." },
  { icon: IconExchange, title: "Exchange Your Old Bike", text: "Get a fair, transparent value for your old two-wheeler and ride home a brand new Honda." },
  { icon: IconWrench, title: "Genuine Service and Parts", text: "Honda-trained technicians and genuine parts, so your ride keeps performing like day one." },
  { icon: IconRoute, title: "Doorstep Test Ride", text: "Can't make it to the showroom? Book a slot and feel the ride close to home in Prayagraj." },
];

export default function Why() {
  return (
    <section id="service" className="relative scroll-mt-20 overflow-hidden bg-[#08080a] px-5 py-24 md:px-10 md:py-36">
      <div className="pointer-events-none absolute -left-40 top-20 h-[34rem] w-[34rem] rounded-full bg-honda/10 blur-[120px]" />
      <div className="relative mx-auto max-w-[1500px]">
        <Reveal>
          <span className="kicker">Why Shukla Honda</span>
        </Reveal>
        <MaskText
          as="h2"
          className="mt-5 max-w-5xl font-display text-[clamp(3rem,8vw,7.5rem)] font-extrabold uppercase leading-[0.88] tracking-tight"
          lines={["The Honda Way,", <span key="c" className="text-outline-red">Close To Home</span>]}
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1} className="h-full">
              <div className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/10 bg-gradient-to-b from-white/[0.06] to-white/[0.015] p-7 transition-all duration-500 [transition-timing-function:cubic-bezier(.16,1,.3,1)] hover:-translate-y-3 hover:border-honda/60 hover:shadow-[0_40px_80px_-30px_rgba(228,0,43,0.5)] md:p-8">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-honda to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute -bottom-10 -right-4 font-display text-[10rem] font-extrabold leading-none text-white/[0.035] transition-all duration-700 group-hover:-translate-y-3 group-hover:text-honda/15">
                  0{i + 1}
                </div>
                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-black text-[1.7rem] text-honda transition-all duration-500 group-hover:rotate-[-6deg] group-hover:border-honda group-hover:bg-honda group-hover:text-white">
                  <c.icon />
                </span>
                <h3 className="relative mt-16 font-display text-[2.1rem] font-bold uppercase leading-[0.95]">{c.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-white/60">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* service band */}
        <Reveal className="mt-8 md:mt-10">
          <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(110deg,#150005_0%,#0b0b0d_55%,#150005_100%)] p-8 md:p-12">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_90%_at_100%_50%,rgba(228,0,43,0.3),transparent)]" />
            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-honda">Service Bay</p>
                <h3 className="mt-2 font-display text-[clamp(2.2rem,5vw,4rem)] font-extrabold uppercase leading-[0.92]">Keep it running like day one</h3>
                <ul className="mt-5 grid gap-2 text-sm text-white/70 sm:grid-cols-3 sm:gap-6">
                  {["Honda-trained technicians", "Genuine parts and oil", "Free first service"].map((t) => (
                    <li key={t} className="flex items-center gap-2">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-honda text-xs">
                        <IconCheck />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <a href={waLink(MSG.service)} target="_blank" rel="noopener noreferrer" className="btn btn-red self-start lg:self-auto">
                <IconWhatsApp className="text-xl" /> Book Service on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
