import { HeroPlates } from "@/components/custom/hero-plates/hero-plates";

export default function Page() {
  return (
    <HeroPlates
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
