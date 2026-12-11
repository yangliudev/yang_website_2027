import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "@/components/icons";
import { PageTransition } from "@/components/page-transition";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <PageTransition>
      <main className="shell flex min-h-[85svh] flex-col justify-end pt-40 pb-24">
        <p className="eyebrow fade-up">Error 404</p>
        <h1
          className="fade-up mt-6 font-serif text-[clamp(4rem,14vw,11rem)] leading-[0.9] tracking-[-0.03em]"
          style={{ animationDelay: "100ms" }}
        >
          Lost the <em>trail.</em>
        </h1>
        <p
          className="fade-up mt-8 max-w-md text-lg leading-relaxed text-muted"
          style={{ animationDelay: "200ms" }}
        >
          This page doesn&rsquo;t exist, or it wandered off somewhere.
        </p>
        <Link
          href="/"
          className="fade-up group mt-10 inline-flex items-center gap-2 self-start text-sm font-medium"
          style={{ animationDelay: "300ms" }}
        >
          <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
          <span className="u-link">Back home</span>
        </Link>
      </main>
    </PageTransition>
  );
}
