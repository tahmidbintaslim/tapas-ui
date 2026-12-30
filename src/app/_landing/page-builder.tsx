"use client";

import { CtaBanner } from "@/components/custom/cta-banner/cta-banner";
import { Faq } from "@/components/custom/faq/faq";
import { FeatureGrid } from "@/components/custom/feature-grid/feature-grid";
import { Footer } from "@/components/custom/footer/footer";
import { Hero } from "@/components/custom/hero/hero";
import { HeroSplit } from "@/components/custom/hero-split/hero-split";
import { LogoCloud } from "@/components/custom/logo-cloud/logo-cloud";
import { Navbar } from "@/components/custom/navbar/navbar";
import { PricingCard } from "@/components/custom/pricing-card/pricing-card";
import { StatsBand } from "@/components/custom/stats-band/stats-band";
import { TestimonialsWall } from "@/components/custom/testimonials-wall/testimonials-wall";
import { cn } from "@/lib/utils";
import { Gauge, LineChart, Lock } from "lucide-react";
import { flushSync } from "react-dom";
import React from "react";
import { ThemeSwatches } from "../_site/theme-swatches";
import { useReducedMotionPref } from "../_site/use-reduced-motion";



type SectionId =
  | "navbar"
  | "hero"
  | "logos"
  | "features"
  | "stats"
  | "testimonials"
  | "pricing"
  | "faq"
  | "cta"
  | "footer";

const CHIPS: { id: SectionId; label: string }[] = [
  { id: "navbar", label: "Navbar" },
  { id: "hero", label: "Hero" },
  { id: "logos", label: "Logo cloud" },
  { id: "features", label: "Features" },
  { id: "stats", label: "Stats" },
  { id: "testimonials", label: "Testimonials" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
  { id: "cta", label: "CTA" },
  { id: "footer", label: "Footer" },
];

/** Sample chart for the split hero; labelled as sample data. */
function SampleChart() {
  return (
    <div
      role="img"
      aria-label="Sample chart"
      className="rounded-xl border bg-card p-4 shadow-sm"
    >
      <div className="flex h-28 items-end gap-1.5">
        {[40, 55, 48, 72, 66, 90, 84, 100].map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-t bg-primary"
            style={{ height: `${h}%`, opacity: 0.35 + i * 0.08 }}
          />
        ))}
      </div>
    </div>
  );
}

const hero = {
  titleAs: "h2" as const,
  eyebrow: "New: usage by feature",
  title: "Know which features your users love",
  description:
    "Product analytics without the setup. Drop in one script and see usage by feature.",
  primaryAction: { label: "Start free", href: "#start" },
  secondaryAction: { label: "Book a demo", href: "#demo" },
};

