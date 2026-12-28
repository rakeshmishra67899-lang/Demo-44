import { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "./lib/gsap";
import Loader from "./components/Loader";
import Header, { type Filter } from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import RideJourney from "./components/RideJourney";
import Models from "./components/Models";
import Showcase from "./components/Showcase";
import Exploded from "./components/Exploded";
import Why from "./components/Why";
import Creators from "./components/Creators";
import TestRide from "./components/TestRide";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";

export default function App() {
  const [ready, setReady] = useState(false);
  const [filter, setFilter] = useState<Filter>("all");
  const lenis = useRef<Lenis | null>(null);
  const progress = useRef<HTMLDivElement>(null);

  // smooth scrolling, driven by GSAP's ticker so ScrollTrigger stays in sync
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);

    const instance = new Lenis({ duration: 1.1, smoothWheel: true, wheelMultiplier: 0.95 });
    instance.stop(); // locked until the loader lifts
    lenis.current = instance;

    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // top scroll progress line
    const bar = progress.current;
    const st = bar
      ? gsap.to(bar, { scaleX: 1, ease: "none", scrollTrigger: { start: 0, end: "max", scrub: 0.3 } })
      : null;

    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    (document as Document & { fonts?: { ready: Promise<unknown> } }).fonts?.ready.then(refresh);

    return () => {
      window.removeEventListener("load", refresh);
      st?.scrollTrigger?.kill();
      st?.kill();
      gsap.ticker.remove(tick);
      instance.destroy();
      lenis.current = null;
    };
  }, []);

  const onReveal = useCallback(() => {
    setReady(true);
    lenis.current?.start();
    // make sure every pin position is measured with the final layout
    window.setTimeout(() => ScrollTrigger.refresh(), 150);
  }, []);

  const scrollTo = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (id === "home") lenis.current?.scrollTo(0, { duration: 1.6 });
    else lenis.current?.scrollTo(el, { duration: 1.6, offset: id === "bikes" ? -10 : 0 });
  }, []);

  const onNavigate = useCallback(
    (id: string, f?: Filter) => {
      if (f) setFilter(f);
      else if (id === "bikes") setFilter("all");
      scrollTo(id);
    },
    [scrollTo],
  );

  const onMenuToggle = useCallback((open: boolean) => {
    if (open) lenis.current?.stop();
    else if (ready) lenis.current?.start();
  }, [ready]);

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050505] text-white">
      <Loader onReveal={onReveal} />

      <div className="pointer-events-none fixed inset-x-0 top-0 z-[960] h-[3px]">
        <div ref={progress} className="h-full origin-left scale-x-0 bg-honda shadow-[0_0_12px_2px_rgba(228,0,43,0.8)]" />
      </div>

      <Header visible={ready} onNavigate={onNavigate} onMenuToggle={onMenuToggle} />

      <main>
        <Hero ready={ready} />
        <Marquee />
        <RideJourney />
        <Models filter={filter} onFilter={setFilter} />
        <Showcase />
        <Exploded />
        <Why />
        <Creators />
        <TestRide />
        <Contact />
      </main>

      <Footer onNavigate={(id) => onNavigate(id)} />
      <FloatingWhatsApp visible={ready} />
    </div>
  );
}
