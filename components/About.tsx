import { highlights, profile } from "@/data/content";
import Reveal from "./ui/Reveal";

export default function About() {
  return (
    <section id="about" className="flex flex-wrap gap-10">
      <Reveal className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
        <span className="eyebrow">About</span>
        <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[44px]">
          Full testing lifecycle, from plan to RCA.
        </h2>
        <p className="text-base leading-relaxed text-ink-2 sm:text-[17px]">{profile.summary}</p>
      </Reveal>
      <div className="grid min-w-0 flex-[1_1_480px] grid-cols-1 gap-3.5 sm:grid-cols-2">
        {highlights.map((h, i) => (
          <Reveal key={h.title} delay={i * 0.05} className="glass p-5 transition-colors hover:border-orange/40">
            <div className="font-semibold">{h.title}</div>
            <div className="mt-1 text-sm text-ink-3">{h.text}</div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
