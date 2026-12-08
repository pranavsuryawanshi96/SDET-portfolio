import Reveal from "./Reveal";

export default function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <Reveal className="flex flex-col gap-3">
      <span className="eyebrow">{label}</span>
      <h2 className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-[44px]">{title}</h2>
    </Reveal>
  );
}
