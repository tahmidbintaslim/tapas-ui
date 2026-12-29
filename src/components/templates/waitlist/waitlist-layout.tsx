import type * as React from "react";
import { WaitlistStatus } from "@/components/custom/waitlist-status/waitlist-status";
import type { FaqTwoColumn } from "@/components/custom/faq-two-column/faq-two-column";
import type { FeatureRows } from "@/components/custom/feature-rows/feature-rows";
import type { FooterSimple } from "@/components/custom/footer-simple/footer-simple";
import type { HeroWaitlistProps } from "@/components/custom/hero-waitlist/hero-waitlist";
import type { NavbarFloating } from "@/components/custom/navbar-floating/navbar-floating";
import type { SocialProof } from "@/components/custom/social-proof/social-proof";
import type { WaitlistContent } from "./content";
import { NoteShot } from "./note-shot";

export interface WaitlistUi {
  Navbar: typeof NavbarFloating;
  // Plain and motion heroes differ only in their onSubmit signature, which templates never pass.
  Hero: React.ComponentType<Omit<HeroWaitlistProps, "onSubmit">>;
  SocialProof: typeof SocialProof;
  FeatureRows: typeof FeatureRows;
  Faq: typeof FaqTwoColumn;
  /** Optional launch clock under the social proof; the plain template leaves it out. */
  Countdown?: React.ComponentType<WaitlistContent["countdown"]>;
  Footer: typeof FooterSimple;
}

/** A complete pre-launch waitlist page. */
export function WaitlistLayout({ c, ui }: { c: WaitlistContent; ui: WaitlistUi }) {
  const { Navbar, Hero, SocialProof, Countdown, FeatureRows, Faq, Footer } = ui;
  return (
    <>
      <Navbar brand={c.brand.name} brandHref={c.brand.href} links={c.nav.links} action={c.nav.action} />
      <main>
        <Hero id="join" {...c.hero} />
        <SocialProof text={c.proof.text} people={c.proof.people.map((name) => ({ name }))} className="-mt-6 pb-8" />
        {Countdown && <Countdown {...c.countdown} />}
        <FeatureRows id="features" title={c.features.title} rows={c.features.rows.map((r, i) => ({ ...r, media: <NoteShot index={i} label={`Sample screen: ${r.label}`} /> }))} />
        <Faq id="faq" {...c.faq} />
      </main>
      <Footer brand={c.brand.name} {...c.footer} />
      <WaitlistStatus />
    </>
  );
}
