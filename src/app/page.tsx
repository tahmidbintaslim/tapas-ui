import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, CreditCard, Inbox, MailCheck, Palette, PersonStanding, Server, ShieldCheck, User } from "lucide-react";
import { BeamBorderMotion } from "@/components/custom/beam-border/beam-border-motion";
import { CompareSliderMotion } from "@/components/custom/compare-slider/compare-slider-motion";
import { LogoVelocityMotion } from "@/components/custom/logo-velocity/logo-velocity-motion";
import { TextRevealMotion } from "@/components/custom/text-reveal/text-reveal-motion";
import { DotFieldMotion } from "@/components/custom/dot-field/dot-field-motion";
import { DeviceFrameMotion } from "@/components/custom/device-frame/device-frame-motion";
import { FlowBeamsMotion } from "@/components/custom/flow-beams/flow-beams-motion";
import { HeroWaitlist } from "@/components/custom/hero-waitlist/hero-waitlist";
import { MagneticCtaMotion } from "@/components/custom/magnetic-cta/magnetic-cta-motion";
import { NumberTickerMotion } from "@/components/custom/number-ticker/number-ticker-motion";
import { PricingCard } from "@/components/custom/pricing-card/pricing-card";
import { SpotlightCardsMotion } from "@/components/custom/spotlight-cards/spotlight-cards-motion";
import { StickyShowcaseMotion } from "@/components/custom/sticky-showcase/sticky-showcase-motion";
import { TerminalDemoMotion } from "@/components/custom/terminal-demo/terminal-demo-motion";
import Image from "next/image";
import Link from "next/link";
import { GITHUB_URL, GOOD_FIRST_ISSUES_URL } from "./_site/links";
import { SECTIONS, getSection } from "./_site/sections";
import { SiteFooter } from "./_site/site-footer";
import { SiteHeader } from "./_site/site-header";
import { Compare } from "./_landing/compare";
import { HeroCanvas } from "./_landing/hero-canvas";
import { HeroMark } from "./_landing/hero-mark";
import { Jobs } from "./_landing/jobs";
import { LaunchDemo } from "./_landing/launch-demo";
import { PageBuilder } from "./_landing/page-builder";
import { Playground } from "./_landing/playground";
import { Pricing } from "./_landing/pricing";
import { StartWith } from "./_landing/start-with";
import { PLAYGROUND } from "./_landing/playground-data";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { JsonLd } from "./_site/json-ld";
import { Reveal } from "./_site/reveal";
import { TemplateCard } from "./_site/template-card";
import { TEMPLATES } from "./_site/templates";

export const metadata = { alternates: { canonical: "/" } };


/** What a launch page has to do, and the sections that do it. */
const JOBS = [
  { title: "Collect sign-ups", body: "Forms that post to your API.", slugs: ["hero-waitlist", "newsletter", "coming-soon"] },
  { title: "Price it and get paid", body: "Any checkout link, monthly or yearly.", slugs: ["pricing-table", "comparison-table", "pricing-card"] },
  { title: "Explain the product", body: "Heroes and layouts for your product.", slugs: ["hero-split", "feature-rows", "bento-grid"] },
  { title: "Answer questions, earn trust", body: "FAQ, quotes and numbers.", slugs: ["faq", "testimonials-wall", "stats-band"] },
];

/** Launch-day work each section already does. Facts about the code, not usage numbers. */
const DONE = [
  { title: "Stores emails", description: "Forms post to your API route, even without JavaScript.", icon: <Inbox /> },
  { title: "Takes payments", description: "Pricing buttons take any checkout link.", icon: <CreditCard /> },
  { title: "Blocks spam", description: "A hidden field catches bots. No puzzles.", icon: <ShieldCheck /> },
  { title: "Accessible", description: "Keyboard, reduced motion and AA contrast.", icon: <PersonStanding /> },
  { title: "Uses your theme", description: "Sections pick up your colors and radius.", icon: <Palette /> },
  { title: "Agent-ready", description: "Claude Code, Codex and Cursor can install them.", icon: <Bot /> },
];

