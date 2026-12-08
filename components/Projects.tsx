"use client";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/data/content";
import SectionHeading from "./ui/SectionHeading";
import { GithubIcon } from "./ui/Icons";
import ProjectArt from "./ProjectArt";

const glows = ["#F97316", "#EC4899", "#FDBA74", "#C9A89E"];

export default function Projects() {
  const reduce = useReducedMotion();
  return (
    <section id="projects" className="flex flex-col gap-8">
      <SectionHeading
        label="Featured projects"
        title="Frameworks I've built."
      />
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <motion.article
            key={p.title}
            data-testid="project-card"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            whileHover={reduce ? undefined : { y: -6 }}
            transition={{ duration: 0.45, delay: i * 0.06 }}
            className="glass group flex flex-col overflow-hidden transition-colors hover:border-orange/45"
          >
            {p.image ? (
              <div
                className="relative overflow-hidden border-b border-orange/15"
                style={{ height: 240, background: "#fff" }}
              >
                <Image
                  src={p.image}
                  alt={`${p.title} test report screenshot`}
                  fill
                  sizes="(min-width: 768px) 600px, 100vw"
                  style={{ objectFit: "cover", objectPosition: "left top" }}
                  className="object-cover object-left-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
            ) : (
              // No screenshot yet: show a code-style illustration (components/ProjectArt.tsx)
              <ProjectArt no={p.no} glow={glows[i]} />
            )}
            <div className="flex flex-1 flex-col gap-3 p-6">
              <span className="font-mono text-xs text-peach">{p.no}</span>
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <ul className="flex flex-wrap gap-1.5" aria-label="Technologies">
                {p.tags.map((t) => (
                  <li
                    key={t}
                    className="rounded-md bg-white/[0.05] px-2 py-1 font-mono text-[11px] text-ink-3"
                  >
                    {t}
                  </li>
                ))}
              </ul>
              <p className="text-[15px] leading-relaxed text-ink-2">
                {p.description}
              </p>
              <div className="mt-auto flex flex-wrap gap-2.5 pt-2">
                <a
                  href={p.live}
                  target={p.live === "#" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center rounded-xl bg-ink px-4 text-sm font-semibold text-bg hover:bg-peach"
                >
                  Site Link
                </a>
                <a
                  href={p.repo}
                  target={p.repo === "#" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="btn-ghost !min-h-11 !px-4 text-sm"
                >
                  <GithubIcon size={16} /> Source code
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
