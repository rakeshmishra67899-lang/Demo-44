import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "../lib/gsap";
import { MSG, PHONE_DISPLAY, PHONE_TEL, waLink } from "../lib/site";
import { IconPhone, IconWhatsApp } from "./icons";
import showroom from "../assets/showroom.webp";
import heroBike from "../assets/exploded.webp";

interface HeroProps {
  ready: boolean;
}

const mobile = () => window.matchMedia("(max-width: 767px)").matches;
/** scale that makes a layer at translateZ(z) look the same size as a flat one */
const comp = (P: number, z: number) => (P - z) / P;

const BACK_STREAKS = [
  { top: "24%", left: "-10%", w: "46vw", o: 0.55 },
  { top: "33%", left: "52%", w: "52vw", o: 0.4 },
  { top: "41%", left: "8%", w: "38vw", o: 0.7 },
  { top: "58%", left: "40%", w: "60vw", o: 0.5 },
  { top: "66%", left: "-18%", w: "54vw", o: 0.6 },
  { top: "74%", left: "62%", w: "40vw", o: 0.45 },
  { top: "82%", left: "20%", w: "50vw", o: 0.35 },
];
const FRONT_STREAKS = [
  { top: "47%", left: "30%", w: "70vw", o: 0.9, white: true },
  { top: "69%", left: "-30%", w: "80vw", o: 0.85, white: false },
  { top: "88%", left: "50%", w: "64vw", o: 0.7, white: true },
];

