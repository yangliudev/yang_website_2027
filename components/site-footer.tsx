import Link from "next/link";
import { cacheLife } from "next/cache";
import { profile } from "@/lib/content";

/** Captured into the static shell and refreshed daily, so it rolls over on New Year's. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export function SiteFooter() {
  return (
    <footer className="shell">
      <div className="flex flex-col gap-4 border-t border-line py-8 font-mono text-[11px] tracking-wide text-muted uppercase sm:flex-row sm:items-center sm:justify-between">
        <p>
          © <CurrentYear /> {profile.name}
        </p>
        <nav aria-label="Footer" className="flex items-center gap-6">
          <Link href="/privacy-policy" className="transition-colors hover:text-fg">
            Privacy Policy
          </Link>
          <a href="#top" className="transition-colors hover:text-fg">
            Back to top ↑
          </a>
        </nav>
      </div>
    </footer>
  );
}
