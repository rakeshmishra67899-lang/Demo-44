import { useEffect, useState } from "react";
import { MSG, NAV, waLink } from "../lib/site";
import { IconArrowUpRight, IconClose, IconMenu, IconWhatsApp } from "./icons";
import { HEADER_LOGO_H, HEADER_LOGO_SRC, HEADER_LOGO_W } from "./Logo";

export type Filter = "all" | "scooter" | "bike";

interface HeaderProps {
  visible: boolean;
  onNavigate: (id: string, filter?: Filter) => void;
  onMenuToggle: (open: boolean) => void;
}

export default function Header({ visible, onNavigate, onMenuToggle }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = (next: boolean) => {
    setOpen(next);
    onMenuToggle(next);
  };

  const go = (e: React.MouseEvent, id: string, filter?: Filter) => {
    e.preventDefault();
    if (open) toggle(false);
    // let the menu close before scrolling
    window.setTimeout(() => onNavigate(id, filter), open ? 350 : 0);
  };

  const bookHref = waLink(MSG.testRide);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[900] transition-all duration-700 ${
          visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
        } ${scrolled ? "border-b border-white/10 bg-black/70 py-3 backdrop-blur-xl" : "border-b border-transparent py-5"}`}
      >
        <div className="mx-auto flex max-w-[1500px] items-center justify-between px-5 md:px-10">
          <a
            href="#home"
            onClick={(e) => go(e, "home")}
            className="group flex min-w-0 shrink items-center"
            aria-label="Shukla Honda Prayagraj home"
          >
            <img
              src={HEADER_LOGO_SRC}
              width={HEADER_LOGO_W}
              height={HEADER_LOGO_H}
              alt="Shukla Honda Prayagraj"
              fetchPriority="high"
              decoding="async"
              draggable={false}
              className="block h-9 w-auto max-w-full object-contain object-left transition-transform duration-500 [transition-timing-function:cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03] md:h-11"
            />
          </a>

          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
            {NAV.map((n) => (
              <a
                key={n.label}
                href={`#${n.id}`}
                onClick={(e) => go(e, n.id, n.filter)}
                className="group relative py-2 text-[0.82rem] font-semibold uppercase tracking-[0.18em] text-white/75 transition-colors hover:text-white"
              >
                {n.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 bg-honda transition-transform duration-500 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-3">
            <a href={bookHref} target="_blank" rel="noopener noreferrer" className="btn btn-red hidden !px-5 !py-3 text-sm sm:inline-flex">
              Book Test Ride <IconArrowUpRight className="text-base" />
            </a>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => toggle(!open)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/5 text-2xl backdrop-blur lg:hidden"
            >
              {open ? <IconClose /> : <IconMenu />}
            </button>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      <div
        className={`fixed inset-0 z-[880] flex flex-col justify-between bg-[#050505] px-6 pb-10 pt-28 transition-[clip-path,opacity] duration-700 [transition-timing-function:cubic-bezier(.16,1,.3,1)] lg:hidden ${
          open ? "pointer-events-auto opacity-100 [clip-path:circle(150%_at_90%_5%)]" : "pointer-events-none opacity-0 [clip-path:circle(0%_at_90%_5%)]"
        }`}
        aria-hidden={!open}
      >
        <div className="absolute inset-0 bg-[radial-gradient(60%_40%_at_80%_0%,rgba(228,0,43,0.25),transparent_70%)]" />
        <nav className="relative flex flex-col gap-1" aria-label="Mobile">
          {NAV.map((n, i) => (
            <a
              key={n.label}
              href={`#${n.id}`}
              onClick={(e) => go(e, n.id, n.filter)}
              className="flex items-baseline gap-4 border-b border-white/10 py-3 font-display text-[3.2rem] font-bold uppercase leading-none transition-colors active:text-honda"
              style={{ transitionDelay: open ? `${i * 60}ms` : "0ms" }}
            >
              <span className="text-sm font-semibold tracking-widest text-honda">0{i + 1}</span>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="relative space-y-3">
          <a href={bookHref} target="_blank" rel="noopener noreferrer" className="btn btn-red w-full">
            <IconWhatsApp className="text-xl" /> Book Test Ride
          </a>
          <p className="text-center text-xs uppercase tracking-[0.3em] text-white/40">Stanley Road, Prayagraj</p>
        </div>
      </div>
    </>
  );
}
