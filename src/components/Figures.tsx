"use client";

import { useEffect, useRef, useState } from "react";
import { figures } from "@/lib/demo";

export default function Figures() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(1);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1400, 1);
        setP(1 - (1 - t) ** 3);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} className="py-16 text-center">
      <dl className="grid gap-8 sm:grid-cols-3">
        {figures.map((f) => (
          <div key={f.label} className="flex flex-col-reverse">
            <dt className="text-dim">{f.label}</dt>
            <dd className="text-5xl lg:text-6xl font-bold tracking-tight">{typeof f.value === "string" ? f.value : Math.round(f.value * p).toLocaleString("en-NG")}{f.suffix}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
