import { HeroMarqueeMotion } from "@/components/custom/hero-marquee/hero-marquee-motion";

export default function Page() {
  return (
    <HeroMarqueeMotion
      titleAs="h2"
      title="Used in projects of every size"
      description="Logos or names in an endless row. Sample names."
      primaryAction={{ label: "Get started", href: "#start" }}
      items={["Northwind", "Globex", "Initech", "Umbrella", "Hooli", "Stark", "Wayne"].map(
        (name) => ({ name }),
      )}
    />
  );
}
