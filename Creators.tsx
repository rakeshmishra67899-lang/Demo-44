import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import Reveal, { MaskText } from "./Reveal";
import { IconInstagram, IconMic, IconPlay, IconWhatsApp } from "./icons";
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, MSG, waLink } from "../lib/site";
import showroom from "../assets/showroom.webp";
import hornet from "../assets/hornet.webp";
import activa from "../assets/activa.webp";

const PHONES = [
  { img: showroom, label: "Launch Night", cover: true, cls: "-rotate-6 translate-y-6", speed: -30 },
  { img: hornet, label: "Street Reel", cover: false, cls: "z-10 scale-110", speed: -70 },
  { img: activa, label: "City Vibes", cover: false, cls: "rotate-6 translate-y-10", speed: -20 },
];

export default function Creators() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      q(".cr-phone").forEach((el, i) => {
        gsap.fromTo(
          el,
          { y: 60 },
          { y: PHONES[i].speed, ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.6 } },
        );
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="creators" className="relative overflow-hidden bg-black px-5 py-24 md:px-10 md:py-36">
      {/* stage lights */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-full">
        <div className="beam-sway absolute left-[12%] top-[-10%] h-[120%] w-[18vw] origin-top bg-[linear-gradient(to_bottom,rgba(228,0,43,0.5),transparent_80%)] blur-xl [clip-path:polygon(40%_0,60%_0,100%_100%,0_100%)]" style={{ ["--r0" as string]: "-14deg", ["--r1" as string]: "6deg" }} />
        <div className="beam-sway absolute right-[10%] top-[-10%] h-[120%] w-[18vw] origin-top bg-[linear-gradient(to_bottom,rgba(255,255,255,0.28),transparent_80%)] blur-xl [clip-path:polygon(40%_0,60%_0,100%_100%,0_100%)]" style={{ ["--r0" as string]: "14deg", ["--r1" as string]: "-6deg", animationDelay: "-3s" }} />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(228,0,43,0.3),transparent)]" />
      </div>

      <div className="relative mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <Reveal>
            <span className="kicker">Creators Collab</span>
          </Reveal>
          <MaskText
            as="h2"
            className="mt-5 font-display text-[clamp(3rem,8vw,7.5rem)] font-extrabold uppercase leading-[0.88] tracking-tight"
            lines={["Prayagraj Ke", "Creators,", <span key="s" className="text-honda">Stage Ready Hai</span>]}
          />
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-white/70 md:text-lg">
              A showroom launch is a celebration, and Prayagraj's own creators should be on the stage. We are collaborating with local reel makers, photographers, musicians, dancers and storytellers for the Shukla Honda launch. Have a camera, a voice or a vision? Come create with us.
            </p>
          </Reveal>
          <Reveal delay={0.25} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={waLink(MSG.creator)} target="_blank" rel="noopener noreferrer" className="btn btn-red">
              <IconWhatsApp className="text-xl" /> Message on WhatsApp
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <IconInstagram className="text-xl" /> {INSTAGRAM_HANDLE}
            </a>
          </Reveal>
          <Reveal delay={0.35} className="mt-10 flex items-center gap-4 text-white/50">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-xl text-honda">
              <IconMic />
            </span>
            <p className="text-xs font-semibold uppercase tracking-[0.25em]">Reels · Photos · Music · Dance · Stories</p>
          </Reveal>
        </div>

        {/* phone mockups */}
        <Reveal delay={0.1}>
          <div className="relative mx-auto flex h-[26rem] max-w-xl items-center justify-center sm:h-[32rem]">
            {PHONES.map((p, i) => (
              <div key={p.label} className={`cr-phone absolute ${i === 0 ? "left-[-2%] sm:left-[2%]" : i === 2 ? "right-[-2%] sm:right-[2%]" : ""}`}>
                <div className={`group relative w-[9.2rem] overflow-hidden rounded-[1.7rem] border border-white/20 bg-[#0c0c0e] p-1.5 shadow-[0_40px_80px_-30px_rgba(228,0,43,0.55)] transition-transform duration-700 [transition-timing-function:cubic-bezier(.16,1,.3,1)] hover:!rotate-0 hover:!scale-[1.14] sm:w-[11rem] ${p.cls}`}>
                  <div className="relative aspect-[9/16] overflow-hidden rounded-[1.3rem] bg-[radial-gradient(circle_at_50%_70%,#7a0016,#080809_70%)]">
                    <img src={p.img} alt={`${p.label} creator reel preview`} loading="lazy" className={`absolute ${p.cover ? "inset-0 h-full w-full object-cover" : "inset-x-[-30%] top-1/2 w-[160%] max-w-none -translate-y-1/2"}`} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/50" />
                    <span className="absolute left-2.5 top-2.5 rounded-full bg-honda px-2 py-0.5 text-[0.55rem] font-bold uppercase tracking-widest">Reel</span>
                    <span className="absolute inset-0 m-auto flex h-11 w-11 items-center justify-center rounded-full border border-white/50 bg-black/40 text-lg backdrop-blur transition-transform duration-500 group-hover:scale-125">
                      <IconPlay />
                    </span>
                    <div className="absolute inset-x-3 bottom-3">
                      <p className="font-display text-lg font-bold uppercase leading-none">{p.label}</p>
                      <p className="mt-1 truncate text-[0.6rem] text-white/60">{INSTAGRAM_HANDLE}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
