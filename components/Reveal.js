"use client";
import { useEffect, useRef } from "react";
import Link from "next/link";

// Серверные страницы не могут передать компонент пропсом, поэтому Link выбирается строкой as="link".
const TAGS = { link: Link };

// Lightweight scroll-reveal via IntersectionObserver (no scroll listeners).
export default function Reveal({ children, as = "div", className = "", delay = 0, ...rest }) {
  const Tag = TAGS[as] ?? as;
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("in");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            if (delay) e.target.style.transitionDelay = `${delay}ms`;
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [delay]);

  return (
    <Tag ref={ref} className={`reveal ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
