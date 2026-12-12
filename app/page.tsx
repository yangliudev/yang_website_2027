import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  PawGlyph,
  SightGlyph,
} from "@/components/icons";
import { PageTransition } from "@/components/page-transition";
import {
  education,
  experience,
  profile,
  projects,
  sections,
  type ProjectSlug,
  type SectionId,
} from "@/lib/content";

const delay = (ms: number) => ({ "--delay": `${ms}ms` }) as CSSProperties;

export default function Home() {
  return (
    <PageTransition>
      <main>
        <Hero />
        <div className="shell">
          <Section id="work">
            <Experience />
          </Section>
          <Section id="projects">
            <Projects />
          </Section>
          <Section id="education">
            <Education />
          </Section>
          <Contact />
        </div>
      </main>
    </PageTransition>
  );
}

/* ───────────────────────── Hero ───────────────────────── */

function Hero() {
  const words = profile.name.split(" ");

  return (
    <section className="relative isolate overflow-hidden">
      {/* Two slow-drifting colour fields behind the name. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="drift absolute -top-[30%] -right-[15%] size-[75vmax] rounded-full opacity-70 blur-3xl"
          style={{
            background: "radial-gradient(circle, var(--glow-a), transparent 62%)",
          }}
        />
        <div
          className="drift absolute -bottom-[40%] -left-[20%] size-[65vmax] rounded-full opacity-60 blur-3xl [animation-delay:-9s]"
          style={{
            background: "radial-gradient(circle, var(--glow-b), transparent 62%)",
          }}
        />
      </div>

      <div className="shell flex min-h-svh flex-col justify-end pt-36 pb-16 md:pb-20">
        <p className="eyebrow fade-up flex items-center gap-3" style={delay(80)}>
          <span className="size-1.5 rounded-full bg-accent" />
          {profile.role}
        </p>

        <h1 className="mt-6 font-serif text-[clamp(4.75rem,22vw,16rem)] leading-[0.86] tracking-[-0.03em]">
          <span className="sr-only">{profile.name}</span>
          <span aria-hidden className="flex flex-wrap gap-x-[0.2em]">
            {words.map((word, w) => {
              const start = words.slice(0, w).join("").length;
              return (
                <span
                  key={word}
                  className={`-mb-[0.16em] inline-flex overflow-hidden pr-[0.06em] pb-[0.16em] ${
                    w % 2 === 1 ? "italic" : ""
                  }`}
                >
                  {[...word].map((char, c) => (
                    <span
                      key={c}
                      className="rise"
                      style={{ "--i": start + c } as CSSProperties}
                    >
                      {char}
                    </span>
                  ))}
                </span>
              );
            })}
          </span>
        </h1>

        <div className="mt-12 grid gap-10 md:mt-16 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <p
            className="fade-up max-w-md text-lg leading-relaxed text-pretty text-muted"
            style={delay(650)}
          >
            {profile.tagline}
          </p>
          <ul
            className="fade-up flex flex-wrap gap-x-7 gap-y-2 text-sm"
            style={delay(800)}
          >
            {profile.socials.map((social) => (
              <li key={social.label}>
                <ExternalLink href={social.href}>{social.label}</ExternalLink>
              </li>
            ))}
          </ul>
        </div>

        <a
          href="#work"
          className="eyebrow fade-up mt-16 hidden items-center gap-4 self-start transition-colors hover:text-fg md:flex"
          style={delay(1000)}
        >
          <span className="relative h-10 w-px overflow-hidden bg-line">
            <span className="scroll-cue absolute inset-0 bg-fg" />
          </span>
          Scroll
        </a>
      </div>
    </section>
  );
}

/* ───────────────────────── Shared ───────────────────────── */

function Section({ id, children }: { id: SectionId; children: ReactNode }) {
  const index = sections.findIndex((s) => s.id === id);
  const { title } = sections[index];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="border-t border-line py-24 md:py-32"
    >
      <div className="grid gap-12 md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] md:gap-16">
        <div data-reveal className="md:sticky md:top-28 md:self-start">
          <p className="eyebrow">{String(index + 1).padStart(2, "0")}</p>
          <h2
            id={`${id}-title`}
            className="mt-3 font-serif text-5xl leading-none tracking-tight"
          >
            {title}
          </h2>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

function ExternalLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group/link u-link inline-flex items-center gap-1 ${className}`}
    >
      {children}
      <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
    </a>
  );
}

function Tags({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

/* ───────────────────────── Experience ───────────────────────── */

function Experience() {
  return (
    <div className="divide-y divide-line">
      {experience.map((job) => (
        <article key={job.company} className="py-20 first:pt-0 last:pb-0">
          <header
            data-reveal
            className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-3"
          >
            <div>
              <h3 className="text-2xl font-medium tracking-tight">{job.role}</h3>
              <p className="mt-2 text-muted">
                <ExternalLink href={job.href}>{job.company}</ExternalLink>
              </p>
            </div>
            <p className="font-mono text-xs text-muted">{job.period}</p>
          </header>

          {job.stats && (
            <dl
              data-reveal="1"
              className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3"
            >
              {job.stats.map((stat) => (
                <div
                  key={stat.value}
                  className="flex flex-col-reverse justify-end gap-3 bg-bg-elevated p-6"
                >
                  <dt className="text-sm leading-snug text-pretty text-muted">
                    {stat.label}
                  </dt>
                  <dd className="font-serif text-5xl leading-none tracking-tight">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <ul className={`${job.stats ? "mt-12" : "mt-10"} space-y-6`}>
            {job.highlights.map((item) => (
              <li
                key={item}
                data-reveal
                className="grid grid-cols-[1.5rem_minmax(0,1fr)] text-[15px] leading-6 text-pretty"
              >
                <span aria-hidden className="mt-[11px] h-px w-3 bg-accent" />
                <span className="text-fg/80">{item}</span>
              </li>
            ))}
          </ul>

          {job.stack && (
            <div data-reveal className="mt-10">
              <Tags items={job.stack} label="Tech stack" />
            </div>
          )}
        </article>
      ))}
    </div>
  );
}

/* ───────────────────────── Projects ───────────────────────── */

const glyphs: Record<ProjectSlug, typeof PawGlyph> = {
  doggopedia: PawGlyph,
  "ai-sight": SightGlyph,
};

function Projects() {
  return (
    <div className="grid gap-x-8 gap-y-20 lg:grid-cols-2">
      {projects.map((project, i) => {
        const Glyph = glyphs[project.slug];
        return (
          <article
            key={project.slug}
            data-reveal={i % 2 === 1 ? "1" : ""}
            className="group flex flex-col"
          >
            <div className="relative isolate aspect-[16/10] overflow-hidden rounded-3xl lg:aspect-[4/3]">
              <div
                aria-hidden
                className={`cover cover-${project.slug} absolute inset-0 -z-10 transition-[scale] duration-[1400ms] ease-out-soft group-hover:scale-105`}
              />
              <Glyph className="absolute top-1/2 left-1/2 size-20 -translate-x-1/2 -translate-y-1/2 text-white drop-shadow-[0_10px_24px_rgb(0_0_0/0.18)] transition-[scale,rotate] duration-700 ease-out-soft group-hover:scale-110 group-hover:-rotate-6" />
              <span className="absolute top-5 left-5 rounded-full bg-white/70 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-neutral-900 uppercase backdrop-blur-md">
                {project.kind}
              </span>
              <span className="absolute right-5 bottom-5 font-mono text-[10px] text-white/90">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="mt-8 font-serif text-4xl tracking-tight">
              {project.name}
            </h3>
            <p className="mt-3 text-[15px] leading-relaxed text-pretty text-fg/85">
              {project.summary}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-pretty text-muted">
              {project.description}
            </p>

            <div className="mt-6">
              <Tags items={project.stack} label="Built with" />
            </div>

            <div className="mt-auto flex flex-wrap items-center gap-x-7 gap-y-2 pt-8 text-sm">
              <ExternalLink href={project.link.href} className="font-medium">
                {project.link.label}
              </ExternalLink>
              <Link
                href={`/privacy-policy/${project.slug}`}
                className="group/policy inline-flex items-center gap-1 text-muted transition-colors hover:text-fg"
              >
                Privacy policy
                <ArrowRight className="size-3.5 transition-transform duration-300 group-hover/policy:translate-x-0.5" />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}

/* ───────────────────────── Education ───────────────────────── */

function Education() {
  return (
    <ul className="divide-y divide-line">
      {education.map((item, i) => (
        <li
          key={item.school}
          data-reveal={i % 2 === 1 ? "1" : ""}
          className="py-8 first:pt-0"
        >
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group grid gap-x-6 gap-y-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline"
          >
            <div className="transition-transform duration-500 ease-out-soft group-hover:translate-x-1.5">
              <p className="text-xl font-medium tracking-tight text-balance">
                {item.credential}
              </p>
              <p className="mt-1.5 inline-flex items-center gap-1 text-muted transition-colors group-hover:text-fg">
                {item.school}
                <ArrowUpRight className="size-3.5 -translate-x-1 opacity-0 transition-[opacity,translate] duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
              </p>
            </div>
            <p className="font-mono text-xs text-muted">{item.period}</p>
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ───────────────────────── Contact ───────────────────────── */

function Contact() {
  const index = sections.findIndex((s) => s.id === "contact");

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line pt-24 pb-28 md:pt-32 md:pb-40"
    >
      <p data-reveal className="eyebrow">
        {String(index + 1).padStart(2, "0")} — Contact
      </p>
      <h2
        id="contact-title"
        data-reveal="1"
        className="mt-6 max-w-4xl font-serif text-[clamp(3.25rem,10vw,8rem)] leading-[0.92] tracking-[-0.025em] text-balance"
      >
        Have an idea? <em className="text-muted">Let&rsquo;s talk.</em>
      </h2>

      <div
        data-reveal="2"
        className="mt-14 flex flex-col gap-10 md:flex-row md:items-end md:justify-between"
      >
        <a
          href={`mailto:${profile.email}`}
          className="group inline-flex items-center gap-4 self-start text-lg font-medium tracking-tight sm:text-2xl md:text-3xl"
        >
          <span className="u-link">{profile.email}</span>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-fg text-bg transition-[rotate,background-color] duration-500 ease-out-soft group-hover:rotate-45 group-hover:bg-accent md:size-12">
            <ArrowUpRight className="size-4 md:size-5" />
          </span>
        </a>

        <ul className="flex flex-wrap gap-x-7 gap-y-2 text-sm text-muted">
          {profile.socials.map((social) => (
            <li key={social.label}>
              <ExternalLink href={social.href} className="hover:text-fg">
                {social.label}
              </ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
