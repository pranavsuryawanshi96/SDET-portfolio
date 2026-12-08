"use client";
import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import SectionHeading from "./ui/SectionHeading";

// Simulated CI run. One number (progress 0→100) drives every part of the dashboard.
// All results are demo data and are labelled as such on the page.

const TOTAL = 24;

type Line = {
  text: string;
  tone: "cmd" | "info" | "pass" | "fail" | "link";
  at: number;
};
const LOG: Line[] = [
  { text: "$ gh workflow run regression.yml", tone: "cmd", at: 1 },
  { text: "[build] npm ci && npm run build ... ok", tone: "info", at: 8 },
  {
    text: "[playwright] Running: cart.spec.ts (6 tests)",
    tone: "info",
    at: 25,
  },
  { text: "  ✓ adds item to cart (412ms)", tone: "pass", at: 35 },
  {
    text: "[playwright] Running 18 tests using 4 workers",
    tone: "info",
    at: 45,
  },
  {
    text: "  ✗ checkout › payment step (flaky, retry 1)",
    tone: "fail",
    at: 60,
  },
  { text: "  ✓ checkout › payment step (retry passed)", tone: "pass", at: 85 },
  { text: "[report] Allure report published", tone: "link", at: 92 },
  { text: "[deploy] release gate: all checks passed", tone: "pass", at: 100 },
];

const toneClass: Record<Line["tone"], string> = {
  cmd: "text-ink",
  info: "text-ink-3",
  pass: "text-pass",
  fail: "text-fail",
  link: "text-peach",
};

const STAGES = [
  { name: "Build", from: 1, to: 20 },
  { name: "Test", from: 20, to: 85 },
  { name: "Report", from: 85, to: 95 },
  { name: "Deploy", from: 95, to: 100 },
];

export default function QALab() {
  const [pct, setPct] = useState(0);
  const [running, setRunning] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearInterval(timer.current);
    },
    [],
  );

  const run = () => {
    if (running) return;
    if (timer.current) clearInterval(timer.current);
    setPct(0);
    setRunning(true);
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      setPct(100);
      setRunning(false);
      return;
    }
    timer.current = setInterval(() => {
      setPct((p) => {
        const next = Math.min(100, p + 4);
        if (next >= 100 && timer.current) {
          clearInterval(timer.current);
          timer.current = null;
          setRunning(false);
        }
        return next;
      });
    }, 160);
  };

  const done = Math.round((TOTAL * pct) / 100);
  const failed = pct >= 60 && pct < 85 ? 1 : 0;
  const passed = Math.max(0, done - failed);
  const pending = TOTAL - done;
  const lines = LOG.filter((l) => pct >= l.at);

  const stageState = (from: number, to: number) =>
    pct >= to ? "passed" : pct >= from ? "running" : "queued";

  return (
    <section id="lab" className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          label="Interactive QA automation lab"
          title="Press run. Watch the pipeline."
        />
        <span className="rounded-full border border-pending/40 px-3 py-1.5 font-mono text-xs text-pending">
          DEMO DATA · simulated results
        </span>
      </div>

      <div className="glass flex flex-col gap-6 p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-3 sm:flex sm:gap-8">
            {[
              { k: "Passed", v: passed, c: "text-pass" },
              { k: "Failed", v: failed, c: "text-fail" },
              { k: "Pending", v: pending, c: "text-pending" },
              {
                k: "Duration",
                v: `${(pct * 0.42).toFixed(1)}s`,
                c: "text-ink",
              },
            ].map((s) => (
              <div key={s.k}>
                <dt className="font-mono text-xs uppercase text-ink-3">
                  {s.k}
                </dt>
                <dd
                  data-testid={`lab-${s.k.toLowerCase()}`}
                  className={`text-3xl font-bold tabular-nums ${s.c}`}
                >
                  {s.v}
                </dd>
              </div>
            ))}
          </dl>
          <button
            type="button"
            onClick={run}
            disabled={running}
            className="btn-primary disabled:opacity-70"
          >
            {pct >= 100 ? <RotateCcw size={18} /> : <Play size={18} />}
            {running ? "Running…" : pct >= 100 ? "Run again" : "Run tests"}
          </button>
        </div>

        <div
          role="progressbar"
          aria-label="Test run progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
          className="h-2.5 overflow-hidden rounded-full bg-white/[0.06]"
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-orange to-pink transition-[width] duration-150"
            style={{ width: `${pct}%` }}
          />
        </div>

        <ol
          className="flex flex-wrap items-stretch gap-2.5"
          aria-label="CI pipeline"
        >
          {STAGES.map((s, i) => {
            const st = stageState(s.from, s.to);
            const cls =
              st === "passed"
                ? "border-pass/60 text-pass"
                : st === "running"
                  ? "border-peach/70 text-peach shadow-[0_0_20px_rgba(253,186,116,0.25)]"
                  : "border-orange/15 text-ink";
            return (
              <li
                key={s.name}
                className="flex flex-[1_1_120px] items-center gap-2.5"
              >
                <div
                  className={`flex-1 rounded-2xl border bg-white/[0.03] p-3.5 text-center transition-all ${cls}`}
                >
                  <div className="font-semibold">{s.name}</div>
                  <div className="mt-1 font-mono text-[11px] text-ink-3">
                    {st === "running" ? "running…" : st}
                  </div>
                </div>
                {i < STAGES.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="hidden text-orange sm:inline"
                  >
                    →
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <div
          data-testid="lab-terminal"
          aria-live="polite"
          className="min-h-[240px] rounded-2xl border border-orange/15 bg-terminal p-4 font-mono text-[12.5px] leading-[1.85] sm:text-[13.5px]"
        >
          {pct === 0 ? (
            <div className="text-ink-3">$ waiting… press Run tests</div>
          ) : (
            lines.map((l) => (
              <div key={l.text} className={toneClass[l.tone]}>
                {l.text}
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
