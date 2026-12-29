import { HeroMotion } from "@/components/custom/hero/hero-motion";

export default function Page() {
  return (
    <HeroMotion
      titleAs="h2"
      eyebrow="New"
      title="Ship your landing page today"
      description="Copy the sections you need and make them yours."
      primaryAction={{ label: "Get started", href: "#start" }}
      secondaryAction={{ label: "Learn more", href: "#more" }}
    />
  );
}
