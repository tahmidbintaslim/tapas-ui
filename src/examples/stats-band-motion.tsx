import { StatsBandMotion } from "@/components/custom/stats-band/stats-band-motion";

const sampleStats = [
  { value: 12000, label: "Sample installs", suffix: "+" },
  { value: 99.9, label: "Sample uptime", suffix: "%", decimals: 1 },
  { value: 48, label: "Sample countries" },
  { value: 4.8, label: "Sample rating", decimals: 1 },
];

export default function Page() {
  return <StatsBandMotion title="By the numbers" description="Sample data." stats={sampleStats} />;
}
