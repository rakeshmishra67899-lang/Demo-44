import { useMemo, useState, type FormEvent } from "react";
import Reveal, { MaskText } from "./Reveal";
import { IconCalendar, IconCheck, IconWhatsApp } from "./icons";
import { MODELS, waLink } from "../lib/site";

interface Errors {
  name?: string;
  mobile?: string;
  model?: string;
  date?: string;
}

function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

export default function TestRide() {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [model, setModel] = useState("");
  const [date, setDate] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const today = useMemo(() => {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `${d.getFullYear()}-${mm}-${dd}`;
  }, []);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "Please enter your name";
    if (!/^[6-9]\d{9}$/.test(mobile.replace(/\s|-|\+91/g, ""))) next.mobile = "Enter a valid 10 digit mobile number";
    if (!model) next.model = "Please choose a model";
    if (!date) next.date = "Pick a preferred date";
    setErrors(next);
    if (Object.keys(next).length) return;

    const text = [
      "Hello Shukla Honda Prayagraj! I would like to book a test ride.",
      "",
      `Name: ${name.trim()}`,
      `Mobile: ${mobile.replace(/\s|-/g, "")}`,
      `Model: ${model}`,
      `Preferred date: ${formatDate(date)}`,
      "",
      "Please confirm the slot. Thank you!",
    ].join("\n");

    const url = waLink(text);
    const w = window.open(url, "_blank", "noopener,noreferrer");
    if (!w) window.location.href = url;
    setSent(true);
    window.setTimeout(() => setSent(false), 6000);
  };

  const err = (m?: string) => (m ? <p className="mt-1.5 text-xs font-medium text-[#ff6b81]">{m}</p> : null);

  return (
    <section id="test-ride" className="relative scroll-mt-16 overflow-hidden bg-[#08080a] px-5 py-24 md:px-10 md:py-36">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_85%_40%,rgba(228,0,43,0.18),transparent_70%)]" />
      <div className="relative mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div className="flex flex-col justify-center">
          <Reveal>
            <span className="kicker">Book A Test Ride</span>
          </Reveal>
          <MaskText
            as="h2"
            className="mt-5 font-display text-[clamp(3rem,8vw,7.5rem)] font-extrabold uppercase leading-[0.88] tracking-tight"
            lines={["Feel It Before", <span key="y" className="text-honda">You Buy It</span>]}
          />
          <Reveal delay={0.15}>
            <p className="mt-7 max-w-md text-base leading-relaxed text-white/65 md:text-lg">
              Choose your Honda, pick a day and send. Your details open straight in WhatsApp and our team confirms your slot.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <ul className="mt-8 space-y-3 text-sm text-white/75">
              {["No payment, no commitment", "Replies on WhatsApp, usually within minutes", "Showroom or doorstep test ride"].map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-honda text-sm">
                    <IconCheck />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <form
            onSubmit={submit}
            noValidate
            className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] p-6 shadow-[0_50px_100px_-40px_rgba(228,0,43,0.45)] backdrop-blur-xl sm:p-9"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-honda to-transparent" />
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="tr-name" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
                  Your name
                </label>
                <input id="tr-name" className="field" placeholder="e.g. Rahul Shukla" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
                {err(errors.name)}
              </div>
              <div>
                <label htmlFor="tr-mobile" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
                  Mobile number
                </label>
                <input
                  id="tr-mobile"
                  className="field"
                  type="tel"
                  inputMode="numeric"
                  autoComplete="tel-national"
                  placeholder="10 digit number"
                  maxLength={14}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value.replace(/[^\d\s+-]/g, ""))}
                />
                {err(errors.mobile)}
              </div>
              <div>
                <label htmlFor="tr-model" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
                  Select model
                </label>
                <select id="tr-model" className="field appearance-none bg-[length:1.1rem] bg-[right_1rem_center] bg-no-repeat pr-10" style={{ backgroundImage: "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%23e4002b' stroke-width='2.5' stroke-linecap='round'><path d='m6 9 6 6 6-6'/></svg>\")" }} value={model} onChange={(e) => setModel(e.target.value)}>
                  <option value="">Choose a model</option>
                  {MODELS.map((m) => (
                    <option key={m.id} value={m.name}>
                      {m.name}
                    </option>
                  ))}
                </select>
                {err(errors.model)}
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="tr-date" className="mb-2 block text-xs font-semibold uppercase tracking-[0.2em] text-white/55">
                  <IconCalendar className="mr-1.5 inline -translate-y-px text-sm" /> Preferred date
                </label>
                <input id="tr-date" className="field" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} />
                {err(errors.date)}
              </div>
            </div>

            <button type="submit" className="btn btn-red mt-7 w-full !py-4 text-base">
              <IconWhatsApp className="text-xl" /> Book Test Ride on WhatsApp
            </button>
            <p className={`mt-4 text-center text-xs transition-colors duration-500 ${sent ? "text-white" : "text-white/40"}`} role="status">
              {sent ? "Opening WhatsApp with your details..." : "We will open WhatsApp with your details pre-filled. Just press send."}
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
