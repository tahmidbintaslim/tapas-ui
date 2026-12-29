import { ChangelogMotion } from "@/components/custom/changelog/changelog-motion";

const sampleChangelog = [
  {
    date: "2026-11-03",
    version: "0.3.0",
    title: "Pricing, proof and features",
    items: [
      "Pricing table with a monthly/yearly switch",
      "Testimonials wall and stats band",
      "Feature grid and steps",
    ],
  },
  {
    date: "2026-11-02",
    version: "0.2.0",
    title: "Ten heroes",
    items: ["Every hero in plain and motion versions", "Live page builder on the site"],
  },
];

export default function Page() {
  return <ChangelogMotion entries={sampleChangelog} />;
}
