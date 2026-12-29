import { HeroThemeCycleMotion } from "@/components/custom/hero-theme-cycle/hero-theme-cycle-motion";

export default function Page() {
  return (
    <HeroThemeCycleMotion
      titleAs="h2"
      eyebrow="Themeable"
      title="Your theme, not ours"
      accentWord="theme"
      description="The accent word, badge and buttons follow --primary. Sample copy."
      primaryAction={{ label: "Get started", href: "#start" }}
      secondaryAction={{ label: "Theming docs", href: "#theming" }}
    />
  );
}
