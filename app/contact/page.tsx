"use client";

import { useState } from "react";
import {
  Send,
  CheckCircle2,
  AlertCircle,
  Mail,
  Clock,
  Globe,
  Smartphone,
  Terminal,
  Sparkles,
  Copy,
  Check,
  ArrowUpRight,
} from "lucide-react";
import { Navbar } from "../Components/Navbar";
import { Footer } from "../Components/Footer";

const services = [
  {
    icon: Globe,
    title: "Web Applications",
    detail: "Next.js, TypeScript, Tailwind, Prisma & PostgreSQL",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    detail: "Cross-platform builds using Capacitor",
  },
  {
    icon: Terminal,
    title: "Software & CLI Tools",
    detail: "Desktop apps & utilities in Python and C++",
  },
  {
    icon: Sparkles,
    title: "AI Integrations",
    detail: "Multi-model LLM APIs, structured outputs & automation",
  },
];

export default function ContactPage() {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const email = "webdeveloperafzaal@gmail.com";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);

    // Web3Forms access key
    formData.append("access_key", "629edf10-e2a1-4f25-987c-2f6cad013911");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setStatus("success");
        setMessage("Your message has been sent. I'll get back to you shortly.");
        form.reset();
      } else {
        setStatus("error");
        setMessage(
          result.message || "Something went wrong. Please try again or email directly."
        );
      }
    } catch {
      setStatus("error");
      setMessage(
        "Network error. Please check your connection or email directly."
      );
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <main className="bg-slate-50 min-h-screen text-slate-900">
      <Navbar />

      {/* Hero Header */}
      <section className="px-5 pt-32 pb-14 md:px-10 md:pt-40 md:pb-16">
        <div className="mx-auto max-w-3xl text-center">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-blue-600">
            Contact
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            Let&apos;s talk about your project
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600">
            Need a Next.js web app, a Capacitor mobile app, a custom desktop or
            CLI tool, or an AI/LLM integration? Share the requirements below and
            I&apos;ll respond within 24 hours.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="border-y border-slate-200 bg-white px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Form Card (7 cols) */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 shadow-sm md:p-8"
            >
              <div className="mb-6">
                <h2 className="text-lg font-semibold text-slate-900">
                  Send a project inquiry
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Clear details help me give an accurate scope and timeline.
                </p>
              </div>

              <div className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-1.5 block text-sm font-medium text-slate-700"
                    >
                      Your Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Full name or company"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-1.5 block text-sm font-medium text-slate-700"
                    >
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@company.com"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="project_type"
                      className="mb-1.5 block text-sm font-medium text-slate-700"
                    >
                      Project Type
                    </label>
                    <select
                      id="project_type"
                      name="project_type"
                      defaultValue="Web Application (Next.js / Full-Stack)"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                    >
                      <option>Web Application (Next.js / Full-Stack)</option>
                      <option>Mobile App (Capacitor / Web-to-App)</option>
                      <option>Software / Desktop / CLI Tool (Python, C++)</option>
                      <option>AI / LLM Integration & Automation</option>
                      <option>Technical SEO & Performance Audit</option>
                      <option>Other / Not sure yet</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="budget"
                      className="mb-1.5 block text-sm font-medium text-slate-700"
                    >
                      Estimated Budget{" "}
                      <span className="font-normal text-slate-400">(optional)</span>
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      defaultValue="Not specified"
                      className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                    >
                      <option>Not specified</option>
                      <option>Under $500</option>
                      <option>$500 – $1,500</option>
                      <option>$1,500 – $5,000</option>
                      <option>$5,000+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    placeholder="e.g., SaaS dashboard with Prisma + AI assistant"
                    className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-sm font-medium text-slate-700"
                  >
                    Project Details
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    placeholder="Describe your goals, required features, target platforms, existing stack (if any), and expected timeline..."
                    className="w-full resize-y rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
                  />
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700 hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "loading" ? "Sending..." : "Send Inquiry"}
                    <Send className="size-4" />
                  </button>

                  {status === "success" && (
                    <span className="flex items-center gap-2 text-sm font-medium text-green-600">
                      <CheckCircle2 className="size-4 shrink-0" />
                      {message}
                    </span>
                  )}

                  {status === "error" && (
                    <span className="flex items-center gap-2 text-sm font-medium text-red-600">
                      <AlertCircle className="size-4 shrink-0" />
                      {message}
                    </span>
                  )}
                </div>
              </div>
            </form>
          </div>

          {/* Right: Info & Direct Contact (5 cols) */}
          <aside className="flex flex-col justify-between gap-8 lg:col-span-5">
            {/* Direct Contact Card */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                Direct Contact
              </h3>

              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <Mail className="size-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500">Email</p>
                    <a
                      href={`mailto:${email}`}
                      className="block truncate text-sm font-medium text-slate-900 hover:text-blue-600"
                    >
                      {email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-blue-300 hover:text-blue-600"
                >
                  {copied ? (
                    <Check className="size-3.5 text-green-600" />
                  ) : (
                    <Copy className="size-3.5" />
                  )}
                </button>
              </div>

              <div className="mt-4 flex items-start gap-3 text-sm text-slate-600">
                <Clock className="mt-0.5 size-4 shrink-0 text-slate-400" />
                <p>
                  <span className="font-medium text-slate-800">
                    Typical response time:
                  </span>{" "}
                  Within 24 hours (Mon–Sat). For detailed scopes, please include
                  relevant references or existing URLs.
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-3 border-t border-slate-200 pt-5">
                <a
                  href="https://github.com/afzalafzaal029-web"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
                >
                  GitHub
                  <ArrowUpRight className="size-3.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/web-and-app-developere"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
                >
                  LinkedIn
                  <ArrowUpRight className="size-3.5" />
                </a>
                <a
                  href="mailto:webdeveloperafzaal@gmail.com"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition hover:border-blue-300 hover:text-blue-600"
                >
                  Email Me
                  <ArrowUpRight className="size-3.5" />
                </a>
              </div>
            </div>

            {/* What I Build Card */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                What I Can Help With
              </h3>

              <ul className="mt-4 space-y-4">
                {services.map(({ icon: Icon, title, detail }) => (
                  <li key={title} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white text-blue-600">
                      <Icon className="size-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                        {detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              <p className="mt-5 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500">
                Core stack: Next.js, TypeScript, Tailwind CSS, Node.js, Prisma,
                PostgreSQL, SQLite, Neon, Capacitor, Python, C++, and modern AI
                model APIs.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <Footer />
    </main>
  );
}
