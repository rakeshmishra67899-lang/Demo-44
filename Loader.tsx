import { useEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import showroom from "../assets/showroom.webp";
import heroBike from "../assets/exploded.webp";
import hornet from "../assets/hornet.webp";

function preload(src: string) {
  return new Promise<void>((resolve) => {
    const img = new Image();
    img.onload = () => {
      if (img.decode) img.decode().then(() => resolve(), () => resolve());
      else resolve();
    };
    img.onerror = () => resolve();
    img.src = src;
  });
}

interface LoaderProps {
  onReveal: () => void;
}

export default function Loader({ onReveal }: LoaderProps) {
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const state = { p: 0 };
    let cancelled = false;
    const render = () => {
      if (bar.current) bar.current.style.transform = `scaleX(${state.p})`;
      if (count.current) count.current.textContent = String(Math.round(state.p * 100)).padStart(3, "0");
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      gsap.set(".ld-word span", { yPercent: 110 });
      gsap.set(".ld-fade", { opacity: 0, y: 14 });

      tl.to(".ld-word span", { yPercent: 0, duration: 1, ease: "expo.out", stagger: 0.08 }, 0.1)
        .to(".ld-fade", { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.1 }, 0.35);

      // fake-but-honest progress: eases to 85% while assets load, then completes
      const crawl = gsap.to(state, { p: 0.85, duration: 2.4, ease: "power2.out", onUpdate: render });

      const fonts = (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts?.ready ?? Promise.resolve();
      const assets = Promise.all([
        preload(showroom),
        preload(heroBike),
        preload(hornet),
        Promise.race([fonts, new Promise((r) => setTimeout(r, 2500))]),
      ]);
      const minTime = new Promise((r) => setTimeout(r, 1900));

      Promise.all([assets, minTime]).then(() => {
        if (cancelled) return;
        crawl.kill();
        gsap
          .timeline()
          .to(state, { p: 1, duration: 0.55, ease: "power2.inOut", onUpdate: render })
          .to(".ld-content", { opacity: 0, y: -30, duration: 0.55, ease: "power3.in" }, "+=0.15")
          .add(() => onReveal(), "-=0.1")
          .to(".ld-top", { yPercent: -100, duration: 1.15, ease: "expo.inOut" }, "<")
          .to(".ld-bottom", { yPercent: 100, duration: 1.15, ease: "expo.inOut" }, "<")
          .add(() => setGone(true));
      });
    }, root);

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, [onReveal]);

  if (gone) return null;

  return (
    <div ref={root} className="fixed inset-0 z-[10000] overflow-hidden" role="status" aria-label="Loading Shukla Honda Prayagraj">
      <div className="ld-top absolute inset-x-0 top-0 h-1/2 bg-[#050505]" />
      <div className="ld-bottom absolute inset-x-0 bottom-0 h-1/2 bg-[#050505]" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_50%,rgba(228,0,43,0.16),transparent_70%)]" />

      <div className="ld-content relative flex h-full flex-col items-center justify-center px-6 text-center">
        <p className="ld-fade mb-5 text-[0.7rem] font-semibold uppercase tracking-[0.5em] text-white/50">Authorised Honda Two-Wheelers</p>
        <h1 className="font-display font-bold uppercase leading-[0.88] tracking-tight">
          <span className="ld-word block overflow-hidden pb-1">
            <span className="block text-[clamp(3.6rem,15vw,9rem)] text-white">Shukla</span>
          </span>
          <span className="ld-word block overflow-hidden pb-1">
            <span className="block text-[clamp(3.6rem,15vw,9rem)] text-honda">Honda</span>
          </span>
        </h1>
        <p className="ld-fade mt-4 font-display text-lg font-semibold uppercase tracking-[0.55em] text-white/70 sm:text-2xl">Prayagraj</p>

        <div className="ld-fade mt-12 w-[min(78vw,420px)]">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
            <div
              ref={bar}
              className="h-full origin-left rounded-full bg-honda shadow-[0_0_18px_3px_rgba(228,0,43,0.8)]"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <div className="mt-3 flex justify-between text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-white/45">
            <span>Starting engine</span>
            <span ref={count}>000</span>
          </div>
        </div>
      </div>
    </div>
  );
}