/** Renders one Tapas section of the made-up Acme Analytics site. */
function Section({
  id,
  heroLayout,
}: {
  id: SectionId;
  heroLayout: "centered" | "split";
}) {
  switch (id) {
    case "navbar":
      return (
        <Navbar
          brand="Acme Analytics"
          links={[
            { label: "Product", href: "#product" },
            { label: "Pricing", href: "#pricing" },
            { label: "Docs", href: "#docs" },
          ]}
          action={{ label: "Start free", href: "#start" }}
        />
      );
    case "hero":
      return heroLayout === "split" ? (
        <HeroSplit {...hero} media={<SampleChart />} className="px-6 py-12 lg:px-10" />
      ) : (
        <Hero {...hero} className="py-12" />
      );
    case "logos":
      return (
        <LogoCloud
          title="Sample logos: made-up teams"
          logos={["Northwind", "Globex", "Initech", "Umbrella", "Hooli"].map(
            (name) => ({ name }),
          )}
          className="py-8"
        />
      );
    case "features":
      return (
        <FeatureGrid
          title="Everything in one place"
          items={[
            {
              title: "Feature reports",
              description: "See which features people use.",
              icon: LineChart,
            },
            {
              title: "Fast queries",
              description: "Answers in under a second on sample data.",
              icon: Gauge,
            },
            {
              title: "Private by default",
              description: "No cookies, no personal data.",
              icon: Lock,
            },
          ]}
          className="py-10"
        />
      );
    case "stats":
      return (
        <StatsBand
          title="Acme by the numbers"
          description="Made-up figures for a made-up company."
          stats={[
            { value: 2400, label: "Sample teams", suffix: "+" },
            { value: 38, label: "Sample countries" },
            { value: 99.9, label: "Sample uptime", suffix: "%", decimals: 1 },
          ]}
          className="py-10"
        />
      );
    case "testimonials":
      return (
        <TestimonialsWall
          title="What teams say"
          description="Sample quotes from made-up people."
          items={[
            {
              quote: "We found our stickiest feature in a day.",
              author: "Maya R.",
              role: "Founder (sample)",
            },
            {
              quote: "Setup took one script tag.",
              author: "Leo K.",
              role: "Engineer (sample)",
            },
            {
              quote: "Finally, reports the whole team reads.",
              author: "Priya S.",
              role: "PM (sample)",
            },
          ]}
          className="py-10"
        />
      );
    case "pricing":
      return (
        <div className="mx-auto grid max-w-4xl gap-6 px-4 py-10 sm:px-8 md:grid-cols-3">
          <PricingCard
            name="Hobby"
            price={0}
            features={[
              { text: "1 project", included: true },
              { text: "Feature reports", included: false },
            ]}
            ctaText="Start free"
          />
          <PricingCard
            name="Pro"
            price={19}
            popular
            features={[
              { text: "10 projects", included: true },
              { text: "Feature reports", included: true },
            ]}
            ctaText="Start trial"
          />
          <PricingCard
            name="Team"
            price={49}
            features={[
              { text: "Unlimited projects", included: true },
              { text: "Feature reports", included: true },
            ]}
            ctaText="Contact sales"
          />
        </div>
      );
    case "faq":
      return (
        <Faq
          items={[
            {
              question: "Is there a free plan?",
              answer: "Yes. Hobby is free for one project.",
            },
            {
              question: "Can I cancel anytime?",
              answer: "Yes, from your billing page.",
            },
          ]}
        />
      );
    case "cta":
      return (
        <CtaBanner
          title="Start measuring today"
          description="Free for your first project."
          actionLabel="Start free"
          actionHref="#start"
        />
      );
    case "footer":
      return (
        <Footer
          brand="Acme Analytics"
          note="© Acme Analytics. Made-up company."
          columns={[
            {
              title: "Product",
              links: [
                { label: "Pricing", href: "#pricing" },
                { label: "Docs", href: "#docs" },
              ],
            },
            {
              title: "Company",
              links: [
                { label: "About", href: "#about" },
                { label: "Blog", href: "#blog" },
              ],
            },
          ]}
        />
      );
  }
}

/** The page builds itself once after load, then waits for the visitor. Ends within 4 seconds. */
const ASSEMBLY: { at: number; add?: SectionId; layout?: "split" }[] = [
  { at: 900, add: "logos" },
  { at: 1800, layout: "split" },
  { at: 2700, add: "features" },
  { at: 3400, add: "faq" },
];

/**
 * The landing page's live demo: a page built only from Tapas sections puts
 * itself together, then the visitor toggles sections, layout and color.
 */
