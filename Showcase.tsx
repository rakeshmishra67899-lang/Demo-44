import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import { alphaMask } from "../lib/mask";
import activa from "../assets/activa.webp";
import Reveal, { MaskText } from "./Reveal";
import { IconFuel, IconTool, IconTrend, IconWhatsApp } from "./icons";
import { MSG, waLink } from "../lib/site";

const POINTS = [
  { icon: IconFuel, title: "Best Mileage", text: "Fuel-sipping Honda engineering that stretches every litre across Prayagraj's daily rides." },
  { icon: IconTool, title: "Low Maintenance", text: "Proven, simple engineering and genuine parts keep your running costs comfortably low." },
  { icon: IconTrend, title: "Strong Resale Value", text: "Honda holds its value, so your next upgrade or exchange comes with better returns." },
];

const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));
const MAX_DRAG = 46; // degrees

export default function Showcase() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef<HTMLDivElement>(null);
  const state = useRef({ ry: 0, target: 0, dragging: false, startX: 0, startRy: 0 });
  const tween = useRef<gsap.core.Tween | null>(null);
  const [mask, setMask] = useState<string | null>(null);
  const [touched, setTouched] = useState(false);

  /* bike silhouette mask, generated once at runtime */
  useEffect(() => {
    let on = true;
    alphaMask(activa).then((m) => on && m && setMask(m));
    return () => {
      on = false;
    };
  }, []);

  /* smoothed drag rotation */
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const s = state.current;
      if (Math.abs(s.target - s.ry) > 0.02) {
        s.ry += (s.target - s.ry) * 0.16;
        const el = drag.current;
        if (el) {
          el.style.setProperty("--dry", `${s.ry.toFixed(2)}deg`);
          el.style.setProperty("--sx", `${(50 + (s.ry / MAX_DRAG) * 34).toFixed(1)}%`);
          el.style.setProperty("--par", (s.ry / MAX_DRAG).toFixed(3));
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const onDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    tween.current?.kill();
    s.dragging = true;
    s.startX = e.clientX;
    s.startRy = s.ry;
    setTouched(true);
    stage.current?.classList.add("is-dragging");
    if (e.pointerType !== "mouse") stage.current?.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const s = state.current;
    if (!s.dragging) return;
    s.target = clamp(s.startRy + (e.clientX - s.startX) * 0.34, -MAX_DRAG, MAX_DRAG);
  };
  const onUp = () => {
    const s = state.current;
    if (!s.dragging) return;
    s.dragging = false;
    stage.current?.classList.remove("is-dragging");
    // spring back to the hero angle
    tween.current = gsap.to(s, { target: 0, duration: 1.7, ease: "elastic.out(1, 0.52)" });
  };

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const st = { trigger: root.current, start: "top bottom", end: "bottom top", scrub: 0.7 };

      // the scooter turns through the spotlight as you scroll past
      gsap.fromTo(q(".sc-bike"), { rotateY: -14, xPercent: -6, scale: 0.9 }, { rotateY: 14, xPercent: 6, scale: 1.04, ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".sc-ring"), { rotate: -40 }, { rotate: 40, ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".sc-word"), { xPercent: 12 }, { xPercent: -12, ease: "none", scrollTrigger: st });
      gsap.fromTo(q(".sc-cone"), { opacity: 0.5 }, { opacity: 1, ease: "none", scrollTrigger: { ...st, end: "center center" } });
    }, root);
    return () => ctx.revert();
  }, []);

  const maskStyle = mask
    ? ({
        WebkitMaskImage: `url(${mask})`,
        maskImage: `url(${mask})`,
        WebkitMaskSize: "100% 100%",
        maskSize: "100% 100%",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
      } as React.CSSProperties)
    : undefined;

  return (
    <section ref={root} id="showcase" className="relative overflow-hidden bg-black px-5 py-24 md:px-10 md:py-36">
      {/* spotlight cone */}
      <div
        className="sc-cone pointer-events-none absolute left-1/2 top-0 h-[78%] w-[150vw] max-w-[1900px] -translate-x-1/2 opacity-50"
        style={{
          background: "linear-gradient(to bottom, rgba(255,255,255,0.22), rgba(255,255,255,0.05) 55%, transparent 90%)",
          clipPath: "polygon(43% 0, 57% 0, 86% 100%, 14% 100%)",
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-full bg-[radial-gradient(50%_45%_at_50%_72%,rgba(228,0,43,0.28),transparent_70%)]" />

      {/* outlined word */}
      <div className="sc-word pointer-events-none absolute inset-x-0 top-[15rem] whitespace-nowrap text-center font-display text-[30vw] font-extrabold uppercase leading-none text-outline md:top-[26%] md:text-[21vw]" aria-hidden>
        Activa
      </div>

      <div className="relative mx-auto max-w-[1400px]">
        <div className="text-center">
          <Reveal>
            <span className="kicker">In The Spotlight</span>
          </Reveal>
          <MaskText
            as="h2"
            className="mx-auto mt-5 max-w-5xl font-display text-[clamp(2.9rem,8vw,7.5rem)] font-extrabold uppercase leading-[0.9] tracking-tight"
            lines={["India Ka Bharosa,", <span key="p" className="text-honda">Prayagraj Ke Paas</span>]}
          />
          <Reveal delay={0.1}>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.3em] text-white/45">Drag the scooter to look around it</p>
          </Reveal>
        </div>

        {/* stage */}
        <div className="relative mx-auto mt-8 flex max-w-[1000px] items-center justify-center [perspective:1400px] md:mt-4">
          <div className="sc-bike relative z-10 w-[min(96vw,900px)] will-change-transform [transform-style:preserve-3d]">
            <div
              ref={stage}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              className="sh-stage relative select-none [transform-style:preserve-3d]"
              role="img"
              aria-label="Interactive Honda Activa 110. Drag left or right to rotate it."
            >
              <div ref={drag} className="sh-drag relative [transform-style:preserve-3d]">
                <img src={activa} alt="Pearl white Honda Activa 110 in the spotlight" className="relative block w-full drop-shadow-[0_40px_50px_rgba(0,0,0,0.9)]" width={951} height={618} loading="lazy" draggable={false} />
                {/* light sweeping across the body panels */}
                {mask && <div className="sh-shine pointer-events-none absolute inset-0 opacity-90" style={maskStyle} />}
              </div>

              {/* mirrored floor reflection */}
              {mask && (
                <div
                  className="pointer-events-none absolute inset-x-[6%] top-[86%] h-[34%] opacity-[0.16]"
                  style={{ ...maskStyle, transform: "scaleY(-1)", filter: "blur(6px)" }}
                >
                  <img src={activa} alt="" aria-hidden className="h-full w-full object-cover object-bottom" />
                </div>
              )}
            </div>

            {/* drag hint */}
            <div
              className={`pointer-events-none absolute left-1/2 top-2 z-20 -translate-x-1/2 transition-all duration-700 ${
                touched ? "-translate-y-2 opacity-0" : "opacity-100"
              }`}
            >
              <span className="float-y inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/60 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.25em] backdrop-blur">
                <span className="text-honda">&#8596;</span> Drag to rotate
              </span>
            </div>
          </div>

          {/* platform */}
          <div className="pointer-events-none absolute inset-x-[4%] bottom-[2%] h-[26%] [transform:perspective(600px)_rotateX(64deg)]">
            <div
              className="sc-ring absolute inset-0 rounded-full border border-white/20 [background:conic-gradient(from_0deg,rgba(228,0,43,0.65),transparent_25%,rgba(255,255,255,0.35)_50%,transparent_75%,rgba(228,0,43,0.65))] [mask-image:radial-gradient(closest-side,transparent_88%,#000_90%)]"
              style={{ transform: "rotate(calc(var(--par, 0) * -40deg))" }}
            />
            <div className="absolute inset-[9%] rounded-full border border-honda/40 bg-[radial-gradient(closest-side,rgba(228,0,43,0.25),transparent)]" />
          </div>
        </div>

        {/* points */}
        <div className="mt-6 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-6">
          {POINTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.12}>
              <div className="group relative h-full overflow-hidden rounded-3xl border border-white/10 bg-white/[0.035] p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-honda/60 hover:bg-white/[0.06]">
                <div className="absolute -right-6 -top-10 font-display text-[9rem] font-extrabold leading-none text-white/[0.04] transition-colors duration-500 group-hover:text-honda/15">
                  0{i + 1}
                </div>
                <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-honda text-2xl shadow-[0_10px_30px_-8px_rgba(228,0,43,0.9)]">
                  <p.icon />
                </span>
                <h3 className="relative mt-5 font-display text-[2rem] font-bold uppercase leading-none">{p.title}</h3>
                <p className="relative mt-3 text-sm leading-relaxed text-white/60">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 flex justify-center">
          <a href={waLink(MSG.model("Honda Activa 110"))} target="_blank" rel="noopener noreferrer" className="btn btn-white">
            <IconWhatsApp className="text-xl" /> Ask About Activa
          </a>
        </Reveal>
      </div>
    </section>
  );
}
