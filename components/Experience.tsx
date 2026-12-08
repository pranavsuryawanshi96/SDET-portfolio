import { experience } from "@/data/content";
import Reveal from "./ui/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="flex flex-col gap-8">
      <Reveal className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <span className="eyebrow">Experience</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl md:text-[44px]">{experience.role}</h2>
          <p className="mt-2 text-ink-3">
            {experience.company} · {experience.location} · {experience.period}
          </p>
        </div>
        <div className="glass !border-peach/50 px-5 py-4 shadow-[0_0_30px_rgba(253,186,116,0.2)]">
          <span className="text-3xl font-bold text-peach">−40%</span>
          <span className="ml-2.5 text-sm text-ink-2">test execution time</span>
        </div>
      </Reveal>

      <ol className="max-w-[900px]">
        {experience.items.map((item, i) => {
          const dot = item.highlight ? "bg-peach shadow-[0_0_14px_var(--color-peach)]" : "bg-pink shadow-[0_0_14px_var(--color-pink)]";
          return (
            <li key={item.title} className="flex gap-4 sm:gap-5">
              <div className="flex flex-col items-center pt-6" aria-hidden="true">
                <span className={`h-3.5 w-3.5 shrink-0 rounded-full ${dot}`} />
                {i < experience.items.length - 1 && <span className="w-0.5 flex-1 bg-orange/20" />}
              </div>
              <Reveal delay={0.05} className="glass mb-4 flex-1 px-5 py-5">
                <div className="font-mono text-xs uppercase tracking-wider text-ink-3">{item.tag}</div>
                <h3 className="mt-1.5 text-lg font-semibold">{item.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-2">{item.text}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