export function PageBuilder() {
  const reduced = useReducedMotionPref() !== false;
  const viewport = React.useRef<HTMLDivElement>(null);
  const touched = React.useRef(false);
  const [on, setOn] = React.useState<Set<SectionId>>(
    () => new Set(["navbar", "hero", "pricing"]),
  );
  const [heroLayout, setHeroLayout] = React.useState<"centered" | "split">(
    "centered",
  );
  // Sections added by the opening sequence grow in with CSS. A view transition
  // would freeze the whole page for a moment the visitor did not ask for.
  const [assembled, setAssembled] = React.useState<SectionId[]>([]);

  React.useEffect(() => {
    if (reduced) return;
    const timers = ASSEMBLY.map((step) =>
      window.setTimeout(() => {
        if (touched.current) return;
        const { add } = step;
        if (add) {
          setAssembled((prev) => [...prev, add]);
          setOn((prev) => new Set(prev).add(add));
        }
        if (step.layout) setHeroLayout(step.layout);
      }, step.at),
    );
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [reduced]);

  // Changes run inside a view transition where the browser supports it, so
  // sections slide into their new places with no animation library. With
  // reduced motion, or without support, the page simply updates.
  const transition = (update: () => void) => {
    touched.current = true;
    if (reduced || typeof document === "undefined" || !document.startViewTransition) return update();
    document.startViewTransition(() => flushSync(update));
  };
  const toggle = (id: SectionId) => {
    const adding = !on.has(id);
    transition(() => {
      flushSync(() => {
        setAssembled([]);
        setOn((prev) => {
          const next = new Set(prev);
          if (next.has(id)) next.delete(id);
          else next.add(id);
          return next;
        });
      });
      // Bring what was just added into the browser window.
      const el = viewport.current?.querySelector<HTMLElement>(`[data-section="${id}"]`);
      if (adding && el && viewport.current) viewport.current.scrollTop = el.offsetTop - 80;
    });
  };
  const active = CHIPS.filter((c) => on.has(c.id));

  return (
    <figure className="theme-showcase" onPointerDown={() => (touched.current = true)}>
      <div className="overflow-hidden rounded-2xl border bg-card shadow-[0_40px_120px_-40px_color-mix(in_oklch,var(--brand)_45%,transparent)] lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
        <div className="flex flex-col gap-4 border-b p-4 lg:gap-6 lg:border-r lg:border-b-0 lg:p-5">
          <div
            role="group"
            aria-label="Sections on the example page"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 py-1 lg:mx-0 lg:flex-col lg:gap-0.5 lg:overflow-visible lg:p-0"
          >
            {CHIPS.map((chip) => {
              const pressed = on.has(chip.id);
              return (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => toggle(chip.id)}
                  className={cn(
                    "group flex shrink-0 items-center justify-between gap-3 rounded-full border px-4 py-1.5 text-[15px] font-medium transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-brand max-lg:min-h-11 lg:rounded-md lg:border-transparent lg:px-2.5 lg:hover:bg-muted",
                    pressed ? "text-foreground max-lg:border-brand max-lg:bg-brand/15" : "text-muted-foreground",
                  )}
                >
                  {chip.label}
                  <span
                    aria-hidden="true"
                    className={cn("hidden h-5 w-8 rounded-full p-0.5 transition-colors lg:block", pressed ? "bg-brand" : "bg-foreground/20")}
                  >
                    <span className={cn("block size-4 rounded-full bg-background transition-transform motion-reduce:transition-none", pressed && "translate-x-3")} />
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] text-muted-foreground lg:mt-auto lg:flex-col lg:items-stretch lg:border-t lg:pt-5">
            <fieldset className="flex items-center gap-2 lg:block">
              <legend className="sr-only">Theme color for the example page</legend>
              <span aria-hidden="true">Theme</span>
              <ThemeSwatches name="builder-theme" defaultValue="orange" className="lg:mt-1.5 lg:-ml-1" />
            </fieldset>
            <div className="flex items-center gap-2 lg:justify-between">
              <label htmlFor="builder-hero-layout">Hero layout</label>
              <select
                id="builder-hero-layout"
                value={heroLayout}
                onChange={(e) => {
                  const value = e.target.value as "centered" | "split";
                  transition(() => setHeroLayout(value));
                }}
                className="rounded-md border bg-card px-2 py-1 text-base text-foreground focus-visible:outline-2 focus-visible:outline-brand max-lg:min-h-11"
              >
                <option value="centered">Centered</option>
                <option value="split">Split</option>
              </select>
            </div>
          </div>
        </div>
        <div
          ref={viewport}
          role="region"
          aria-label="Example page"
          tabIndex={0}
          className="relative h-[32rem] overflow-y-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand lg:h-[38rem]"
        >
          {/* inert: the demo's links go nowhere, so keep them out of tab order and the a11y tree. */}
          <div inert className="theme-demo light min-h-full bg-background text-foreground">
            {active.length === 0 ? (
              <p className="grid min-h-[32rem] place-items-center text-muted-foreground">
                Add a section to start your page.
              </p>
            ) : (
              active.map((chip) => (
                <div
                  key={chip.id}
                  data-section={chip.id}
                  // A name per section lets the view transition move each one to its new place.
                  style={{ viewTransitionName: `builder-${chip.id}` }}
                  className={cn("grid", chip.id === "logos" && "bg-muted/50", assembled.includes(chip.id) && "motion-safe:animate-[section-in_0.7s_cubic-bezier(0.16,1,0.3,1)]")}
                >
                  <div className="min-h-0 min-w-0 overflow-clip">
                    <Section id={chip.id} heroLayout={heroLayout} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      <figcaption className="mt-4 text-sm text-muted-foreground">
        Every part of this page is a Tapas section. Acme Analytics and its prices are made up.
      </figcaption>
    </figure>
  );
}
