import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "../Components/Navbar";
import { Footer } from "../Components/Footer";

export const metadata: Metadata = {
  title: "FAQs & Capabilities",
  description:
    "Answers about Afzaal's full-stack web, mobile app, desktop/CLI software, AI/LLM integration, database, and technical SEO services, process, timelines, and support.",
  alternates: {
    canonical: "https://portfolioafzaal.vercel.app/faqs",
  },
  openGraph: {
    title: "FAQs & Capabilities | Afzaal Chandio",
    description:
      "Full-stack web, app, software, and AI development services, stack, timelines, and support — frequently asked questions.",
    url: "https://portfolioafzaal.vercel.app/faqs",
  },
  twitter: {
    title: "FAQs & Capabilities | Afzaal Chandio",
    description:
      "Full-stack web, app, software, and AI development services, stack, timelines, and support.",
  },
};

const capabilities = [
  "Full-Stack Web Apps (Next.js + TypeScript)",
  "Mobile Apps (Capacitor)",
  "Desktop & CLI Software (Python / C++)",
  "AI / LLM Integrations & Pipelines",
  "Databases (Prisma, PostgreSQL, Neon, SQLite)",
  "WordPress / PHP & Technical SEO",
];

const faqs = [
  {
    q: "What services do you offer?",
    a: "I build full-stack web applications with Next.js and TypeScript, cross-platform mobile apps using Capacitor, custom desktop and CLI software with Python and C++, AI/LLM integrations (multi-model chat, structured JSON pipelines, and automation), database-backed systems with Prisma/PostgreSQL/Neon/SQLite, WordPress/PHP websites, and technical SEO optimization.",
  },
  {
    q: "What technologies and AI models do you work with?",
    a: "Core stack: Next.js (App Router), React, TypeScript, Tailwind CSS, Node.js, Prisma, PostgreSQL, Neon, SQLite, Capacitor, Python, C++, WordPress, and PHP. On the AI side, I work with API integrations across models such as Claude Haiku 4.5, Google Gemma 20B, GPT-OSS 120B, OpenAI APIs, and Gemini 2.5 Pro for formatting and editing workflows.",
  },
  {
    q: "How do AI integrations work in a real project?",
    a: "I design structured prompts, integrate model APIs with proper rate/limit handling, and connect outputs to your application. For example, multi-model chat responses can be generated in structured JSON, serialized into clean plain text within milliseconds, saved to the database, and redirected into an editable note or workspace where AI-assisted formatting and editing run via Gemini 2.5 Pro.",
  },
  {
    q: "Do you build mobile and desktop software too?",
    a: "Yes. For mobile, I package responsive Next.js/React interfaces into Android and iOS apps using Capacitor with native plugin support. For desktop and CLI software, I build native tools and utilities using Python and C++ for Windows (.exe), macOS, and Linux, including automation and system-level tools.",
  },
  {
    q: "How do you handle backend, databases, and performance?",
    a: "I design schemas with Prisma and use PostgreSQL, Neon, or SQLite depending on the workload. APIs are built with Node.js and Next.js Route Handlers with validation, auth, and error handling. Frontends are optimized for Core Web Vitals, responsive layouts, lazy loading, and clean component architecture.",
  },
  {
    q: "How do you approach technical SEO?",
    a: "Every project includes Next.js Metadata API, canonical URLs, Open Graph and Twitter cards, JSON-LD structured data, sitemap and robots configuration, semantic HTML, accessible images, and performance tuning for strong Lighthouse scores. I also handle content structure, internal linking, and index-ready setup.",
  },
  {
    q: "How long does a typical project take?",
    a: "Business and marketing websites usually take 2–4 weeks. Custom web applications, mobile apps, desktop/CLI software, and AI-integrated systems are planned in clear milestones based on scope, integrations, and review cycles.",
  },
  {
    q: "How is pricing structured?",
    a: "Pricing is based on scope, number of screens/modules, database and API complexity, AI usage, and third-party integrations. You receive a transparent fixed proposal or milestone-based plan with no hidden charges.",
  },
  {
    q: "Do you provide support and maintenance after launch?",
    a: "Yes. I offer post-launch maintenance, dependency updates, bug fixes, performance and SEO checks, database backups guidance, and iterative feature development to keep your product secure and up to date.",
  },
  {
    q: "How do we get started?",
    a: "Share your idea, requirements, or existing codebase via the contact page, email, or WhatsApp. I review the scope, suggest the right technical approach, and share a clear timeline and proposal before starting.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: faq.a,
    },
  })),
};

