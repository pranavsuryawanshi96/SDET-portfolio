import { skills } from "@/data/content";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";

export default function Skills() {
  return (
    <section id="skills" className="flex flex-col gap-8">
      <SectionHeading label="Skill ecosystem" title="Tools I automate with." />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s, i) => (
          <Reveal key={s.group} delay={i * 0.06} className="glass group p-6 transition-colors hover:border-orange/40">
            <h3 className="text-lg font-semibold">{s.group}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {s.items.map((it) => (
                <li
                  key={it}
                  className="rounded-lg border border-orange/20 bg-white/[0.03] px-2.5 py-1.5 text-sm text-ink-2 transition-colors group-hover:border-orange/35"
                >
                  {it}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
