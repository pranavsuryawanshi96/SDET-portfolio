export const placeholders = {
  manualRegressionCut: "[40–50]%",
  regressionCadence: "[every pull request / nightly]",
  aiTools: "[Claude / GitHub Copilot]",
};

export const profile = {
  name: "Pranav Suryawanshi",
  initials: "PS",
  role: "QA Automation Engineer | SDET",
  location: "Pune, India",
  email: "pranavsuryawanshi61@gmail.com",
  linkedin: "https://linkedin.com/in/pranav-suryawanshi96",
  github: "https://github.com/pranavsuryawanshi96",
  // CV is stored on Google Drive and served through app/resume/route.ts,
  // which downloads it as CV_SDET_Pranav_Suryawanshi.pdf.
  // To update the CV: Drive -> right-click file -> Manage versions -> Upload new version.
  resume: "/resume",
  resumeDriveId: "142NuWljlOp1f9C8rIH_bgHTOGtlXfo3v",
  resumeFileName: "CV_SDET_Pranav_Suryawanshi.pdf",
  headline: ["Full-stack QA Automation Engineer"],
  intro:
    "I build reliable automation frameworks, validate complex application workflows, and integrate quality engineering into modern CI/CD pipelines.",
  summary:
    "QA Automation Engineer skilled across the full testing lifecycle, from test planning to defect triaging and RCA. Builds UI and API automation frameworks with Cypress, Playwright (TypeScript) and Selenium (Java) in GitHub Actions CI/CD, cutting test execution time by 40%, and uses AI-assisted testing while validating AI output for accuracy.",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "QA Lab", href: "#lab" },
];

export const heroTerminal = [
  "owns the end-to-end QA lifecycle",
  "cuts test execution time by 40%",
  "validates REST APIs alongside UI",
  "runs regression in GitHub Actions",
];

export const orbitTools = [
  { short: "PW", name: "Playwright" },
  { short: "CY", name: "Cypress" },
  { short: "SE", name: "Selenium" },
  { short: "TS", name: "TypeScript" },
  { short: "JS", name: "JavaScript" },
  { short: "GH", name: "GitHub Actions" },
  { short: "PM", name: "Postman" },
];

export const stats = [
  { value: "40%", label: "faster test execution" },
  {
    value: placeholders.manualRegressionCut,
    label: "less manual regression effort",
  },
  { value: "3", label: "frameworks: Playwright, Cypress, Selenium" },
  { value: "CI/CD", label: `regression on ${placeholders.regressionCadence}` },
];

export const highlights = [
  {
    title: "Full testing lifecycle",
    text: "Planning to pre-production validation",
  },
  { title: "UI + API automation", text: "Playwright, Cypress, Postman" },
  { title: "Framework development", text: "POM, fixtures, custom commands" },
  { title: "Defect triage + RCA", text: "Logs, traces, Jira / JQL" },
  { title: "AI-assisted testing", text: "Design, debug, validate output" },
  { title: "CI/CD integration", text: "GitHub Actions, Allure reports" },
];

export const experience = {
  role: "Junior Software Engineer (SDET)",
  company: "ConceptVines Technology Solutions",
  location: "Chennai, India",
  period: "Jan 2025 – Present",
  items: [
    {
      tag: "Lifecycle",
      title: "End-to-end QA for client releases",
      text: "Transportation and health insurance domains: requirement analysis, test planning, test case design, execution, defect triaging and pre-production validation.",
    },
    {
      tag: "Frameworks",
      title:
        "Playwright (TypeScript) , Cypress (JavaScript) and Selenium (Java)",
      text: `Modular frameworks with Page Object Model, reusable utilities, custom commands and fixtures, cutting manual regression effort by ${placeholders.manualRegressionCut}.`,
    },
    {
      tag: "Speed",
      title: "Parallel runs + storageState session reuse",
      text: "Workers and sharding in GitHub Actions plus reused login sessions removed repeated UI logins and cut test execution time by 40%.",
      highlight: true,
    },
    {
      tag: "Stability",
      title: "Resilient locators for dynamic UI",
      text: "Replaced brittle selectors with resilient locators, reducing flaky failures across regression runs.",
    },
    {
      tag: "API + Data",
      title: "Postman REST validation + SQL checks",
      text: "Verified payloads, status codes and business rules alongside UI flows, and wrote SQL queries to validate backend data integrity.",
    },
    {
      tag: "CI/CD",
      title: "GitHub Actions pipelines",
      text: `Regression on ${placeholders.regressionCadence} with published reports for release decisions. Release-level functional, regression, smoke, exploratory and pre-UAT test plans.`,
    },
    {
      tag: "AI",
      title: "AI-assisted engineering",
      text: `Used ${placeholders.aiTools} with context-rich prompts to generate test scenarios, draft automation code and debug failures, reviewing all AI output for accuracy.`,
    },
  ],
};

