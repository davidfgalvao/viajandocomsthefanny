import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import { Reveal } from "./Reveal";

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (inView) mv.set(to);
  }, [inView, mv, to]);

  useEffect(() => {
    const unsub = spring.on("change", (v) => {
      if (ref.current) ref.current.textContent = `${Math.round(v)}${suffix}`;
    });
    return unsub;
  }, [spring, suffix]);

  return (
    <span ref={ref} className="tabular-nums">
      0{suffix}
    </span>
  );
}

const ITEMS = [
  { value: 500, suffix: "+", label: "Viajantes atendidos" },
  { value: 40, suffix: "+", label: "Roteiros organizados" },
  { value: 100, suffix: "%", label: "Atendimento humano" },
  { value: 2027, suffix: "", label: "Novo calendário a caminho" },
];

export function Metrics() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <Reveal>
        <p className="mb-2 text-xs font-bold tracking-[0.18em] text-cyan-700 uppercase">Prova social</p>
        <h2 className="mb-8 max-w-xl text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl">
          Experiências que geram confiança
        </h2>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map((item, i) => (
          <Reveal key={item.label} delay={i * 0.06}>
            <motion.div className="glass rounded-3xl p-6">
              <p className="bg-gradient-to-r from-violet-700 via-fuchsia-600 to-cyan-600 bg-clip-text text-4xl font-extrabold tracking-tight text-transparent">
                <Counter to={item.value} suffix={item.suffix} />
              </p>
              <p className="mt-2 text-sm font-medium text-zinc-600">{item.label}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
