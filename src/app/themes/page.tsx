import { pageMeta } from "@/app/_site/meta";
import Link from "next/link";
import { SiteFooter } from "../_site/site-footer";
import { SiteHeader } from "../_site/site-header";
import { DOCS } from "../docs/_content";
import { ThemeBuilder } from "./_builder";

export const metadata = pageMeta(
  "Theme builder | Tapas UI",
  "Pick an accent, neutrals and radius, see real Tapas sections in your theme, and copy the shadcn globals.css. Contrast checked.",
  "/themes",
);

/** Real sections from the docs previews, so the theme is judged on what you will install. */
const PREVIEW = ["hero-waitlist", "feature-grid", "stats-band", "pricing-table", "testimonial-card", "faq"];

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
          {PREVIEW.map((slug) => (
            <div key={slug} className={DOCS[slug].narrow ? "grid place-items-center px-4 py-10" : undefined}>
              {DOCS[slug].preview}
            </div>
          ))}
        </ThemeBuilder>
      </main>
      <SiteFooter />
    </div>
  );
}
