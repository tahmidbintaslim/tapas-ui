import { pageMeta } from "@/app/_site/meta";
import Link from "next/link";
import { SiteFooter } from "../_site/site-footer";
import { SiteHeader } from "../_site/site-header";
import FaqExample from "@/examples/faq";
import FeatureGridExample from "@/examples/feature-grid";
import HeroWaitlistExample from "@/examples/hero-waitlist";
import PricingTableExample from "@/examples/pricing-table";
import StatsBandExample from "@/examples/stats-band";
import TestimonialCardExample from "@/examples/testimonial-card";
import { WaitlistStatus } from "@/components/custom/waitlist-status/waitlist-status";
import { ThemeBuilder } from "./_builder";

export const metadata = pageMeta(
  "Theme builder | Tapas UI",
  "Pick an accent, neutrals and radius, see real Tapas sections in your theme, and copy the shadcn globals.css. Contrast checked.",
  "/themes",
);

/** The previews are real sections from the docs examples, so the theme is judged on what you will install. */
export default function ThemesPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader showThemeToggle />
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <header className="mb-10 max-w-2xl space-y-3">
          <h1 className="text-4xl font-semibold tracking-tight">Theme builder</h1>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Pick an accent, neutrals and radius. The sections below are the real components, so what you see is what you
            install. Copy the CSS into your shadcn <code className="font-mono text-base">globals.css</code>.{" "}
            <Link href="/docs/colors" className="text-foreground underline underline-offset-4 hover:text-brand">
              What each variable does
            </Link>
          </p>
        </header>
        <ThemeBuilder>
          <HeroWaitlistExample />
          <FeatureGridExample />
          <StatsBandExample />
          <PricingTableExample />
          <div className="grid place-items-center px-4 py-10">
            <TestimonialCardExample />
          </div>
          <FaqExample />
        </ThemeBuilder>
      </main>
      <SiteFooter />
      <WaitlistStatus />
    </div>
  );
}
