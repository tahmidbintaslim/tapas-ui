import { NumberTickerMotion } from "@/components/custom/number-ticker/number-ticker-motion";

const stats = [
  { value: 1280, label: "Waitlist signups (sample)" },
  { value: 38.5, label: "Visitor to signup (sample)", suffix: "%", decimals: 1 },
  { value: 412, label: "Checkouts (sample)" },
  { value: 6, label: "Days from idea to launch (sample)" },
];

export default function Page() {
  return (
    <NumberTickerMotion title="Launch week, in numbers" description="Sample data." stats={stats} />
  );
}
