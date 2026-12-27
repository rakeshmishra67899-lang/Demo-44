import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import { alphaMask } from "../lib/mask";
import bike from "../assets/exploded.webp";

const W = 1064;
const H = 594;
const PERSP = 1400;
const CX = W / 2;
const CY = H / 2;
const T0 = 0.16;
const STEP = 0.2;
const SEP = 0.24;

interface Part {
  key: string;
  name: string;
  text: string;
  /** hotspot on the bike, in artwork px */
  pt: [number, number];
  /** callout card anchor (artwork px) */
  card: { x: number; y: number; side: "right" | "below" };
  /** width of the artwork region (px) shown inside the lens */
  region: number;
  /** rectangular slice of the artwork that lifts off, in % of the artwork box */
  clip: string;
  /** how far the part travels: x/y in % of the box, z in px, plus a rotateY */
  off: [number, number, number];
  rot: number;
}

const PARTS: Part[] = [
  {
    key: "engine",
    name: "Engine",
    text: "Refined, fuel-efficient Honda power tuned for smooth acceleration and a long, trouble-free life.",
    pt: [548, 345],
    card: { x: 548, y: 640, side: "below" },
    region: 230,
    clip: "polygon(40% 40%, 64% 40%, 64% 75%, 40% 75%)",
    off: [-14, 10, 230],
    rot: -18,
  },
  {
    key: "brakes",
    name: "Brakes",
    text: "Disc brakes with a confident bite and short stopping distances, even on wet Prayagraj roads.",
    pt: [925, 452],
    card: { x: 1130, y: 500, side: "right" },
    region: 210,
    clip: "polygon(79% 62%, 96% 62%, 96% 90%, 79% 90%)",
    off: [17, 8, 180],
    rot: 20,
  },
  {
    key: "suspension",
    name: "Suspension",
    text: "Front fork and rear shock absorbers that soak up potholes and keep the ride composed.",
    pt: [843, 300],
    card: { x: 1130, y: 290, side: "right" },
    region: 220,
    clip: "polygon(73% 30%, 85% 30%, 85% 60%, 73% 60%)",
    off: [11, -12, 160],
    rot: 14,
  },
  {
    key: "headlamp",
    name: "LED Headlamp",
    text: "A sharp LED headlamp for brighter, wider night visibility on every highway and gali.",
    pt: [952, 172],
    card: { x: 1130, y: 100, side: "right" },
    region: 150,
    clip: "polygon(86% 14%, 96.5% 14%, 96.5% 38%, 86% 38%)",
    off: [13, -18, 210],
    rot: 16,
  },
];

const LENS = 140; // px diameter of the callout lens (desktop)
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

