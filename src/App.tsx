import { Mail } from "lucide-react";

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const GitHubIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
  </svg>
);

export default function App() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-16 md:py-24">
      {/* Hero / Intro */}
      <header className="mb-16">
        <div className="flex items-start gap-6">
          <img
            src="/profile.jpg"
            alt="Fabian Chia"
            className="h-20 w-20 shrink-0 rounded-full object-cover ring-2 ring-[var(--border)] md:h-24 md:w-24"
          />
          <div>
            <p className="text-sm font-medium text-[var(--accent)]">
              Your friendly neighbourhood coder
            </p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight md:text-3xl">
              Hey, I'm Fabian
            </h1>
            <div className="mt-3 flex gap-2.5">
              <a
                href="https://www.linkedin.com/in/fabian-chia/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded-lg bg-[var(--subtle)] p-2 text-[var(--muted)] transition-all hover:bg-[var(--accent)] hover:text-white"
              >
                <LinkedInIcon />
              </a>
              <a
                href="https://github.com/fabbbbbbyy"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="rounded-lg bg-[var(--subtle)] p-2 text-[var(--muted)] transition-all hover:bg-[var(--accent)] hover:text-white"
              >
                <GitHubIcon />
              </a>
              <a
                href="mailto:fabianchia97@gmail.com"
                aria-label="Email"
                className="rounded-lg bg-[var(--subtle)] p-2 text-[var(--muted)] transition-all hover:bg-[var(--accent)] hover:text-white"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>
        </div>

        <p className="mt-6 text-base leading-relaxed text-[var(--muted)]">
          I'm a software engineer based in Singapore who loves building things
          people actually use - from national-scale government systems to side
          projects that solve everyday annoyances. Currently at{" "}
          <span className="font-medium text-[var(--fg)]">Meta</span>, owning
          SEO infrastructure across 20 Tier 1 sites. Previously tech lead at{" "}
          <span className="font-medium text-[var(--fg)]">
            Open Government Products
          </span>
          , where I helped grow{" "}
          <a
            href="https://www.redeem.gov.sg"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[var(--accent)] underline decoration-[var(--accent)]/30 underline-offset-2 transition-colors hover:decoration-[var(--accent)]"
          >
            RedeemSG
          </a>{" "}
          from early stage to $3.55B disbursed.
        </p>
        <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
          Outside of work, I'm into creative writing, video editing, gaming, and
          the occasional stream. Always happy to chat - feel free to reach out
          about anything, work or otherwise.
        </p>
      </header>

      {/* Experience */}
      <section className="mb-16">
        <h2 className="mb-8 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          Where I've worked
        </h2>
        <div className="space-y-8">
          {/* Meta */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <span className="font-semibold text-[var(--fg)]">Meta</span>
                <span className="ml-2 text-sm text-[var(--muted)]">
                  Software Engineer
                </span>
              </div>
              <span className="shrink-0 font-mono text-xs text-[var(--muted)]">
                2025 - Present
              </span>
            </div>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--muted)]">
              <li>
                Took ownership of Meta's SEO workstream across ~20 Tier 1
                Meta.com sites - leading discovery, scoping improvements, and
                driving end-to-end delivery from system design through
                production rollout
              </li>
              <li>
                Stabilised sitemap generation infrastructure using a
                fan-in/fan-out pattern, reducing systemic errors by 89% and
                achieving 95-100% coverage across all T1 sites
              </li>
              <li>
                Designed and shipped an SEO Audit Checker - 55+ evaluation rules
                with severity-based scoring, surfacing 106,000+ critical issues
              </li>
              <li>
                Defined a Crawl Efficacy metric from production data (P10-P90
                analysis) that influenced the team's roadmap - decision later
                endorsed by an external SEO consultant
              </li>
              <li>
                Recognised for execution speed - rescued Redirect Manager (3
                weeks of work in 1.5) and shipped SSR Cache mid-cycle for a
                200-300ms LCP improvement (~10%) for Meta Connect 2025
              </li>
            </ul>
          </div>

          {/* OGP */}
          <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <span className="font-semibold text-[var(--fg)]">
                  Open Government Products
                </span>
                <span className="ml-2 text-sm text-[var(--muted)]">
                  Senior SWE → Tech Lead
                </span>
              </div>
              <span className="shrink-0 font-mono text-xs text-[var(--muted)]">
                2022 - 2025
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              <a
                href="https://www.redeem.gov.sg"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--accent)] underline decoration-[var(--accent)]/30 underline-offset-2 transition-colors hover:decoration-[var(--accent)]"
              >
                RedeemSG
              </a>{" "}
              - Singapore's national digital voucher system. Early-stage to
              $3.55B disbursed, 239M transactions, 150 campaigns.
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[var(--muted)]">
              <li>
                Embedded directly with government agency stakeholders across
                live million-dollar campaigns - translating policy into
                production systems and guiding agencies from pilot to nationwide
                rollout
              </li>
              <li>
                Primary technical owner of the full stack in a 3-engineer team -
                frontend, backend, APIs, database, payouts, AWS, Cloudflare,
                Datadog, on-call, and security
              </li>
              <li>
                Delivered payout system overhaul across DBS, OCBC, and UOB -
                navigating each bank's API requirements, unblocking 4 additional
                campaigns worth ~$700M
              </li>
              <li>
                Built an Operations Portal after identifying 19 manual daily
                processes - now used daily by a growing ops team across all
                active campaigns
              </li>
              <li>
                Pioneered load testing at OGP (k6 + Artillery), doubling max
                throughput from ~1,100 to ~2,600 RPS. Templates adopted
                org-wide
              </li>
            </ul>
            <div className="mt-4 border-t border-[var(--border)] pt-3">
              <p className="text-sm leading-relaxed text-[var(--muted)]">
                <a
                  href="https://maps.gov.sg"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[var(--accent)] underline decoration-[var(--accent)]/30 underline-offset-2 transition-colors hover:decoration-[var(--accent)]"
                >
                  Maps.gov.sg
                </a>{" "}
                - Built from scratch after discovering agencies shared location
                data via PDFs and raw text. Now serves maps with up to 11,650
                locations, adopted by multiple product teams as shared
                infrastructure.
              </p>
            </div>
          </div>

          {/* Earlier roles */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
              <div className="flex items-baseline justify-between">
                <span className="font-semibold text-[var(--fg)]">Shopee</span>
                <span className="font-mono text-xs text-[var(--muted)]">
                  2021
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                Backend Intern
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                Payments Gateway - built APIs and load tested ahead of 9.9 and
                10.10 campaigns.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4 shadow-sm">
              <div className="flex items-baseline justify-between">
                <span className="font-semibold text-[var(--fg)]">
                  Tatsu Works
                </span>
                <span className="font-mono text-xs text-[var(--muted)]">
                  2019 - 2020
                </span>
              </div>
              <p className="mt-0.5 text-xs text-[var(--muted)]">
                Backend Engineer
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                Overhauled a Discord bot backend and built its image rendering
                engine - launched to 1M+ communities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="mb-16">
        <h2 className="mb-8 text-xs font-semibold uppercase tracking-widest text-[var(--accent)]">
          Side projects
        </h2>
        <div className="space-y-4">
          <a
            href="https://sgfinancetracker.app"
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm transition-all duration-200 hover:border-[var(--accent)]/40 hover:shadow-md"
          >
            <div className="flex items-baseline justify-between">
              <h3 className="font-semibold text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                SG Finance Tracker
              </h3>
              <span className="text-sm text-[var(--muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Personal finance in your Telegram chat. Snap a receipt or ask
              about spending in plain English - AI handles categorisation and
              tracking. 550+ SG-specific rules, FIRE dashboard with CPF
              projections, and your data lives in your own Google Sheet.
            </p>
            <p className="mt-3 font-mono text-xs text-[var(--muted)]/50">
              Python · FastAPI · PostgreSQL · Redis · Gemini
            </p>
          </a>

          <a
            href="https://bankpicker.sg"
            target="_blank"
            rel="noopener noreferrer"
            className="group block rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-sm transition-all duration-200 hover:border-[var(--accent)]/40 hover:shadow-md"
          >
            <div className="flex items-baseline justify-between">
              <h3 className="font-semibold text-[var(--fg)] transition-colors group-hover:text-[var(--accent)]">
                BankPicker SG
              </h3>
              <span className="text-sm text-[var(--muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                ↗
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
              Cuts through Singapore's complex bank bonus structures. Input your
              profile, get your actual effective rate for 14 savings accounts.
              Automated daily AI-powered rate scraping with confidence-scored
              staging. 100% client-side, zero data collection.
            </p>
            <p className="mt-3 font-mono text-xs text-[var(--muted)]/50">
              Next.js · TypeScript · PostgreSQL · Drizzle · Gemini
            </p>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] pt-6">
        <p className="text-sm text-[var(--muted)]">
          NUS · B.Comp (Hons), Computer Science · Security &amp; Software
          Engineering · 2018 - 2022
        </p>
        <div className="mt-3 flex flex-wrap gap-x-1.5 gap-y-1">
          {[
            "Python",
            "TypeScript",
            "JavaScript",
            "React",
            "Next.js",
            "Node.js",
            "FastAPI",
            "Express",
            "AWS",
            "PostgreSQL",
            "Redis",
            "Docker",
            "Cloudflare",
            "Datadog",
            "Grafana",
          ].map((s) => (
            <span
              key={s}
              className="rounded-full bg-[var(--subtle)] px-2.5 py-0.5 text-xs text-[var(--muted)]"
            >
              {s}
            </span>
          ))}
        </div>
      </footer>
    </div>
  );
}