/** What happens when a visitor joins, using the real waitlist route in the demo sites. */
const FLOW = [
  { icon: <User />, label: "Visitor", description: "Types an email" },
  { icon: <Inbox />, label: "Waitlist section", description: "Plain HTML form" },
  { icon: <Server />, label: "Your API route", description: "Checks it, drops bots" },
  { icon: <MailCheck />, label: "Your email list", description: "Resend, or any service" },
];

/** Three steps from install to launch, each shown with real sections. */
function showcaseSteps() {
  return [
    {
      title: "Install a section",
      description: "One command copies the component into your project. It is your code now.",
      media: (
        <TerminalDemoMotion
          label="Terminal"
          lines={[
            { kind: "command", text: "npx shadcn@latest add https://tapas.tahmid.space/r/hero-waitlist.json" },
            { kind: "output", text: "✔ Checking registry." },
            { kind: "output", text: "✔ Installing dependencies." },
            { kind: "output", text: "✔ Installed hero-waitlist" },
          ]}
        />
      ),
    },
    {
      title: "Point it at your API",
      description: "Set the form action and the checkout link. Your theme does the rest.",
      media: (
        <DeviceFrameMotion url="yourproduct.com">
          <div className="theme-demo light bg-background text-foreground">
            <HeroWaitlist titleAs="h2" eyebrow="Private beta" title="Be first in line" description="One email when we launch. Sample copy." action="/api/waitlist" className="py-12" />
          </div>
        </DeviceFrameMotion>
      ),
    },
    {
      title: "Ship it",
      description: "Sign-ups land in your list, and the page works on every screen.",
      media: (
        <DeviceFrameMotion device="phone">
          <div className="theme-demo light flex min-h-full items-center bg-background p-4 text-foreground">
            <PricingCard
              name="Pro"
              description="Sample plan"
              price={19}
              period="month"
              ctaText="Start trial"
              popular
              features={[
                { text: "Unlimited projects", included: true },
                { text: "Priority support", included: true },
              ]}
            />
          </div>
        </DeviceFrameMotion>
      ),
    },
  ];
}

const DEMOS = [
  { name: "Ledgerline", href: "/examples/ledgerline", body: "Invoicing for freelancers. Three pages, plain sections, no animation library." },
  { name: "Patchnote", href: "/examples/patchnote", body: "AI release notes. One page built from the motion sections." },
  { name: "Stackwise", href: "/examples/stackwise", body: "An AI dependency agent. WebGL hero, pricing page and comparison table." },
];

/** Real component source for the playground's code tab, read at build time. */
function playgroundSources() {
  const read = (slug: string, file: string) =>
    readFileSync(join(process.cwd(), "src", "components", "custom", slug, `${file}.tsx`), "utf8");
  return Object.fromEntries(PLAYGROUND.map((p) => [p.slug, { plain: read(p.slug, p.slug), motion: read(p.slug, `${p.slug}-motion`) }]));
}

/** One section in two themes, for the compare slider: only the CSS variables differ. */
function ThemedWaitlist({ vars, label }: { vars: Record<string, string>; label: string }) {
  return (
    <div className="theme-demo light bg-background text-foreground" style={vars as React.CSSProperties}>
      <HeroWaitlist titleAs="h2" eyebrow={label} title="Be first in line" description="One email when we launch. Sample copy." action="/api/waitlist" className="py-14" />
    </div>
  );
}