const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  mainEntity: {
    "@type": "Person",
    name: "Afzaal Chandio",
    url: "https://portfolioafzaal.vercel.app",
    jobTitle: "Web, App, Software & AI Developer",
    knowsAbout: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Prisma",
      "PostgreSQL",
      "Neon",
      "SQLite",
      "Capacitor",
      "Python",
      "C++",
      "WordPress",
      "PHP",
      "AI API Integration",
      "LLM Integration",
      "OpenAI",
      "Claude",
      "Gemini",
      "Technical SEO",
      "Git",
      "Vercel",
    ],
  },
};

export default function FAQsPage() {
  return (
    <main className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-[#0A0A0A] dark:text-white">
      <Navbar />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />

      <section className="px-5 pt-28 pb-16 md:px-10 md:pt-36 md:pb-20">
        <div className="mx-auto max-w-4xl">
          {/* Header */}
          <div className="text-center">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-blue-600 dark:text-blue-400">
              Capabilities &amp; FAQs
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl dark:text-white">
              Frequently Asked Questions
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              Clear answers about my services, stack, AI integrations, process,
              timelines, and how I work with clients.
            </p>
          </div>

          {/* Professional About / Positioning Card */}
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 md:p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/60">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              About &amp; Focus
            </p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">
              Afzaal — Web, App, Software &amp; AI Developer
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              I build end-to-end digital products — from high-performance
              Next.js web applications and database-backed systems to mobile
              apps with Capacitor, desktop/CLI tools in Python and C++, and
              practical AI/LLM integrations with structured pipelines.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              My work emphasizes clean architecture, measurable performance,
              technical SEO, and reliable deployment so products are fast,
              maintainable, and ready for real users.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {capabilities.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:text-blue-400"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* FAQs Accordion */}
          <div className="mt-10 space-y-3">
            {faqs.map((faq, index) => {
              const number = index + 1 >= 10 ? `${index + 1}` : `0${index + 1}`;
              return (
                <details
                  key={faq.q}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow hover:shadow-sm dark:border-slate-800 dark:bg-slate-900/60"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-slate-900 md:px-6 dark:text-white">
                    <span className="flex items-start gap-3 text-sm md:text-base">
                      <span className="mt-0.5 font-mono text-xs text-blue-600 dark:text-blue-400">
                        {number}
                      </span>
                      <span>{faq.q}</span>
                    </span>
                    <span className="shrink-0 text-2xl leading-none text-slate-400 transition-transform duration-300 group-open:rotate-45 group-open:text-blue-600 dark:group-open:text-blue-400">
                      +
                    </span>
                  </summary>
                  <p className="border-t border-slate-100 px-5 pb-4 pt-3 text-sm leading-relaxed text-slate-600 md:px-6 dark:border-slate-800 dark:text-slate-300">
                    {faq.a}
                  </p>
                </details>
              );
            })}
          </div>

          {/* CTA */}
          <div className="mt-12 rounded-2xl border border-slate-200 bg-white p-6 text-center md:p-8 dark:border-slate-800 dark:bg-slate-900/60">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
              Have a specific requirement?
            </p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900 md:text-2xl dark:text-white">
              Let&apos;s discuss your web, app, software, or AI project.
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600 dark:text-slate-400">
              Share your scope, existing codebase, or idea — I&apos;ll respond
              with a clear technical direction and timeline.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-blue-500 active:scale-95"
              >
                Start a project
                <span aria-hidden="true">↗</span>
              </Link>
              <a
                href="https://wa.me/923103104364"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-blue-500 dark:hover:text-blue-400"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
