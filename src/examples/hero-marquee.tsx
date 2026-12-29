import { HeroMarquee } from "@/components/custom/hero-marquee/hero-marquee";

export default function Page() {
  return (
    <HeroMarquee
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