export default function Hero({ ready }: HeroProps) {
  const root = useRef<HTMLDivElement>(null);
  // resolved once: depth layers are tuned per device class
  const [small] = useState(mobile);

  /* ---- showroom depth (camera dollies through the glass) ---- */
  const BP = small ? 800 : 1100;
  const BZ: Record<"shell" | "inner" | "road" | "glass", number> = small
    ? { shell: -220, inner: -80, road: -180, glass: 90 }
    : { shell: -300, inner: -80, road: -180, glass: 90 };
  const B_DOLLY = small ? 560 : 800;

  /* ---- bike stage depth ---- */
  const P = small ? 900 : 1200;
  const Z = small
    ? { word: -540, back: -360, mid: -180, shadow: -80, bike: 30, front: 220 }
    : { word: -760, back: -520, mid: -260, shadow: -120, bike: 40, front: 320 };
  const layer = (z: number) => ({
    transform: `translateZ(${z}px) scale(${comp(P, z).toFixed(3)})`,
    transformStyle: "preserve-3d" as const,
  });

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const isSmall = window.matchMedia("(max-width: 767px)").matches;

      gsap.set(q(".hl-line > span"), { yPercent: 118 });
      gsap.set(q(".h-fade"), { opacity: 0, y: 26 });
      gsap.set(q(".h-bg"), { scale: 1.22 });
      gsap.set(q(".hl-beam"), { yPercent: -50, transformOrigin: "0% 50%" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: isSmall ? "+=230%" : "+=280%",
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      /* ---------- 1. camera pushes into the showroom glass ---------- */
      tl.fromTo(q(".h-bg"), { scale: 1.1 }, { scale: isSmall ? 1.9 : 1.7, duration: 0.6, ease: "power1.in" }, 0)
        // real dolly: near layers grow faster than far ones
        .fromTo(q(".h-bgscene"), { z: 0 }, { z: B_DOLLY, duration: 0.6, ease: "power2.in" }, 0)
        .to(q(".h-copy"), { yPercent: -16, autoAlpha: 0, duration: 0.22, ease: "power1.in" }, 0)
        .to(q(".h-hint"), { autoAlpha: 0, duration: 0.08 }, 0);

      if (!isSmall) {
        tl.to(q(".h-interior"), { opacity: 1, duration: 0.6 }, 0)
          .to(q(".h-road"), { opacity: 0.75, duration: 0.6 }, 0)
          .to(q(".h-mullions"), { opacity: 0, duration: 0.46 }, 0.06);
      }

      tl.fromTo(q(".h-sweep"), { xPercent: -130 }, { xPercent: 330, duration: 0.5, ease: "power1.inOut" }, 0.16)
        /* ---------- 2. flash through the glass ---------- */
        .to(q(".h-flash"), { opacity: 0.9, duration: 0.07 }, 0.42)
        .to(q(".h-flash"), { opacity: 0, duration: 0.16 }, 0.49)
        .to(q(".h-bg"), { autoAlpha: 0, duration: 0.12 }, 0.47)
        .fromTo(q(".h-stage"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 }, 0.42)
        /* ---------- 3. bike: camera orbits it in 3D ---------- */
        .fromTo(
          q(".h-scene"),
          { z: isSmall ? -480 : -620, rotateY: -14, rotateX: 6 },
          { z: isSmall ? 40 : 60, rotateY: 14, rotateX: -3, duration: 0.6, ease: "power2.out" },
          0.45,
        )
        .fromTo(q(".h-bike"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1 }, 0.45)
        .fromTo(
          q(".h-bike"),
          { scale: 0.55, rotateY: -26, yPercent: 6 },
          { scale: 1, rotateY: 14, yPercent: 0, duration: 0.6, ease: "power2.out" },
          0.45,
        )
        // contact shadow sweeps the opposite way to the turn
        .fromTo(
          q(".h-shadow-el"),
          { autoAlpha: 0, x: isSmall ? 120 : 180, scaleX: 0.85 },
          { autoAlpha: 1, x: isSmall ? -80 : -120, scaleX: 1.15, duration: 0.6 },
          0.45,
        )
        .fromTo(q(".h-word"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0.45)
        // streak planes sit at different depths, so they parallax at different rates
        .fromTo(q(".h-streaks-back"), { xPercent: 30 }, { xPercent: -30, duration: 0.62 }, 0.42)
        .fromTo(q(".h-streaks-front"), { xPercent: 70 }, { xPercent: -70, duration: 0.62 }, 0.42)
        .fromTo(q(".h-floor"), { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.5 }, 0.48)
        /* ---------- 4. headlight ---------- */
        .fromTo(q(".hl-glow"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.12 }, 0.66)
        .fromTo(q(".hl-beam"), { scaleX: 0, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: 0.2 }, 0.72)
        .fromTo(q(".h-caption"), { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 0.1 }, 0.9)
        .to({}, { duration: 0.02 });
    }, root);
    return () => ctx.revert();
  }, [B_DOLLY]);

  // Intro once the loader lifts
  useEffect(() => {
    if (!ready) return;
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      gsap
        .timeline({ defaults: { ease: "expo.out" } })
        .to(q(".h-bg"), { scale: 1.1, duration: 2.6, ease: "power3.out" }, 0)
        .to(q(".hl-line > span"), { yPercent: 0, duration: 1.4, stagger: 0.12 }, 0.15)
        .from(q(".h-badge"), { opacity: 0, y: 16, duration: 0.9, clearProps: "opacity,transform" }, 0.3)
        .to(q(".h-fade"), { opacity: 1, y: 0, duration: 1.1, stagger: 0.12 }, 0.5);
    }, root);
    return () => ctx.revert();
  }, [ready]);

  const glassMask =
    "radial-gradient(62% 44% at 50% 56%, #000 38%, rgba(0,0,0,0.5) 68%, transparent 100%)";

  return (
    <section id="home" aria-label="Shukla Honda Prayagraj">
      <div ref={root} className="relative h-[100svh] w-full overflow-hidden bg-black">
        {/* ============ LAYER 1 - night showroom, real depth ============ */}
        <div className="h-bg absolute inset-0 will-change-transform" style={{ transformOrigin: "51% 57%" }}>
          <div className="absolute inset-0" style={{ perspective: `${BP}px`, perspectiveOrigin: "51% 57%" }}>
            <div className="h-bgscene absolute inset-0 [transform-style:preserve-3d]">
              {/* building shell - farthest plane */}
              <div className="absolute inset-0" style={{ transform: `translateZ(${BZ.shell}px) scale(${comp(BP, BZ.shell).toFixed(3)})` }}>
                <img
                  src={showroom}
                  alt="Shukla Honda showroom at night with a glass front and Honda bikes inside"
                  className="h-full w-full object-cover"
                  fetchPriority="high"
                />
              </div>

              {/* interior seen through the glass - sits closer, so it rushes past the shell */}
              {!small && (
                <div
                  className="h-interior absolute inset-0 opacity-60"
                  style={{
                    transform: `translateZ(${BZ.inner}px) scale(${comp(BP, BZ.inner).toFixed(3)})`,
                    maskImage: glassMask,
                    WebkitMaskImage: glassMask,
                  }}
                >
                  <img src={showroom} alt="" aria-hidden className="h-full w-full object-cover brightness-[1.18] contrast-[1.05]" />
                </div>
              )}

              {/* wet ground reflection */}
              {!small && (
                <div
                  className="h-road absolute inset-x-0 bottom-0 top-[78%] overflow-hidden opacity-45"
                  style={{ transform: `translateZ(${BZ.road}px) scale(${comp(BP, BZ.road).toFixed(3)})` }}
                >
                  <img src={showroom} alt="" aria-hidden className="absolute inset-x-0 top-[-22%] h-full w-full -scale-y-100 object-cover blur-[3px]" />
                  <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent,rgba(5,5,5,0.85))]" />
                </div>
              )}
            </div>
          </div>

          {/* glass plane: reflections + mullions live in front of the facade */}
          {!small && (
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                transform: `translateZ(${BZ.glass}px) scale(${comp(BP, BZ.glass).toFixed(3)})`,
                maskImage: glassMask,
                WebkitMaskImage: glassMask,
                perspective: `${BP}px`,
                transformStyle: "preserve-3d",
              }}
            >
              <div
                className="h-mullions absolute inset-0 opacity-50"
                style={{
                  backgroundImage: "repeating-linear-gradient(90deg, rgba(255,255,255,0.16) 0 2px, transparent 2px 88px)",
                }}
              />
              <div
                className="h-sweep glass-float absolute -inset-y-10 left-0 w-[26%]"
                style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.26), rgba(255,120,140,0.16), transparent)" }}
              />
            </div>
          )}

          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,5,5,0.97)_0%,rgba(5,5,5,0.72)_30%,rgba(5,5,5,0.12)_62%,rgba(5,5,5,0.55)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_55%,transparent_40%,rgba(0,0,0,0.65)_100%)]" />
        </div>

        <div
          className="h-flash pointer-events-none absolute inset-0 z-[6] opacity-0"
          style={{ background: "radial-gradient(circle at 50% 55%, rgba(255,255,255,0.95), rgba(228,0,43,0.45) 40%, transparent 75%)" }}
        />

        {/* ============ LAYER 2 - bike stage, perspective scene ============ */}
        <div className="h-stage pointer-events-none absolute inset-0 z-10 invisible overflow-hidden bg-[#050505]">
          <div className="absolute inset-0 bg-[radial-gradient(70%_55%_at_50%_70%,rgba(228,0,43,0.34),transparent_70%),radial-gradient(50%_40%_at_50%_30%,rgba(255,255,255,0.06),transparent_70%)]" />

          <div className="h-cam absolute inset-0" style={{ perspective: `${P}px`, perspectiveOrigin: "50% 46%" }}>
            <div className="h-scene absolute inset-0 will-change-transform [transform-style:preserve-3d]">
              {/* far plane - giant outlined city name */}
              <div className="absolute inset-0" style={layer(Z.word)}>
                <div className="h-word invisible absolute inset-x-0 top-[14%] text-center font-display text-[21vw] font-extrabold uppercase leading-none tracking-tight text-outline md:top-[8%] md:text-[19vw]">
                  Prayagraj
                </div>
              </div>

              {/* back streak plane */}
              <div className="h-streaks-back absolute inset-0 will-change-transform" style={layer(Z.back)}>
                {BACK_STREAKS.map((s, i) => (
                  <i key={i} className="streak" style={{ top: s.top, left: s.left, width: s.w, opacity: s.o }} />
                ))}
              </div>

              {/* mid plane - floor glow */}
              <div className="absolute inset-0" style={layer(Z.mid)}>
                <div className="h-floor invisible absolute inset-x-0 bottom-[12%] mx-auto h-[26%] w-[86%] rounded-[50%] bg-[radial-gradient(closest-side,rgba(228,0,43,0.55),rgba(228,0,43,0.12)_55%,transparent_75%)] blur-[2px] md:bottom-[7%]" />
              </div>

              {/* contact shadow - counter-moves against the orbit */}
              <div className="absolute inset-0" style={layer(Z.shadow)}>
                <div className="absolute inset-0 flex items-center justify-center pt-8 md:pb-[7svh] md:pt-0">
                  <div className="relative w-[112vw] max-w-none md:w-[min(78vw,1120px)]">
                    <div className="h-shadow-el invisible absolute inset-x-[9%] bottom-[3%] h-[11%] rounded-[50%] bg-black/90 blur-2xl" />
                  </div>
                </div>
              </div>

              {/* the bike */}
              <div className="absolute inset-0" style={layer(Z.bike)}>
                <div className="absolute inset-0 flex items-center justify-center pt-8 md:pb-[7svh] md:pt-0">
                  <div className="h-bike invisible relative w-[112vw] max-w-none will-change-transform [transform-style:preserve-3d] md:w-[min(78vw,1120px)]">
                    <img
                      src={heroBike}
                      alt="Red Honda motorcycle"
                      className="block w-full select-none drop-shadow-[0_40px_50px_rgba(0,0,0,0.85)]"
                      width={1064}
                      height={594}
                    />
                    <div className="hl-glow invisible" style={{ left: "89.6%", top: "29%" }}>
                      <i />
                    </div>
                    <div className="hl-beam invisible" style={{ left: "90%", top: "29%" }} />
                  </div>
                </div>
              </div>

              {/* front streak plane - nearest, sweeps widest */}
              <div className="h-streaks-front absolute inset-0 will-change-transform max-md:hidden" style={layer(Z.front)}>
                {FRONT_STREAKS.map((s, i) => (
                  <i key={i} className={`streak ${s.white ? "streak-white" : ""}`} style={{ top: s.top, left: s.left, width: s.w, opacity: s.o }} />
                ))}
              </div>
            </div>
          </div>

          <div className="h-caption absolute inset-x-0 bottom-8 invisible px-5 md:bottom-12 md:px-12">
            <div className="mx-auto flex max-w-[1400px] items-end justify-between gap-6">
              <p className="max-w-xs font-display text-2xl font-semibold uppercase leading-none tracking-wide md:text-4xl">
                Meet the new family <span className="text-honda">on Stanley Road</span>
              </p>
              <p className="hidden text-xs font-semibold uppercase tracking-[0.3em] text-white/50 md:block">Keep scrolling</p>
            </div>
          </div>
        </div>

        {/* ============ COPY ============ */}
        <div className="h-copy absolute inset-x-0 bottom-0 z-20 flex flex-col justify-end px-5 pb-20 pt-24 md:px-12 md:pb-16 md:pt-28">
          <div className="mx-auto w-full max-w-[1400px]">
            <div className="h-badge mb-5 inline-flex items-center gap-3 rounded-full border border-white/20 bg-black/55 px-4 py-2 backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="ping-soft absolute inline-flex h-full w-full rounded-full bg-honda" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-honda" />
              </span>
              <span className="text-[0.7rem] font-semibold uppercase tracking-[0.3em]">Opening Soon</span>
            </div>

            <h1 className="h-title font-display font-extrabold uppercase leading-[0.9] tracking-tight">
              <span className="hl-line hline">
                <span>Prayagraj,</span>
              </span>
              <span className="hl-line hline">
                <span>
                  Your <span className="text-honda">Honda</span>
                </span>
              </span>
              <span className="hl-line hline">
                <span>Is Here</span>
              </span>
            </h1>

            <div className="mt-6 flex flex-col gap-7 md:mt-8 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <p className="h-fade text-base leading-relaxed text-white/75 md:text-lg">
                  Scooters and motorcycles, sales, service and genuine parts, now at Stanley Road
                </p>
                <div className="h-fade mt-6 flex flex-col gap-3 sm:flex-row">
                  <a href={waLink(MSG.testRide)} target="_blank" rel="noopener noreferrer" className="btn btn-red">
                    <IconWhatsApp className="text-xl" /> Book Test Ride on WhatsApp
                  </a>
                  <a href={`tel:${PHONE_TEL}`} className="btn btn-ghost">
                    <IconPhone className="text-lg" /> Call {PHONE_DISPLAY}
                  </a>
                </div>
              </div>
              <div className="h-fade hidden text-right text-[0.68rem] font-semibold uppercase leading-loose tracking-[0.3em] text-white/45 md:mr-24 md:block">
                25.4358° N, 81.8463° E<br />
                Stanley Road, Prayagraj
              </div>
            </div>
          </div>
        </div>

        {/* scroll hint */}
        <div className="h-hint pointer-events-none absolute bottom-6 right-5 z-20 hidden items-center gap-3 md:flex md:right-12 md:bottom-auto md:top-1/2 md:-translate-y-1/2 md:flex-col">
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.4em] text-white/50 [writing-mode:vertical-rl]">Scroll</span>
          <span className="relative block h-16 w-px overflow-hidden bg-white/15">
            <span className="scroll-line absolute inset-0 bg-honda" />
          </span>
        </div>
      </div>
    </section>
  );
}
