import { certification, education } from "@/data/content";
import Reveal from "./ui/Reveal";

export default function Education() {
  return (
    <section aria-label="Education and certification" className="grid grid-cols-1 gap-5 md:grid-cols-2">
      <Reveal className="glass p-7">
        <span className="eyebrow">Education</span>
        <h3 className="mt-3 text-xl font-semibold">{education.degree}</h3>
        <p className="mt-1.5 text-ink-2">
          {education.school} · {education.period} · {education.grade}
        </p>
      </Reveal>
      <Reveal delay={0.08} className="glass p-7">
        <span className="eyebrow">Certification</span>
        <h3 className="mt-3 text-xl font-semibold">{certification.name}</h3>
        <p className="mt-1.5 text-ink-2">
          {certification.issuer} · {certification.period}
        </p>
        <a href={certification.link} className="mt-3 inline-block text-sm text-peach hover:underline">
          View certificate →
        </a>
      </Reveal>
    </section>
  );
}
