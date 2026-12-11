import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "@/components/icons";
import { policies, profile, type ProjectSlug } from "@/lib/content";

function A({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className="u-link text-fg"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
    </a>
  );
}

function List({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, i) => (
        <li key={i} className="grid grid-cols-[1.25rem_minmax(0,1fr)] leading-6">
          <span aria-hidden className="mt-[11px] h-px w-2.5 bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Shared privacy policy document. Section ids are prefixed with the app slug:
 * with Cache Components, recently visited pages stay mounted (hidden), so two
 * policies can be in the DOM at once and plain ids would collide.
 */
export function PrivacyPolicy({ slug }: { slug: ProjectSlug }) {
  const { app, effective, effectiveLabel } = policies[slug];
  const anchor = (key: string) => `${slug}-${key}`;

  const sections: { key: string; title: string; body: ReactNode }[] = [
    {
      key: "collection",
      title: "Information Collection and Use",
      body: (
        <>
          <p>
            For a better experience, while using our service, I may require you
            to provide certain personally identifiable information. The
            information will be retained on your device and is not collected by
            me in any way.
          </p>
          <p>
            The app does use third-party services that may collect information
            to identify you.
          </p>
          <p>
            Here are the privacy policies of the third-party service providers
            used by the app:
          </p>
          <List
            items={[
              <A key="gps" href="https://www.google.com/policies/privacy/">
                Google Play Services
              </A>,
            ]}
          />
        </>
      ),
    },
    {
      key: "log-data",
      title: "Log Data",
      body: (
        <p>
          In case of an error in the app, I collect data and information on your
          phone called Log Data. This may include information such as your
          device Internet Protocol (&quot;IP&quot;) address, device name,
          operating system version, the configuration of the app when utilizing
          my service, and other statistics.
        </p>
      ),
    },
    {
      key: "cookies",
      title: "Cookies",
      body: (
        <>
          <p>
            Cookies are small files commonly used as anonymous unique
            identifiers. These are sent to your browser and stored on your
            device&apos;s memory.
          </p>
          <p>
            This service does not explicitly use cookies. However, third-party
            libraries in the app may use cookies to collect information and
            improve their services.
          </p>
        </>
      ),
    },
    {
      key: "service-providers",
      title: "Service Providers",
      body: (
        <>
          <p>
            I may employ third-party companies and individuals for the following
            reasons:
          </p>
          <List
            items={[
              "To facilitate our service;",
              "To provide the service on our behalf;",
              "To perform service-related tasks;",
              "To help analyze how our service is used.",
            ]}
          />
          <p>
            These third parties have access to your personal information only to
            perform their tasks, and they are obligated not to disclose or use
            it for any other purpose.
          </p>
        </>
      ),
    },
    {
      key: "security",
      title: "Security",
      body: (
        <p>
          I value your trust in providing us with your personal information.
          While we strive to use commercially acceptable means to protect it,
          please remember that no method of transmission over the internet or
          electronic storage is 100% secure.
        </p>
      ),
    },
    {
      key: "links",
      title: "Links to Other Sites",
      body: (
        <p>
          This service may contain links to other sites. If you click on a
          third-party link, you will be directed to that site. I advise you to
          review the privacy policy of these external sites as I have no control
          over their content.
        </p>
      ),
    },
    {
      key: "children",
      title: "Children's Privacy",
      body: (
        <p>
          This service does not address anyone under the age of 13. I do not
          knowingly collect personally identifiable information from children
          under 13. If I discover that a child under 13 has provided me with
          personal information, I will delete it immediately.
        </p>
      ),
    },
    {
      key: "changes",
      title: "Changes to This Privacy Policy",
      body: (
        <>
          <p>
            I may update this privacy policy from time to time. You are advised
            to review this page periodically for any changes. Any updates will
            be posted here.
          </p>
          <p>This policy is effective as of {effective}.</p>
        </>
      ),
    },
    {
      key: "contact",
      title: "Contact Us",
      body: (
        <p>
          If you have any questions or suggestions about my privacy policy, feel
          free to contact me at{" "}
          <A href={`mailto:${profile.email}`}>{profile.email}</A>.
        </p>
      ),
    },
  ];

  return (
    <main className="shell pt-36 pb-24 md:pt-44">
      <nav aria-label="Breadcrumb" className="eyebrow fade-up flex items-center gap-2">
        <Link
          href="/privacy-policy"
          className="group inline-flex items-center gap-2 transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-3.5 transition-transform duration-300 group-hover:-translate-x-0.5" />
          Privacy Policy
        </Link>
        <span aria-hidden className="text-faint">
          /
        </span>
        <span aria-current="page" className="text-fg">
          {app}
        </span>
      </nav>

      <h1
        className="fade-up mt-6 max-w-4xl font-serif text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] tracking-[-0.025em] text-balance"
        style={{ animationDelay: "100ms" }}
      >
        Privacy Policy for <em>{app}</em>
      </h1>
      <p className="eyebrow fade-up mt-8" style={{ animationDelay: "200ms" }}>
        Effective <time dateTime={effective}>{effectiveLabel}</time>
      </p>

      <div className="mt-16 grid gap-12 border-t border-line pt-12 md:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] md:gap-16">
        <nav
          aria-label="On this page"
          className="hidden md:sticky md:top-28 md:block md:self-start"
        >
          <p className="eyebrow">On this page</p>
          <ol className="mt-5 space-y-2.5 text-sm">
            {sections.map((section, i) => (
              <li key={section.key}>
                <a
                  href={`#${anchor(section.key)}`}
                  className="grid grid-cols-[1.75rem_minmax(0,1fr)] text-muted transition-colors hover:text-fg"
                >
                  <span className="pt-0.5 font-mono text-[11px] text-faint">
                    {pad(i + 1)}
                  </span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-2xl text-[15px] leading-relaxed text-pretty text-fg/80">
          <div
            className="fade-up space-y-4 text-lg leading-relaxed text-fg"
            style={{ animationDelay: "300ms" }}
          >
            <p>
              {profile.name} built the {app} app as a free app. This service is
              provided by {profile.name} at no cost and is intended for use as
              is.
            </p>
            <p>
              This page informs visitors of my policies regarding the
              collection, use, and disclosure of personal information if anyone
              uses my service.
            </p>
            <p>
              If you choose to use my service, you agree to the collection and
              use of information in relation to this policy.
            </p>
          </div>

          {sections.map((section, i) => (
            <section
              key={section.key}
              id={anchor(section.key)}
              aria-labelledby={`${anchor(section.key)}-title`}
              data-reveal
              className="mt-14 scroll-mt-28 space-y-4"
            >
              <h2
                id={`${anchor(section.key)}-title`}
                className="flex items-baseline gap-4 font-serif text-3xl leading-tight text-fg"
              >
                <span className="font-mono text-xs text-faint">{pad(i + 1)}</span>
                {section.title}
              </h2>
              {section.body}
            </section>
          ))}

          <p className="mt-20 border-t border-line pt-8 text-sm text-muted">
            This privacy policy page was created at{" "}
            <A href="https://privacypolicytemplate.net">Privacy Policy Template</A>{" "}
            and modified/generated by{" "}
            <A href="https://app-privacy-policy-generator.nisrulz.com/">
              App Privacy Policy Generator
            </A>
            .
          </p>
        </div>
      </div>
    </main>
  );
}
