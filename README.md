<div align="center">

# 🧪 SDET Portfolio — Pranav Suryawanshi

**QA Automation Engineer (SDET) · Playwright · Cypress · Selenium · CI/CD**

*Engineering Quality. Automating Confidence.*

[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-animations-EC4899?logo=framer&logoColor=white)](https://www.framer.com/motion)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com)

[**🌐 Live Site**](#) · [**📄 Resume**](https://drive.google.com/file/d/142NuWljlOp1f9C8rIH_bgHTOGtlXfo3v/view) · [**💼 LinkedIn**](https://linkedin.com/in/pranav-suryawanshi96) · [**🐙 GitHub**](https://github.com/pranavsuryawanshi96)

</div>

![Portfolio preview](public/preview.png)

---

## 👋 About

A personal portfolio built the way I build test frameworks: modular, typed, and data-driven.
It showcases my work as a **QA Automation Engineer** across UI and API automation, CI/CD pipelines
and AI-assisted testing, with an interactive QA lab instead of a static list of skills.

## ✨ Highlights

| | Feature | What it does |
|---|---|---|
| 🛰️ | **Orbiting tool stack** | Playwright, Cypress, Selenium and more orbit a live “test runner” core |
| ⌨️ | **Typing terminal** | A hero terminal that “runs” `npx playwright test` |
| 🧪 | **Interactive QA Lab** | Press **Run tests** to watch a simulated CI run: pass/fail counters, a flaky retry, Build → Test → Report → Deploy *(demo data)* |
| 🗂️ | **Project showcase** | Real Allure report screenshot plus framework-themed code previews |
| 📬 | **Contact form** | Client-side validation with accessible errors, delivered via Formspree |
| 📄 | **Resume download** | Served from Google Drive through a `/resume` route with a clean file name |
| 📱 | **Fully responsive** | Laptop, tablet, iPhone and Android; respects reduced-motion settings |

## 🛠️ Tech Stack

| Layer | Tools |
|---|---|
| Framework | Next.js 16 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS 4, custom “Sunset” design tokens, Geist fonts |
| Motion | Framer Motion |
| Icons | Lucide React |
| Forms | Formspree |
| Hosting | Vercel |

## 📁 Project Structure

```text
├── app/
│   ├── layout.tsx         # fonts, metadata
│   ├── page.tsx           # composes all sections
│   ├── globals.css        # Sunset colour tokens & utilities
│   └── resume/route.ts    # serves the CV from Google Drive
├── components/            # one component per section (Hero, QALab, Projects, …)
│   └── ui/                # shared primitives (Reveal, SectionHeading, Icons)
├── data/
│   └── content.ts         # all site copy in one typed file
└── public/
    └── projects/          # project screenshots
```

## 🚀 Getting Started

```bash
git clone https://github.com/pranavsuryawanshi96/SDET-portfolio.git
cd SDET-portfolio
npm install
cp .env.example .env.local   # add your Formspree form ID
npm run dev
```

Open **http://localhost:3000**.

| Script | Purpose |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript check |

### Environment variables

| Name | Description |
|---|---|
| `NEXT_PUBLIC_FORMSPREE_ID` | Formspree form ID for the contact form |

## 🤝 Connect

<div align="center">

**Pranav Suryawanshi** · QA Automation Engineer (SDET) · Pune, India

[LinkedIn](https://linkedin.com/in/pranav-suryawanshi96) · [GitHub](https://github.com/pranavsuryawanshi96) · [Email](mailto:pranavsuryawanshi61@gmail.com)

⭐ If you like this portfolio, consider giving the repo a star!

</div>
