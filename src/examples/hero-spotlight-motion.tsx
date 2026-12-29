import { HeroSpotlightMotion } from "@/components/custom/hero-spotlight/hero-spotlight-motion";

export default function Page() {
  return (
    <HeroSpotlightMotion
      titleAs="h2"
      eyebrow="Beta"
      title="Your product, under the spotlight"
      description="A grid canvas and a glow in your primary color. Sample copy."
      primaryAction={{ label: "Get started", href: "#start" }}
      secondaryAction={{ label: "See pricing", href: "#pricing" }}
    />
  );
}
