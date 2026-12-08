import { stats } from "@/data/content";
import Reveal from "./ui/Reveal";

export default function Stats() {
  return (
    <section aria-label="Key results" className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.08} className="glass p-4 sm:p-6">
          <div className="text-3xl font-bold text-peach sm:text-4xl">{s.value}</div>
          <div className="mt-1 text-sm text-ink-2">{s.label}</div>
        </Reveal>
      ))}
    </section>
  );
}