export const skills = [
  {
    group: "Automation",
    items: ["Cypress", "Playwright", "Selenium", "TestNG", "Cucumber", "POM"],
  },
  {
    group: "Programming",
    items: ["JavaScript", "TypeScript", "Java", "Python"],
  },
  { group: "API + Database", items: ["Postman", "REST API", "SQL"] },
  {
    group: "CI/CD + Tools",
    items: ["GitHub Actions", "Git", "GitHub", "Allure Reports", "Jira / JQL"],
  },
  {
    group: "Testing",
    items: [
      "Functional",
      "Regression",
      "Integration",
      "Smoke",
      "Exploratory",
      "UAT",
      "End-to-End",
    ],
  },
  {
    group: "AI in QA",
    items: [
      "AI-assisted test design",
      "AI-assisted debugging",
      "AI output validation",
    ],
  },
];

// TODO: replace "#" with your real repository and live/report links.
export const projects = [
  {
    no: "01",
    title: "Playwright E-commerce + CI/CD",
    tags: ["TypeScript", "Playwright", "POM", "Allure", "GitHub Actions"],
    description:
      "A Playwright automation framework in TypeScript using the Page Object Model, with reusable page objects, cross-browser testing, HTML and Allure reports, and a GitHub Actions pipeline.",
    repo: "https://github.com/pranavsuryawanshi96/shopflow-playwright-e2e",
    live: "https://automationexercise.com/",
    image: "/projects/playwright-allure-report.png",
  },
  {
    no: "02",
    title: "Nykaa Clone – Selenium + Cucumber",
    tags: ["Java", "Selenium", "Cucumber", "BDD"],
    description:
      "Automated test scripts for registration, login, product search and checkout workflows.",
    repo: "https://github.com/pranavsuryawanshi96/Selenium-With-Cucumber-Project-on-Nakyaa-Clone-",
    live: "https://sweet-donut-1ca8e9.netlify.app/",
  },
  {
    no: "03",
    title: "E-commerce Platform – Cypress",
    tags: ["Cypress", "JavaScript", "Custom commands"],
    description:
      "Automated product search, cart management and checkout workflows, with reusable test components and custom commands for maintainability.",
    repo: "https://github.com/pranavsuryawanshi96/Cypress-Automation-Project-on-Ecommerce-Website",
    live: "https://demo.opencart.com/",
  },
  {
    no: "04",
    title: "Resume Maker Website",
    tags: ["Manual testing"],
    description: "Manual testing of a resume builder website.",
    repo: "https://github.com/pranavsuryawanshi96/CV-Builder-Website-Manual-Testing-Project",
    live: "https://66d55e7419b03daf78c6b442--taupe-duckanoo-398e51.netlify.app/",
  },
];

export const education = {
  degree: "Bachelor of Technology (B.Tech)",
  school: "Sanjay Ghodawat University, Kolhapur",
  period: "2019 – 2023",
  grade: "CGPA 7.18 / 10",
};

export const certification = {
  name: "Software Development Engineer in Test (SDET)",
  issuer: "Masai School, Bangalore",
  period: "Jul 2024 – Dec 2024",
  link: "https://drive.google.com/file/d/19otJ_KV-s8Kc_85cjUKNDViDnIxQxz8-/view",
};
