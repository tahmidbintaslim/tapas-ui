import { HeroPlatesMotion } from "@/components/custom/hero-plates/hero-plates-motion";

export default function Page() {
  return (
    <HeroPlatesMotion
      titleAs="h2"
      title="A whole page, plate by plate"
      description="Show what visitors get as a stack of sections. Sample copy."
      primaryAction={{ label: "Browse sections", href: "#sections" }}
      plates={["Navbar", "Hero", "Logo cloud", "Pricing", "FAQ", "Footer"].map((label) => ({
        label,
      }))}
    />
  );
}
