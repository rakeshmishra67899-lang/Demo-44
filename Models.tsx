import { useEffect, useRef, type ReactNode } from "react";
import { ScrollTrigger } from "../lib/gsap";
import { MODELS, MSG, waLink, type HondaModel } from "../lib/site";
import Reveal, { MaskText } from "./Reveal";
import { IconWhatsApp } from "./icons";
import type { Filter } from "./Header";

function TiltCard({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  const raf = useRef(0);
  const live = useRef(false);

  const apply = (px: number, py: number) => {
    const el = ref.current;
    if (!el) return;
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(() => {
      el.style.setProperty("--rx", `${((0.5 - py) * 11).toFixed(2)}deg`);
      el.style.setProperty("--ry", `${((px - 0.5) * 13).toFixed(2)}deg`);
      el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
      el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
      el.style.setProperty("--tx", `${((px - 0.5) * -22).toFixed(1)}px`);
      el.style.setProperty("--ty", `${((py - 0.5) * -14).toFixed(1)}px`);
    });
  };

  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    const py = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));
    apply(px, py);
  };

  // works for mouse and for touch (touch-action: pan-y keeps vertical scroll alive)
  const onDown = (e: React.PointerEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    live.current = true;
    el.classList.add("is-live");
    if (e.pointerType !== "mouse" && el.setPointerCapture) {
      try {
        el.setPointerCapture(e.pointerId);
      } catch {
        /* ignore */
      }
    }
    onMove(e);
  };

  const reset = () => {
    const el = ref.current;
    if (!el || !live.current) return;
    live.current = false;
    el.classList.remove("is-live");
    cancelAnimationFrame(raf.current);
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--tx", "0px");
    el.style.setProperty("--ty", "0px");
  };

  return (
    <article
      ref={ref}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={reset}
      onPointerCancel={reset}
      onPointerLeave={reset}
      className={`tilt group ${className}`}
    >
      {children}
    </article>
  );
}

function ModelCard({ m, index }: { m: HondaModel; index: number }) {
  return (
    <TiltCard className="relative flex h-full flex-col rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,#17171a_0%,#0a0a0b_100%)]">
      {/* clipped light FX: sits on the card plane, behind the popped-out bike */}
      <div className="fx">
        <div className="shine" />
        <div className="sweep" />
      </div>

      {/* image stage */}
      <div className="relative px-6 pt-6 [transform-style:preserve-3d]">
        <div className="flex items-start justify-between">
          <span className="font-display text-[5.5rem] font-extrabold leading-[0.8] text-white/[0.06]">0{index + 1}</span>
          <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] text-white/70">
            {m.type === "scooter" ? "Scooter" : "Motorcycle"}
          </span>
        </div>
        <div className="relative -mt-10 flex h-[13rem] items-center justify-center [transform-style:preserve-3d] sm:h-[15rem]">
          <div className="pointer-events-none absolute inset-x-8 bottom-3 h-14 rounded-[50%] bg-[radial-gradient(closest-side,rgba(228,0,43,0.5),transparent)] opacity-60 blur-md transition-opacity duration-500 group-hover:opacity-100" />
          <div className="pop3d relative">
            <img
              src={m.img}
              alt={m.name}
              loading="lazy"
              decoding="async"
              className="relative block max-h-full w-auto max-w-full object-contain drop-shadow-[0_24px_24px_rgba(0,0,0,0.85)]"
            />
          </div>
        </div>
      </div>

      {/* details */}
      <div className="relative flex flex-1 flex-col px-6 pb-6">
        <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-honda">{m.tag}</p>
        <h3 className="mt-1 font-display text-[2.4rem] font-bold uppercase leading-none tracking-tight">{m.name}</h3>

        <div className="mt-4 flex flex-wrap gap-2">
          {[m.engine, m.gear].map((s) => (
            <span key={s} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/70">
              {s}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-end justify-between gap-4 border-t border-white/10 pt-5">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.25em] text-white/45">Starting from</p>
            <p className="font-display text-[2.4rem] font-bold leading-none">{m.price}*</p>
          </div>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-white/50">Demo price, final on-road price on call</p>

        <a
          href={waLink(MSG.model(m.name))}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-red mt-5 w-full"
          aria-label={`Enquire about ${m.name} on WhatsApp`}
        >
          <IconWhatsApp className="text-xl" /> Enquire on WhatsApp
        </a>
      </div>
    </TiltCard>
  );
}

const TABS: { id: Filter; label: string }[] = [
  { id: "all", label: "All Models" },
  { id: "scooter", label: "Scooters" },
  { id: "bike", label: "Motorcycles" },
];

interface ModelsProps {
  filter: Filter;
  onFilter: (f: Filter) => void;
}

export default function Models({ filter, onFilter }: ModelsProps) {
  const list = MODELS.filter((m) => filter === "all" || m.type === filter);

  // grid height changes with the filter -> re-measure pinned sections below
  useEffect(() => {
    const id = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(id);
  }, [filter]);

  return (
    <section id="bikes" className="relative scroll-mt-20 bg-[#050505] px-5 py-24 md:px-10 md:py-36">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-honda/60 to-transparent" />
      <div className="mx-auto max-w-[1500px]">
        <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <span className="kicker">Popular Models</span>
            </Reveal>
            <MaskText
              as="h2"
              className="mt-5 font-display text-[clamp(3rem,8.5vw,8rem)] font-extrabold uppercase leading-[0.88] tracking-tight"
              lines={["Pick Your", <span key="r" className="text-honda">Honda</span>]}
            />
          </div>
          <Reveal delay={0.1} className="max-w-md">
            <p className="text-base leading-relaxed text-white/60">
              From everyday scooters to street-fighting motorcycles. Tap enquire and our team will share the on-road price, EMI plan and a test ride slot on WhatsApp.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="mt-10 md:mt-14">
          <div role="tablist" aria-label="Filter models" className="inline-flex rounded-full border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur">
            {TABS.map((t) => {
              const on = filter === t.id;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={on}
                  onClick={() => onFilter(t.id)}
                  className={`rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-300 sm:px-6 sm:text-[0.8rem] ${
                    on ? "bg-honda text-white shadow-[0_8px_24px_-6px_rgba(228,0,43,0.8)]" : "bg-transparent text-white/55 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3 xl:gap-8">
          {list.map((m, i) => (
            <Reveal key={m.id + filter} delay={(i % 3) * 0.1} className="h-full">
              <ModelCard m={m} index={MODELS.indexOf(m)} />
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10">
          <p className="text-center text-xs leading-relaxed text-white/40">
            *Demo price, final on-road price on call. Prices shown here are indicative and for this demo only.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
