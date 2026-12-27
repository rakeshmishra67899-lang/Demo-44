import { useLayoutEffect, useRef } from "react";
import { gsap } from "../lib/gsap";
import hornet from "../assets/hornet.webp";

const STEPS = [
  {
    key: "Mileage",
    title: "Every Litre Goes Further",
    text: "Honda's fuel-efficient engines turn every litre into more kilometres, from daily Civil Lines runs to weekend rides out to Sangam.",
    chips: ["Fuel-efficient engines", "Lower running cost"],
    pos: "md:right-[5vw] md:bottom-[7vh] md:w-[min(30vw,29rem)]",
  },
  {
    key: "Comfort",
    title: "Made For Long Rides",
    text: "Cushioned seats, balanced ergonomics and supple suspension keep you fresh through busy lanes and long highway stretches.",
    chips: ["Smooth suspension", "Easy ergonomics"],
    pos: "md:left-1/2 md:bottom-[7vh] md:w-[min(44vw,36rem)] md:-translate-x-1/2 md:text-center",
  },
  {
    key: "Bharosa",
    title: "Trust, Built In",
    text: "Honda reliability backed by genuine parts and a local service team. India ka bharosa, now right here on Stanley Road.",
    chips: ["Genuine parts", "Local service team"],
    pos: "md:left-[5vw] md:bottom-[7vh] md:w-[min(30vw,29rem)]",
  },
];

/* three streak planes, each travelling at its own rate = depth */
const SPEED_PLANES = [
  {
    cls: "rj-speed",
    rate: [26, -46],
    items: [
      { top: "30%", left: "8%", w: "30vw", o: 0.5 },
      { top: "44%", left: "58%", w: "36vw", o: 0.7 },
      { top: "56%", left: "-4%", w: "42vw", o: 0.45 },
      { top: "64%", left: "42%", w: "34vw", o: 0.6 },
      { top: "72%", left: "70%", w: "26vw", o: 0.4 },
    ],
  },
  {
    cls: "rj-speed-mid",
    rate: [55, -95],
    items: [
      { top: "24%", left: "40%", w: "44vw", o: 0.35 },
      { top: "50%", left: "12%", w: "30vw", o: 0.3 },
      { top: "68%", left: "66%", w: "38vw", o: 0.35 },
    ],
  },
  {
    cls: "rj-speed-2",
    rate: [95, -175],
    items: [
      { top: "78%", left: "20%", w: "60vw", o: 0.8, white: true },
      { top: "86%", left: "-20%", w: "70vw", o: 0.8 },
    ],
  },
];

