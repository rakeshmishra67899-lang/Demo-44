const ITEMS = ["Easy EMI Available", "Genuine Honda Parts", "Free First Service", "Test Ride Available", "Exchange Offer"];

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden}>
      {ITEMS.map((t) => (
        <li key={t} className="flex items-center">
          <span className="px-7 font-display text-[1.7rem] font-bold uppercase leading-none tracking-wide text-white md:px-10 md:text-4xl">{t}</span>
          <svg viewBox="0 0 40 24" className="h-4 w-7 shrink-0 text-black/80 md:h-5 md:w-9" fill="currentColor" aria-hidden>
            <path d="M0 24 14 0h8L8 24zM16 24 30 0h8L24 24z" />
          </svg>
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    <div className="marquee relative z-10 overflow-hidden border-y border-black/30 bg-honda py-4 md:py-5" aria-label="Highlights">
      <div className="marquee-track">
        <Row />
        <Row hidden />
        <Row hidden />
        <Row hidden />
      </div>
    </div>
  );
}
