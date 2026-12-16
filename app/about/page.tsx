import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "../Components/Navbar";
import { Footer } from "../Components/Footer";

// ──────────────────── Social Icons ────────────────────
const InstagramIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-5"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-5"
  >
    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.03-2.682-.103-.253-.446-1.27.098-2.646 0 0 .84-.269 2.75 1.025.8-.223 1.65-.334 2.5-.334.85 0 1.7.111 2.5.334 1.91-1.294 2.75-1.025 2.75-1.025.544 1.376.201 2.393.099 2.646.64.698 1.03 1.591 1.03 2.682 0 3.841-2.337 4.687-4.565 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-5"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const WhatsAppIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="size-5"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

const socialLinks = [
  { icon: GithubIcon, href: "https://github.com/afzalafzaal029-web", label: "GitHub" },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/web-and-app-developere", label: "LinkedIn" },
  { icon: WhatsAppIcon, href: "https://wa.me/923103104364", label: "WhatsApp" },
  { icon: InstagramIcon, href: "https://www.instagram.com/webdeveloperafzaal", label: "Instagram" },
];

const capabilities = [
  {
    title: "Full-Stack Web & Mobile",
    description:
      "Production web apps with Next.js (App Router), React, TypeScript, Tailwind CSS, Node.js, and Prisma backed by PostgreSQL, Neon, or SQLite. Cross-platform mobile apps packaged with Capacitor.",
    tags: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Capacitor"],
  },
  {
    title: "Software, Desktop & CLI Tools",
    description:
      "Custom desktop utilities, terminal automation, and CLI tools built with Python and C++, alongside practical understanding of OS internals, networking (IP/MAC/routing), and system diagnostics.",
    tags: ["Python", "C++", "CLI Tools", "Networking", "Terminal"],
  },
  {
    title: "AI & Multi-Model Integration",
    description:
      "LLM-powered workflows using OpenAI APIs, Claude Haiku 4.5, Google Gemma 20B, GPT-OSS 120B, and Gemini 2.5 Pro — including structured JSON-to-text pipelines, prompt engineering, and API limits handling.",
    tags: ["AI APIs", "Prompt Engineering", "JSON Pipelines", "Gemini 2.5 Pro"],
  },
  {
    title: "Technical SEO & CMS",
    description:
      "Search-optimized architecture with metadata, Open Graph, JSON-LD structured data, sitemaps, canonical handling, and WordPress/PHP builds where a CMS is the right fit.",
    tags: ["Technical SEO", "JSON-LD", "WordPress", "PHP"],
  },
];

const stackGroups = [
  {
    label: "Web & Frontend",
    items: ["Next.js", "React", "TypeScript", "JavaScript", "Tailwind CSS", "HTML5", "CSS3"],
  },
  {
    label: "Backend & Data",
    items: ["Node.js", "Prisma", "PostgreSQL", "Neon", "SQLite", "PHP", "WordPress"],
  },
  {
    label: "Software & Mobile",
    items: ["Python", "C++", "Capacitor", "Bash / CLI", "Git", "Vercel"],
  },
  {
    label: "AI & Systems",
    items: ["OpenAI APIs", "Claude", "Gemini", "Gemma", "Technical SEO", "Networking & OS"],
  },
];

const selectedHighlights = [
  {
    name: "Afaaz — AI Note-Taking Platform",
    detail:
      "Multi-model chat workspace supporting Claude Haiku 4.5, Google Gemma 20B, and GPT-OSS 120B. AI responses are generated in structured JSON, serialized to plain text in milliseconds, saved to the note, and intelligently reformatted on read/edit with Google Gemini 2.5 Pro.",
  },
  {
    name: "Zoya Jewels & TrendySHEK — E-Commerce",
    detail:
      "Conversion-focused Next.js storefronts with dynamic product filtering, persistent local-storage carts, Cash-on-Delivery checkout optimized for Pakistan, and performance-optimized responsive UI.",
  },
  {
    name: "IRONPULSE — Fitness Platform",
    detail:
      "Class booking with Zustand state management, trainer profiles, dynamic pricing, BMI calculator, and View Transitions API theme switching with persistent bookings.",
  },
];

