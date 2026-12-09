"use client";
import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#about");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = navLinks
      .map((l) => document.querySelector(l.href))
      .filter((s): s is Element => !!s);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`));
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-orange/15 bg-bg/80 backdrop-blur-md" : ""
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label={`${profile.name}, back to top`}>
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange to-pink font-bold text-white">
            {profile.initials}
          </span>
          <span className="hidden font-semibold tracking-[0.08em] sm:inline">PRANAV SURYAWANSHI</span>
        </a>

        <ul className="glass hidden items-center gap-1 rounded-full p-1.5 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? "true" : undefined}
                className={`block rounded-full px-4 py-2.5 text-[15px] transition-colors ${
                  active === l.href ? "bg-white/10 text-ink" : "text-ink-2 hover:text-ink"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a href={profile.resume} download className="btn-ghost hidden !min-h-11 !px-4 sm:inline-flex">
            <Download size={16} /> Download CV
          </a>
          <a href="#contact" className="btn-primary hidden !min-h-11 sm:inline-flex">
            Contact ↗
          </a>
          <button
            type="button"
            className="glass flex h-11 w-11 items-center justify-center !rounded-xl lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="border-t border-orange/15 bg-bg/95 backdrop-blur-md lg:hidden">
          <ul className="mx-auto flex max-w-[1240px] flex-col px-5 py-3 sm:px-8">
            {[...navLinks, { label: "Contact", href: "#contact" }].map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3.5 text-lg text-ink-2 hover:bg-white/5 hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="mt-2 border-t border-orange/15 pt-3">
              <a
                href={profile.resume}
                download
                onClick={() => setOpen(false)}
                className="btn-ghost w-full"
              >
                <Download size={18} /> Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
