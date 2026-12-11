import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { PageTransition } from "@/components/page-transition";
import { policies, projects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Learn how your data is handled in Yang Liu's mobile apps.",
};

export default function PrivacyPolicyIndex() {
  return (
    <PageTransition>
      <main className="shell pt-36 pb-28 md:pt-44">
        <Link
          href="/"
          className="eyebrow fade-up group inline-flex items-center gap-2 transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
          Home
        </Link>

        <h1
          className="fade-up mt-6 font-serif text-[clamp(3.5rem,11vw,9rem)] leading-[0.9] tracking-[-0.03em]"
          style={{ animationDelay: "100ms" }}
        >
          Privacy <em>Policy</em>
        </h1>
        <p
          className="fade-up mt-8 max-w-md text-lg leading-relaxed text-muted"
          style={{ animationDelay: "200ms" }}
        >
          Learn how your data is handled in my mobile apps.
        </p>

        <ul
          className="fade-up mt-20 border-t border-line"
          style={{ animationDelay: "320ms" }}
        >
          {projects.map((project, i) => (
            <li key={project.slug} className="border-b border-line">
              <Link
                href={`/privacy-policy/${project.slug}`}
                className="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-6 py-8 md:gap-10 md:py-10"
              >
                <span className="font-mono text-xs text-faint">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="block font-serif text-4xl tracking-tight transition-transform duration-500 ease-out-soft group-hover:translate-x-2 md:text-5xl">
                    {project.name}
                  </span>
                  <span className="mt-2 block text-sm text-muted">
                    Effective {policies[project.slug].effectiveLabel}
                  </span>
                </span>
                <span className="grid size-11 place-items-center rounded-full border border-line transition-colors duration-300 group-hover:border-fg group-hover:bg-fg group-hover:text-bg md:size-12">
                  <ArrowRight className="size-4 transition-[rotate] duration-500 ease-out-soft group-hover:-rotate-45" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </PageTransition>
  );
}