export default function RideJourney() {
  const root = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const mobile = window.matchMedia("(max-width: 767px)").matches;
      const shift = () => window.innerWidth * (mobile ? 0.16 : 0.19);

      gsap.set(q(".rj-beam"), { yPercent: -50, transformOrigin: "0% 50%" });
      gsap.set(q(".rj-panel"), { autoAlpha: 0, y: 40 });
      gsap.set(q(".rj-word"), { autoAlpha: 0 });
      gsap.set(q(".rj-panel-0, .rj-word-0"), { autoAlpha: 1, y: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: mobile ? "+=260%" : "+=320%",
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      /* bike travels left -> right while the camera swings around it */
      tl.fromTo(q(".rj-bike"), { x: () => -shift() }, { x: () => shift(), duration: 3 }, 0)
        .fromTo(q(".rj-bike-tilt"), { rotateY: -20, rotateX: 3, scale: 0.94 }, { rotateY: 20, rotateX: -3, scale: 1.08, duration: 3 }, 0)
        // shadow sweeps the opposite way to the turn
        .fromTo(q(".rj-shadow"), { x: () => shift() * 0.7, scaleX: 0.82 }, { x: () => -shift() * 0.7, scaleX: 1.15, duration: 3 }, 0)
        .fromTo(q(".rj-grid-move"), { xPercent: 0 }, { xPercent: -25, duration: 3 }, 0)
        .fromTo(q(".rj-rail"), { scaleX: 0.02 }, { scaleX: 1, duration: 3 }, 0)
        .fromTo(q(".rj-glow-spot"), { xPercent: -30 }, { xPercent: 30, duration: 3 }, 0);

      /* depth: each streak plane slides at its own rate */
      SPEED_PLANES.forEach((p) => {
        tl.fromTo(q(`.${p.cls}`), { xPercent: p.rate[0] }, { xPercent: p.rate[1], duration: 3 }, 0);
      });

      /* headlight breathes in as the bike moves */
      tl.fromTo(q(".rj-beam"), { scaleX: 0.5, autoAlpha: 0.5 }, { scaleX: 1, autoAlpha: 1, duration: 3 }, 0);

      /* text changes beside the bike: Mileage -> Comfort -> Bharosa */
      [0, 1, 2].forEach((i) => {
        const panel = q(`.rj-panel-${i}`);
        const word = q(`.rj-word-${i}`);
        const step = q(`.rj-step-${i}`);
        if (i > 0) {
          tl.fromTo(panel, { autoAlpha: 0, y: 46 }, { autoAlpha: 1, y: 0, duration: 0.28, ease: "power2.out" }, i + 0.04)
            .fromTo(word, { autoAlpha: 0, xPercent: 8 }, { autoAlpha: 1, xPercent: 0, duration: 0.3 }, i + 0.02)
            .to(step, { opacity: 1, duration: 0.2 }, i);
        }
        if (i < 2) {
          tl.to(panel, { autoAlpha: 0, y: -40, duration: 0.2, ease: "power2.in" }, i + 0.78)
            .to(word, { autoAlpha: 0, xPercent: -8, duration: 0.22 }, i + 0.78)
            .to(step, { opacity: 0.35, duration: 0.2 }, i + 0.8);
        }
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section id="ride" aria-label="Mileage, Comfort and Bharosa">
      <div ref={root} className="relative h-[100svh] w-full overflow-hidden bg-[#050505]">
        {/* ambience */}
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_60%,rgba(228,0,43,0.22),transparent_70%)]" />
        <div className="rj-glow-spot absolute left-1/2 top-[38%] h-[60vmin] w-[60vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,255,255,0.1),transparent)]" />

        {/* giant words, one per step */}
        {STEPS.map((s, i) => (
          <div
            key={s.key}
            className={`rj-word rj-word-${i} pointer-events-none absolute inset-x-0 top-[13%] text-center font-display text-[24vw] font-extrabold uppercase leading-none tracking-tight text-outline md:top-[9%] md:text-[16vw]`}
            aria-hidden
          >
            {s.key}
          </div>
        ))}

        {/* road grid floor */}
        <div className="absolute inset-x-0 bottom-0 h-[46%] overflow-hidden [perspective:520px]">
          <div className="absolute inset-x-0 bottom-0 h-[170%] origin-bottom [transform:rotateX(66deg)] [mask-image:linear-gradient(to_top,#000_10%,transparent_85%)]">
            <div className="rj-grid-move road-grid absolute inset-y-0 -left-[5%] w-[400%]" />
          </div>
        </div>

        {/* streak planes at different depths */}
        {SPEED_PLANES.map((p) => (
          <div key={p.cls} className={`${p.cls} absolute inset-0 will-change-transform`}>
            {p.items.map((s, i) => (
              <i key={i} className={`streak ${"white" in s && s.white ? "streak-white" : ""}`} style={{ top: s.top, left: s.left, width: s.w, opacity: s.o }} />
            ))}
          </div>
        ))}

        {/* darkens the text band so copy never fights the artwork */}
        <div className="panel-scrim pointer-events-none absolute inset-x-0 bottom-0 h-[46%]" />

        {/* bike: perspective camera + counter-moving shadow */}
        <div className="absolute inset-0 flex items-center justify-center pb-[30svh] [perspective:1200px]">
          <div className="relative w-[100vw] will-change-transform md:w-[min(44vw,640px,86svh)]">
            <div className="rj-shadow absolute inset-x-[9%] bottom-[1%] h-[10%] rounded-[50%] bg-black/85 blur-xl will-change-transform" />
            <div className="rj-bike relative will-change-transform [transform-style:preserve-3d]">
              <div className="rj-bike-tilt relative will-change-transform [transform-style:preserve-3d]">
                <img
                  src={hornet}
                  alt="Red Honda Hornet motorcycle"
                  className="relative block w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.9)]"
                  width={1063}
                  height={708}
                />
                <div className="hl-glow" style={{ left: "81.6%", top: "34.8%" }}>
                  <i />
                </div>
                <div className="rj-beam hl-beam" style={{ left: "82%", top: "34.8%" }} />
              </div>
            </div>
          </div>
        </div>

        {/* text panels - all anchored to the same bottom band */}
        {STEPS.map((s, i) => (
          <div
            key={s.key}
            className={`rj-panel rj-panel-${i} absolute z-10 px-6 max-md:inset-x-0 max-md:bottom-[10svh] md:px-0 ${s.pos}`}
          >
            <p className={`mb-3 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.35em] text-honda md:mb-4 ${i === 1 ? "md:justify-center" : ""}`}>
              <span>0{i + 1}</span>
              <span className="h-px w-10 bg-honda" />
              <span className="text-white/60">{s.key}</span>
            </p>
            <h3 className="font-display text-[2.6rem] font-extrabold uppercase leading-[0.92] md:text-[clamp(2.4rem,4vw,4.2rem)]">{s.title}</h3>
            <p className={`mt-3 max-w-lg text-[0.95rem] leading-relaxed text-white/70 md:mt-4 md:text-base ${i === 1 ? "md:mx-auto" : ""}`}>{s.text}</p>
            <div className={`mt-4 flex flex-wrap gap-2 md:mt-5 ${i === 1 ? "md:justify-center" : ""}`}>
              {s.chips.map((c) => (
                <span key={c} className="rounded-full border border-white/20 bg-white/5 px-3.5 py-1.5 text-xs font-medium tracking-wide backdrop-blur">
                  {c}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* progress rail */}
        <div className="absolute left-5 right-5 top-[88px] z-10 md:left-12 md:right-12 md:top-auto md:bottom-8">
          <div className="mx-auto flex max-w-[1400px] items-center gap-5">
            <div className="flex flex-1 items-center justify-between text-[0.65rem] font-semibold uppercase tracking-[0.3em] md:flex-none md:gap-10">
              {STEPS.map((s, i) => (
                <span key={s.key} className={`rj-step-${i} transition-none`} style={{ opacity: i === 0 ? 1 : 0.35 }}>
                  0{i + 1} {s.key}
                </span>
              ))}
            </div>
            <div className="hidden h-[2px] flex-1 overflow-hidden rounded bg-white/10 md:block">
              <div className="rj-rail h-full origin-left bg-honda shadow-[0_0_14px_2px_rgba(228,0,43,0.8)]" />
            </div>
          </div>
          <div className="mt-3 h-[2px] overflow-hidden rounded bg-white/10 md:hidden">
            <div className="rj-rail h-full origin-left bg-honda" />
          </div>
        </div>
      </div>
    </section>
  );
}