export default function Home() {
  return (
    // The landing page is always dark, whatever the visitor's theme; the docs follow their choice.
    <div className="dark min-h-screen bg-background text-foreground [color-scheme:dark]">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SoftwareSourceCode",
          name: "Tapas UI",
          description: "Free, open-source launch page sections for Next.js and shadcn/ui: waitlist, pricing and checkout, wired up.",
          url: "https://tapas.tahmid.space",
          codeRepository: GITHUB_URL,
          programmingLanguage: ["TypeScript", "React"],
          license: "https://opensource.org/licenses/MIT",
        }}
      />
      <SiteHeader />
      <main>
        <HeroCanvas>
          {/* The hero is our own dot-field section: the grid answers the pointer, with a pause button. */}
          <DotFieldMotion
            className="pt-16 pb-14 [--primary-foreground:var(--brand-foreground)] [--primary:var(--saffron)] [--ring:var(--saffron)] sm:pt-20"
            title={
              <>
                <HeroMark />
                <span className="mt-8 block">
                  Launch pages that actually <span className="text-brand">work</span>.
                </span>
              </>
            }
            description={`${SECTIONS.length} free Next.js sections with working forms, checkout links and spam checks.`}
            primaryAction={{ label: "Browse sections", href: "/docs/sections" }}
            secondaryAction={{ label: "Install guide", href: "/docs/installation" }}
          >
            <div className="relative mt-10">
              <StartWith />
            </div>
            <LaunchDemo />
          </DotFieldMotion>
          {/* The product itself, live: real sections stacked into a page. */}
          <div className="mx-auto max-w-6xl px-4 pb-10 sm:px-6 lg:px-8">
            <h2 className="mb-5 text-center text-sm font-medium text-muted-foreground">
              Or stack real sections into a page, in your colors
            </h2>
            <PageBuilder />
          </div>
        </HeroCanvas>

        {/* Warm the new sections: they use shadcn tokens, so the landing page sets its own primary. */}
        <div className="[--primary-foreground:var(--brand-foreground)] [--primary:var(--saffron)] [--ring:var(--saffron)]">
          <LogoVelocityMotion
            className="border-t"
            title="Built for the stack you already use"
            logos={[{ name: "Next.js" }, { name: "React 19" }, { name: "shadcn/ui" }, { name: "Tailwind CSS v4" }, { name: "TypeScript" }, { name: "Motion" }, { name: "Server Components" }]}
          />

          <SpotlightCardsMotion className="py-24" title="Already done in every section" description="The launch-day work, included." items={DONE} />

          <TextRevealMotion
            className="border-t"
            text="Most landing page kits stop at how it looks. Tapas sections also do the launch-day work: the form stores the email, the button takes the payment, and the page still reads with JavaScript off."
          />

          <section aria-labelledby="compare-title" className="border-t">
            <Reveal className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
              <h2 id="compare-title" className="max-w-2xl text-4xl leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-[44px]">
                How it compares.
              </h2>
              <p className="mt-4 mb-12 max-w-2xl text-pretty text-muted-foreground">
                All good kits, for different jobs.
              </p>
              <Compare sections={SECTIONS.length} templates={TEMPLATES.length} />
            </Reveal>
          </section>

          <FlowBeamsMotion
            className="border-t py-24"
            title="What happens when someone joins"
            description="The same path the three demo sites use, end to end."
            nodes={FLOW}
          />

          <StickyShowcaseMotion className="border-t" title="From install to launch" description="Three steps, each with real sections." steps={showcaseSteps()} />

          <section aria-labelledby="theme-title" className="mx-auto max-w-5xl border-t px-4 py-24 text-center">
            <h2 id="theme-title" className="text-3xl font-bold tracking-tight text-balance">
              Your theme, not ours
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-pretty text-muted-foreground">
              The same waitlist section with two shadcn themes. Drag the handle, or focus it and use the arrow keys.
            </p>
            <CompareSliderMotion
              className="mt-10 text-left"
              beforeLabel="Default shadcn"
              afterLabel="Your brand"
              before={<ThemedWaitlist label="Default" vars={{}} />}
              after={
                <ThemedWaitlist
                  label="Your brand"
                  vars={{ "--primary": "oklch(0.546 0.245 262.881)", "--primary-foreground": "oklch(0.985 0 0)", "--radius": "1.25rem" }}
                />
              }
            />
            <Link
              href="/themes"
              className="mt-8 inline-flex min-h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-medium hover:bg-muted focus-visible:outline-2 focus-visible:outline-brand"
            >
              Build your theme <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </section>

          <NumberTickerMotion
            className="border-t py-24"
            title="What's in the box"
            stats={[
              { value: SECTIONS.length, label: "Sections" },
              { value: SECTIONS.filter((s) => s.motionSlug).length, label: "With a motion version" },
              { value: TEMPLATES.length, label: "Page templates" },
              { value: DEMOS.length, label: "Working demo sites" },
            ]}
          />
        </div>

        {/* Sections by launch job */}
        <section aria-labelledby="jobs-title" className="border-t">
          <Reveal className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h2 id="jobs-title" className="max-w-2xl text-4xl leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-[44px]">
                Everything a launch page has to do.
              </h2>
              <Button asChild variant="outline" className="w-fit [@media(pointer:coarse)]:min-h-11">
                <Link href="/docs/sections">
                  View all {SECTIONS.length} sections
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <div className="mt-14">
              <Jobs
                jobs={JOBS.map(({ title, body, slugs }) => ({
                  title,
                  body,
                  sections: slugs.flatMap((slug) => getSection(slug) ?? []).map((s) => ({ slug: s.slug, title: s.title })),
                }))}
              />
            </div>
          </Reveal>
        </section>

        {/* Demo sites as proof */}
        <section aria-labelledby="demos-title" className="border-t">
          <Reveal className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
            <h2 id="demos-title" className="max-w-2xl text-4xl leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-[44px]">
              Three working sites, built only from these sections.
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              The companies are made up. The waitlist forms work.
            </p>
            <ul className="mt-12 grid gap-5 md:grid-cols-3">
              {DEMOS.map((d) => (
                <li key={d.name}>
                  <Link
                    href={d.href}
                    className="group flex h-full flex-col gap-3 rounded-2xl border bg-card p-6 transition-[border-color,translate] duration-300 hover:border-brand/50 focus-visible:outline-2 focus-visible:outline-brand motion-safe:hover:-translate-y-1"
                  >
                    <span className="mb-3 block aspect-[4/3] overflow-hidden rounded-xl border [container-type:size]">
                      <Image src={`/previews/site-${d.name.toLowerCase()}.jpg`} alt="" width={1280} height={2000} sizes="(min-width: 768px) 33vw, 100vw" className="site-pan h-auto w-full" />
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight">{d.name}</h3>
                    <p className="text-muted-foreground">{d.body}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-brand">
                      Open the site
                      <ArrowRight aria-hidden="true" className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Playground */}
        <section aria-labelledby="playground-title" className="border-t">
          <Reveal className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
            <h2 id="playground-title" className="max-w-2xl text-4xl leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-[44px]">
              Try it before you <span className="text-olive">install</span> it.
            </h2>
            <div className="mt-10">
              <Playground sources={playgroundSources()} />
            </div>
          </Reveal>
        </section>

        {/* Templates */}
        <section aria-labelledby="templates-title" className="border-t">
          <Reveal className="mx-auto max-w-7xl px-4 py-28 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <h2 id="templates-title" className="text-4xl leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-[44px]">
                  Or start from a <span className="text-saffron">whole page</span>.
                </h2>
              <Button asChild variant="outline" className="w-fit [@media(pointer:coarse)]:min-h-11">
                <Link href="/templates">
                  All templates
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {TEMPLATES.map((t) => (
                <li key={t.slug}>
                  <TemplateCard template={t} headingLevel="h3" compact />
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* Pricing */}
        <section aria-labelledby="pricing-title" className="border-t">
          <Reveal className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
            <h2 id="pricing-title" className="mx-auto max-w-2xl text-center text-4xl leading-tight font-semibold tracking-[-0.03em] text-balance sm:text-[44px]">
              Free to use. <span className="text-saffron">Pro</span> when you want whole pages.
            </h2>
            <div className="mt-12">
              <Pricing />
            </div>
          </Reveal>
        </section>

        {/* Final call to action */}
        <div className="border-t [--primary-foreground:var(--brand-foreground)] [--primary:var(--saffron)] [--ring:var(--saffron)]">
          <BeamBorderMotion
            className="py-24"
            title="Ship your launch page this week"
            description="Start with one section or a whole template. It is your code from the first command."
            primaryAction={{ label: "Read the docs", href: "/docs/installation" }}
            secondaryAction={{ label: "Browse templates", href: "/templates" }}
          />
        </div>

        {/* Open source */}
        <div className="border-t [--primary-foreground:var(--brand-foreground)] [--primary:var(--saffron)] [--ring:var(--saffron)]">
          <MagneticCtaMotion
            className="py-28"
            title="Open source. Add the next section."
            description="MIT licensed. Star the repo to follow along, or pick a good first issue."
            primaryAction={{ label: "Star on GitHub", href: GITHUB_URL }}
            secondaryAction={{ label: "See good first issues", href: GOOD_FIRST_ISSUES_URL }}
          />
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
