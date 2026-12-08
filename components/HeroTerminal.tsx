"use client";
import { useEffect, useState } from "react";
import { heroTerminal } from "@/data/content";

export default function HeroTerminal() {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(heroTerminal.length + 1);
      return;
    }
    const id = setInterval(() => {
      setShown((n) => {
        if (n > heroTerminal.length) {
          clearInterval(id);
          return n;
        }
        return n + 1;
      });
    }, 550);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      data-testid="hero-terminal"
      className="w-full max-w-[340px] overflow-hidden rounded-2xl border border-orange/20 bg-terminal/95 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
    >
      <div className="flex items-center gap-1.5 border-b border-orange/15 px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-fail" />
        <span className="h-2.5 w-2.5 rounded-full bg-pending" />
        <span className="h-2.5 w-2.5 rounded-full bg-pass" />
        <span className="ml-2 font-mono text-xs text-ink-3">~/quality — zsh</span>
      </div>
      <div className="min-h-[150px] px-4 py-3 font-mono text-[12.5px] leading-[1.8] text-ink-2" aria-live="polite">
        <div>
          ❯ <span className="text-ink">npx playwright test</span>
        </div>
        {heroTerminal.slice(0, shown).map((line) => (
          <div key={line}>
            <span className="text-pass">✓</span> {line}
          </div>
        ))}
        {shown > heroTerminal.length && (
          <div className="text-pass">
            {heroTerminal.length} passed <span className="text-ink-3">· all checks passed</span>
          </div>
        )}
      </div>
    </div>
  );
}