export default function Exploded() {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(-1);
  const [mask, setMask] = useState<string | null>(null);

  /* bike silhouette, used to keep the carved-out cavity on the bodywork */
  useEffect(() => {
    let on = true;
    alphaMask(bike, 0.6).then((m) => on && m && setMask(m));
    return () => {
      on = false;
    };
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const mobile = window.matchMedia("(max-width: 1023px)").matches;

      const scene = q(".ex-scene")[0] as HTMLElement | undefined;
      const parts = PARTS.map((_, i) => q(`.ex-part-${i}`)[0] as HTMLElement | undefined);
      const holes = PARTS.map((_, i) => q(`.ex-hole-${i}`)[0] as HTMLElement | undefined);
      const asSvg = (el: Element | undefined) => el as unknown as SVGElement | undefined;
      const lines = PARTS.map((_, i) => asSvg(q(`.ex-line-${i}`)[0]));
      const orbits = PARTS.map((_, i) => asSvg(q(`.ex-orbit-${i}`)[0]));
      const cores = PARTS.map((_, i) => asSvg(q(`.ex-core-${i}`)[0]));
      const pins = PARTS.map((_, i) => q(`.ex-pin-${i}`)[0] as HTMLElement);

      /** project an artwork point that has been translated + orbited, into 2D label space */
      const project = (pt: [number, number], txPx: number, tyPx: number, tz: number, ry: number) => {
        let x = pt[0] - CX + txPx;
        let y = pt[1] - CY + tyPx;
        let z = tz;
        if (ry) {
          const c = Math.cos((ry * Math.PI) / 180);
          const s = Math.sin((ry * Math.PI) / 180);
          const nx = x * c + z * s;
          const nz = -x * s + z * c;
          x = nx;
          z = nz;
        }
        const k = PERSP / (PERSP - z);
        return { x: CX + x * k, y: CY + y * k, k };
      };

      const apply = (progress: number) => {
        const p = clamp(progress, 0, 1);
        // slow orbit of the whole assembly while it comes apart
        const ry = -7 + 14 * clamp((p - 0.1) / 0.75, 0, 1);
        if (scene) scene.style.transform = `rotateY(${ry.toFixed(2)}deg)`;

        PARTS.forEach((part, i) => {
          const start = T0 + i * STEP;
          const raw = clamp((p - start) / SEP, 0, 1);
          const e = 1 - Math.pow(1 - raw, 3);
          const tx = part.off[0] * e;
          const ty = part.off[1] * e;
          const tz = part.off[2] * e;

          const el = parts[i];
          if (el) {
            el.style.opacity = String(clamp(e / 0.14, 0, 1));
            el.style.transform = `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, ${tz.toFixed(1)}px) rotateY(${(part.rot * e).toFixed(2)}deg)`;
          }
          const hole = holes[i];
          if (hole) hole.style.opacity = (e * 0.6).toFixed(3);

          const pr = project(part.pt, (tx / 100) * W, (ty / 100) * H, tz, ry);
          const line = lines[i];
          if (line) line.setAttribute("d", `M ${part.card.x} ${part.card.y} L ${pr.x.toFixed(1)} ${pr.y.toFixed(1)}`);
          const orbit = orbits[i];
          if (orbit) {
            orbit.setAttribute("cx", pr.x.toFixed(1));
            orbit.setAttribute("cy", pr.y.toFixed(1));
            orbit.setAttribute("r", (16 * pr.k).toFixed(1));
          }
          const core = cores[i];
          if (core) {
            core.setAttribute("cx", pr.x.toFixed(1));
            core.setAttribute("cy", pr.y.toFixed(1));
            core.setAttribute("r", (6 * pr.k).toFixed(1));
          }
          const pin = pins[i];
          if (pin) {
            pin.style.left = `${((pr.x / W) * 100).toFixed(2)}%`;
            pin.style.top = `${((pr.y / H) * 100).toFixed(2)}%`;
          }
        });
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: mobile ? "+=300%" : "+=380%",
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            apply(self.progress);
            let idx = -1;
            PARTS.forEach((_, i) => {
              if (self.progress >= T0 + i * STEP + 0.04) idx = i;
            });
            setActive((prev) => (prev === idx ? prev : idx));
          },
        },
      });

      gsap.set(q(".ex-line"), { strokeDasharray: 1, strokeDashoffset: 1 });
      gsap.set(q(".ex-hole"), { opacity: 0 });
      gsap.set(q(".ex-card"), { autoAlpha: 0, y: 20 });
      apply(0);

      // bike swings into frame, scan line passes over it
      tl.fromTo(q(".ex-title"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0)
        .fromTo(q(".ex-bike"), { rotateY: -32, rotateX: 8, scale: 0.78, autoAlpha: 0 }, { rotateY: 0, rotateX: 0, scale: 1, autoAlpha: 1, duration: 0.14, ease: "power2.out" }, 0)
        .fromTo(q(".ex-scan"), { xPercent: -120, autoAlpha: 1 }, { xPercent: 1300, duration: 0.13, ease: "power1.inOut" }, 0.02)
        .to(q(".ex-scan"), { autoAlpha: 0, duration: 0.01 }, 0.15)
        .fromTo(q(".ex-hud"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 0.04);

      // labels appear one by one, in step with the parts leaving the bike
      PARTS.forEach((_, i) => {
        const t = T0 + i * STEP;
        tl.to(q(`.ex-line-${i}`), { strokeDashoffset: 0, duration: 0.07 }, t + 0.02)
          .to(q(`.ex-card-${i}`), { autoAlpha: 1, y: 0, duration: 0.07, ease: "power2.out" }, t + 0.07);
      });

      tl.to({}, { duration: 0.02 });
    }, root);
    return () => ctx.revert();
  }, []);

  const cur = PARTS[active];

  return (
    <section id="inside" aria-label="Exploded view of a Honda motorcycle">
      <div ref={root} className="relative flex h-[100svh] w-full flex-col overflow-hidden bg-[#060607]">
        {/* blueprint grid + glow */}
        <div
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(70% 60% at 50% 48%, #000, transparent 80%)",
            WebkitMaskImage: "radial-gradient(70% 60% at 50% 48%, #000, transparent 80%)",
          }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(45%_40%_at_50%_48%,rgba(228,0,43,0.2),transparent_72%)]" />

        {/* title */}
        <div className="ex-title relative z-10 px-5 pt-20 md:px-12 md:pt-24">
          <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <span className="kicker">Exploded View</span>
              <h2 className="mt-3 font-display text-[clamp(2.4rem,6vw,5.2rem)] font-extrabold uppercase leading-[0.9] tracking-tight">
                Engineered <span className="text-honda">Inside Out</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-white/55 md:text-right">Keep scrolling and open up the machine. Four details that make every Honda ride dependable.</p>
          </div>
        </div>

        {/* bike + callouts */}
        <div className="ex-stage relative flex flex-1 items-center justify-center px-4 pt-4 lg:items-start lg:justify-start lg:pl-[7vw]">
          <div className="ex-wrap relative" style={{ perspective: `${PERSP}px` }}>
            <div className="ex-scene relative will-change-transform [transform-style:preserve-3d]">
              {/* base assembly */}
              <div className="ex-bike relative will-change-transform [transform-style:preserve-3d]">
                <img src={bike} alt="Red Honda motorcycle used to explain engine, brakes, suspension and headlamp" className="block w-full select-none drop-shadow-[0_30px_40px_rgba(0,0,0,0.8)]" width={W} height={H} />
                <div className="ex-scan pointer-events-none absolute inset-y-0 left-0 w-[6%] bg-[linear-gradient(90deg,transparent,rgba(228,0,43,0.65),transparent)] mix-blend-screen" />
              </div>

              {/* cavity left behind where each part came from, masked to the bodywork */}
              {PARTS.map((p, i) => (
                <div
                  key={`hole-${p.key}`}
                  className={`ex-hole ex-hole-${i} pointer-events-none absolute inset-0`}
                  style={{
                    clipPath: p.clip,
                    WebkitMaskImage: mask ? `url(${mask})` : undefined,
                    maskImage: mask ? `url(${mask})` : undefined,
                    WebkitMaskSize: "100% 100%",
                    maskSize: "100% 100%",
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    background: "linear-gradient(140deg, rgba(6,6,8,0.9), rgba(30,0,7,0.85))",
                    filter: "blur(7px)",
                  }}
                />
              ))}

              {/* the parts themselves: sliced copies of the artwork that lift out in 3D */}
              {PARTS.map((p, i) => (
                <div key={p.key} className={`ex-part ex-part-${i} pointer-events-none opacity-0`} style={{ clipPath: p.clip }}>
                  <img src={bike} alt="" aria-hidden className="block w-full select-none" />
                </div>
              ))}
            </div>

            {/* HUD overlay lives in artwork coordinates, projected each frame so it tracks the parts */}
            <div className="ex-hud absolute inset-0">
              <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 hidden h-full w-full overflow-visible lg:block" aria-hidden>
                {PARTS.map((p, i) => (
                  <g key={p.key} className={`transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-70"}`}>
                    <path className={`ex-line ex-line-${i}`} pathLength={1} d={`M ${p.card.x} ${p.card.y} L ${p.pt[0]} ${p.pt[1]}`} fill="none" stroke="#e4002b" strokeWidth={2.5} />
                    <circle className={`ex-orbit-${i}`} cx={p.pt[0]} cy={p.pt[1]} r={16} fill="rgba(228,0,43,0.18)" stroke="#e4002b" strokeWidth={2.5} />
                    <circle className={`ex-core-${i}`} cx={p.pt[0]} cy={p.pt[1]} r={6} fill="#fff" />
                  </g>
                ))}
              </svg>

              {/* numbered markers for small screens */}
              {PARTS.map((p, i) => (
                <span
                  key={p.key}
                  className={`ex-pin-${i} pointer-events-none absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[0.65rem] font-bold transition-colors duration-500 lg:hidden ${
                    active === i ? "bg-honda text-white" : "bg-black/70 text-white/80"
                  }`}
                  style={{ left: `${(p.pt[0] / W) * 100}%`, top: `${(p.pt[1] / H) * 100}%` }}
                >
                  {i + 1}
                </span>
              ))}

              {/* desktop callout cards with magnified lens */}
              {PARTS.map((p, i) => {
                const left = (p.card.x / W) * 100;
                const top = (p.card.y / H) * 100;
                const isBelow = p.card.side === "below";
                return (
                  <div
                    key={p.key}
                    className={`ex-card ex-card-${i} absolute hidden items-center gap-4 lg:flex ${isBelow ? "" : "-translate-y-1/2"}`}
                    style={{ left: isBelow ? `calc(${left}% - ${LENS / 2}px)` : `${left}%`, top: `${top}%`, width: 330 }}
                  >
                    <div
                      className={`relative shrink-0 overflow-hidden rounded-full border-2 bg-black transition-all duration-500 ${
                        active === i ? "border-honda shadow-[0_0_40px_-4px_rgba(228,0,43,0.9)]" : "border-white/25"
                      }`}
                      style={{ width: LENS, height: LENS }}
                    >
                      <img
                        src={bike}
                        alt=""
                        className="absolute max-w-none select-none"
                        style={{
                          width: `${(W / p.region) * 100}%`,
                          left: `${50 - (p.pt[0] / p.region) * 100}%`,
                          top: `${50 - (p.pt[1] / p.region) * 100}%`,
                        }}
                      />
                      <div className="absolute inset-0 rounded-full shadow-[inset_0_0_30px_rgba(0,0,0,0.7)]" />
                    </div>
                    <div className={`transition-opacity duration-500 ${active === i ? "opacity-100" : "opacity-60"}`}>
                      <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-honda">0{i + 1}</p>
                      <h3 className="font-display text-[2rem] font-bold uppercase leading-none">{p.name}</h3>
                      <p className="mt-2 text-[0.8rem] leading-snug text-white/60">{p.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* mobile / tablet info panel */}
        <div className="relative z-10 px-5 pb-8 lg:hidden">
          <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-black/60 p-5 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-honda">{cur ? `0${active + 1} / 04` : "Scroll to explore"}</p>
              <div className="flex gap-1.5">
                {PARTS.map((p, i) => (
                  <span key={p.key} className={`h-1.5 rounded-full transition-all duration-500 ${i <= active ? "w-6 bg-honda" : "w-3 bg-white/20"}`} />
                ))}
              </div>
            </div>
            <h3 className="mt-2 font-display text-3xl font-bold uppercase leading-none">{cur ? cur.name : "Open the machine"}</h3>
            <p className="mt-2 min-h-[3.9rem] text-sm leading-relaxed text-white/60">{cur ? cur.text : "Keep scrolling. We will take the bike apart, one detail at a time."}</p>
          </div>
        </div>

        {/* desktop progress dots */}
        <div className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-3 lg:flex">
          {PARTS.map((p, i) => (
            <span key={p.key} className={`flex items-center gap-2 text-[0.65rem] font-semibold uppercase tracking-[0.25em] transition-colors duration-500 ${i <= active ? "text-white" : "text-white/30"}`}>
              <span className={`h-[2px] transition-all duration-500 ${i <= active ? "w-10 bg-honda" : "w-5 bg-white/20"}`} />
              {p.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