export default function AboutPage() {
  const profileJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: "https://portfolioafzaal.vercel.app/about",
    mainEntity: {
      "@type": "Person",
      name: "Afzaal Chandio",
      url: "https://portfolioafzaal.vercel.app",
      jobTitle: "Web, App, Software & AI Developer",
      email: "webdeveloperafzaal@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressCountry: "PK",
      },
      sameAs: [
        "https://github.com/afzalafzaal029-web",
        "https://www.linkedin.com/in/web-and-app-developere",
        "https://wa.me/923103104364",
        "https://www.instagram.com/webdeveloperafzaal",
      ],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Node.js",
        "Prisma",
        "PostgreSQL",
        "SQLite",
        "Neon",
        "Capacitor",
        "Python",
        "C++",
        "WordPress",
        "PHP",
        "AI API Integration",
        "Prompt Engineering",
        "Technical SEO",
        "Networking",
      ],
    },
  };

  return (
    <main className="bg-slate-50 dark:bg-[#0B1120] transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />
      <Navbar />

      <section className="px-5 pt-32 pb-16 md:px-10 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-5xl">
          {/* Top Profile Grid */}
          <div className="grid items-start gap-12 md:grid-cols-[1fr_1.6fr]">
            {/* Left - Profile Image, Socials, Quick Info */}
            <div className="flex flex-col items-center md:items-start">
              <div className="relative h-48 w-48 overflow-hidden rounded-full border-4 border-blue-600 shadow-xl md:h-56 md:w-56">
                <Image
                  src="/profile.png"
                  alt="Afzaal Chandio — Web, App, Software & AI Developer"
                  fill
                  priority
                  className="object-cover"
                />
              </div>

              <div className="mt-6 flex gap-3">
                {socialLinks.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
                    aria-label={label}
                  >
                    <Icon />
                  </a>
                ))}
              </div>

              <div className="mt-8 w-full rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
                <dl className="space-y-3 text-xs font-mono">
                  <div>
                    <dt className="uppercase tracking-wider text-slate-400">Location</dt>
                    <dd className="mt-0.5 text-slate-700 dark:text-slate-200">
                      Pakistan · Remote Worldwide
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-slate-400">Focus</dt>
                    <dd className="mt-0.5 text-slate-700 dark:text-slate-200">
                      Web · Mobile · Software · AI
                    </dd>
                  </div>
                  <div>
                    <dt className="uppercase tracking-wider text-slate-400">Email</dt>
                    <dd className="mt-0.5">
                      <a
                        href="mailto:webdeveloperafzaal@gmail.com"
                        className="text-blue-600 hover:underline dark:text-blue-400"
                      >
                        webdeveloperafzaal@gmail.com
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right - Main About Content */}
            <div>
              <p className="font-mono text-sm uppercase tracking-wider text-blue-600 dark:text-blue-400">
                About Me
              </p>
              <h1 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl dark:text-white">
                Afzaal — Web, App, Software &amp; AI Developer
              </h1>

              <div className="mt-4 space-y-4 leading-relaxed text-slate-600 dark:text-slate-300">
                <p>
                  I&apos;m Afzaal Chandio, a full-stack developer building
                  production web applications, cross-platform mobile apps,
                  desktop/CLI tools, and AI-integrated software. My core work
                  centers on Next.js (App Router), TypeScript, Tailwind CSS, and
                  Node.js, backed by Prisma with PostgreSQL, Neon, or SQLite.
                </p>
                <p>
                  Beyond the browser, I package mobile apps with Capacitor, build
                  desktop utilities and CLI tools in Python and C++, and work
                  comfortably with terminal automation, OS fundamentals, and
                  local networking (IP/MAC, routing, diagnostics).
                </p>
                <p>
                  On the AI side, I integrate multi-model workflows — OpenAI
                  APIs, Claude Haiku 4.5, Google Gemma 20B, GPT-OSS 120B, and
                  Gemini 2.5 Pro — including structured JSON-to-text pipelines,
                  prompt design, API limits handling, and technical SEO so
                  products are both functional and discoverable.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/#work"
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 active:scale-95"
                >
                  View Selected Work
                  <span aria-hidden="true">↗</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-400 dark:hover:text-blue-400"
                >
                  Contact Me
                </Link>
              </div>
            </div>
          </div>

          {/* Capabilities Section */}
          <div className="mt-16">
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-xl font-bold text-slate-900 md:text-2xl dark:text-white">
                What I Build
              </h2>
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                End-to-end software
              </span>
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {capabilities.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-300 dark:border-slate-800 dark:bg-slate-900/60 dark:hover:border-blue-500/50"
                >
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technical Stack Section */}
          <div className="mt-14">
            <h2 className="text-xl font-bold text-slate-900 md:text-2xl dark:text-white">
              Technical Stack
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {stackGroups.map((group) => (
                <div
                  key={group.label}
                  className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {group.label}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Proof / Highlights */}
          <div className="mt-14">
            <div className="flex flex-wrap items-baseline gap-3">
              <h2 className="text-xl font-bold text-slate-900 md:text-2xl dark:text-white">
                Selected Work Proof
              </h2>
              <span className="font-mono text-xs uppercase tracking-wider text-slate-400">
                Real production builds
              </span>
            </div>

            <div className="mt-6 space-y-4">
              {selectedHighlights.map((project) => (
                <div
                  key={project.name}
                  className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                    {project.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {project.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
