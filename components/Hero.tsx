"use client";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/data/content";
import OrbitTools from "./OrbitTools";
import HeroTerminal from "./HeroTerminal";
import { GithubIcon, LinkedinIcon } from "./ui/Icons";

export default function Hero() {
  const reduce = useReducedMotion();
  const fade = (d: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d } };

  return (
    <section id="top" className="flex flex-wrap items-center gap-12 pt-6 md:min-h-[calc(100dvh-80px)] md:pt-0">
      <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-5">
        <motion.span
          {...fade(0)}
          className="glass inline-flex items-center gap-2 self-start !rounded-full px-3.5 py-2 text-sm text-ink-2"
        >
          <span className="h-2 w-2 rounded-full bg-peach shadow-[0_0_10px_var(--color-peach)]" />
          {profile.role}
        </motion.span>
        <motion.p {...fade(0.1)} className="text-xl text-ink-3 sm:text-2xl">
          Hi, I&apos;m {profile.name}
        </motion.p>
        <motion.h1
          {...fade(0.2)}
          className="text-[44px] font-bold leading-[1.02] tracking-tight sm:text-6xl lg:text-[76px]"
        >
          {profile.headline[0]}
          <br />
          <span className="text-gradient">{profile.headline[1]}</span>
        </motion.h1>
        <motion.p {...fade(0.3)} className="max-w-[540px] text-base leading-relaxed text-ink-2 sm:text-lg">
          {profile.intro}
        </motion.p>
        <motion.div {...fade(0.4)} className="flex flex-wrap items-center gap-3">
          <a href="#projects" className="btn-primary">Explore my work</a>
          <a href={profile.resume} download className="btn-ghost">Download resume</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
            className="glass flex h-12 w-12 items-center justify-center !rounded-xl hover:text-peach">
            <LinkedinIcon />
          </a>
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"
            className="glass flex h-12 w-12 items-center justify-center !rounded-xl hover:text-peach">
            <GithubIcon />
          </a>
        </motion.div>
      </div>

      <div className="relative flex min-w-0 flex-[1_1_420px] flex-col items-center gap-6">
        <OrbitTools />
        <div className="w-full md:absolute md:-bottom-20 md:-right-4 md:w-auto">
          <HeroTerminal />
        </div>
      </div>
    </section>
  );
}
