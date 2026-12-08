"use client";
import { useState } from "react";
import { Mail, Download } from "lucide-react";
import { profile } from "@/data/content";
import { GithubIcon, LinkedinIcon } from "./ui/Icons";
import Reveal from "./ui/Reveal";

type Errors = Partial<Record<"name" | "email" | "message", string>>;
const FORMSPREE_ID = process.env.NEXT_PUBLIC_FORMSPREE_ID;

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "mailto" | "error">(
    "idle",
  );

  const validate = (d: FormData): Errors => {
    const e: Errors = {};
    const name = String(d.get("name") || "").trim();
    const email = String(d.get("email") || "").trim();
    const message = String(d.get("message") || "").trim();
    if (!name) e.name = "Please enter your name.";
    if (!email) e.email = "Please enter your email.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Please enter a valid email address.";
    if (message.length < 10)
      e.message = "Message should be at least 10 characters.";
    return e;
  };

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const form = ev.currentTarget;
    const data = new FormData(form);
    const e = validate(data);
    setErrors(e);
    if (Object.keys(e).length) return;

    if (!FORMSPREE_ID) {
      const body = `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`;
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Portfolio enquiry")}&body=${encodeURIComponent(body)}`;
      setStatus("mailto");
      return;
    }
    setStatus("sending");
    try {
      data.append("_subject", `Portfolio enquiry from ${data.get("name")}`);
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
        return;
      }
      // Show Formspree's own field errors (e.g. invalid email) next to the right input
      const json = await res.json().catch(() => null);
      const fieldErrors: Errors = {};
      for (const err of json?.errors ?? []) {
        if (err.field === "name" || err.field === "email" || err.field === "message") {
          fieldErrors[err.field as keyof Errors] = err.message;
        }
      }
      if (Object.keys(fieldErrors).length) {
        setErrors(fieldErrors);
        setStatus("idle");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  const field =
    "w-full rounded-xl border border-orange/20 bg-white/[0.04] px-3.5 py-3 text-[15px] text-ink placeholder:text-ink-3/70 focus:border-peach focus:outline-none";

  return (
    <section id="contact" className="flex flex-wrap gap-10 pb-24">
      <Reveal className="flex min-w-0 flex-[1_1_400px] flex-col gap-5">
        <span className="eyebrow">Contact</span>
        <h2 className="text-4xl font-bold leading-[1.05] tracking-tight md:text-5xl">
          Let&apos;s Build Quality Software Together.
        </h2>
        <ul className="flex flex-col gap-3 text-ink-2">
          <li>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2.5 hover:text-peach"
            >
              <Mail size={18} /> {profile.email}
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 hover:text-peach"
            >
              <LinkedinIcon size={18} /> linkedin.com/in/pranav-suryawanshi96
            </a>
          </li>
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 hover:text-peach"
            >
              <GithubIcon size={18} /> github.com/pranavsuryawanshi96
            </a>
          </li>
        </ul>
        <a href={profile.resume} download className="btn-ghost self-start">
          <Download size={18} /> Download CV
        </a>
      </Reveal>

      <Reveal delay={0.1} className="min-w-0 flex-[1_1_460px]">
        <form
          noValidate
          onSubmit={onSubmit}
          className="glass flex flex-col gap-4 p-6 sm:p-7"
          aria-label="Contact form"
        >
          {(["name", "email", "message"] as const).map((f) => (
            <div key={f} className="flex flex-col gap-1.5">
              <label
                htmlFor={`c-${f}`}
                className="text-sm capitalize text-ink-3"
              >
                {f}
              </label>
              {f === "message" ? (
                <textarea
                  id={`c-${f}`}
                  name={f}
                  rows={5}
                  className={`${field} resize-y`}
                  placeholder="Tell me about the role"
                  aria-invalid={!!errors[f]}
                  aria-describedby={errors[f] ? `e-${f}` : undefined}
                />
              ) : (
                <input
                  id={`c-${f}`}
                  name={f}
                  type={f === "email" ? "email" : "text"}
                  className={field}
                  placeholder={f === "email" ? "you@company.com" : "Your name"}
                  autoComplete={f}
                  aria-invalid={!!errors[f]}
                  aria-describedby={errors[f] ? `e-${f}` : undefined}
                />
              )}
              {errors[f] && (
                <p id={`e-${f}`} role="alert" className="text-sm text-fail">
                  {errors[f]}
                </p>
              )}
            </div>
          ))}
          <button
            type="submit"
            disabled={status === "sending"}
            className="btn-primary mt-1 disabled:opacity-70"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          {status === "sent" && (
            <p role="status" className="text-sm text-pass">
              Thanks! I&apos;ll get back to you soon.
            </p>
          )}
          {status === "mailto" && (
            <p role="status" className="text-sm text-ink-2">
              Your email app should open with this message. If nothing opened, email me at{" "}
              <a href={`mailto:${profile.email}`} className="text-peach underline">{profile.email}</a>.
            </p>
          )}
          {status === "error" && (
            <p role="alert" className="text-sm text-fail">
              Something went wrong. Please email me directly.
            </p>
          )}
        </form>
      </Reveal>
    </section>
  );
}
