import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";

function useInViewClass<T extends HTMLElement>(threshold = 0.14) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return ref;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
  style?: CSSProperties;
}

/** Fade + rise on enter */
export default function Reveal({ children, className = "", delay = 0, as, style }: RevealProps) {
  const Tag: ElementType = as ?? "div";
  const ref = useInViewClass<HTMLElement>();
  return (
    <Tag ref={ref} className={`rv ${className}`} style={{ "--d": `${delay}s`, ...style } as CSSProperties}>
      {children}
    </Tag>
  );
}

interface MaskTextProps {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  as?: ElementType;
}

/** Headline where each line slides up from behind a mask */
export function MaskText({ lines, className = "", delay = 0, as }: MaskTextProps) {
  const Tag: ElementType = as ?? "div";
  const ref = useInViewClass<HTMLElement>(0.2);
  return (
    <Tag ref={ref} className={`mask ${className}`}>
      {lines.map((line, i) => (
        <span key={i} className="mask-line">
          <span style={{ "--d": `${delay + i * 0.11}s` } as CSSProperties}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
