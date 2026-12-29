import { PriceMorphMotion } from "@/components/custom/price-morph/price-morph-motion";

const plans = [
  {
    name: "Solo",
    description: "For one product",
    monthly: 9,
    yearly: 84,
    features: ["1 site", "All sections", "Email support"],
    cta: { label: "Choose Solo", href: "#solo" },
  },
  {
    name: "Studio",
    description: "For several launches",
    monthly: 29,
    yearly: 276,
    featured: true,
    features: ["10 sites", "All templates", "Priority support"],
    cta: { label: "Choose Studio", href: "#studio-monthly", yearlyHref: "#studio-yearly" },
  },
  {
    name: "Team",
    description: "For agencies",
    monthly: 79,
    yearly: 756,
    features: ["Unlimited sites", "Shared themes", "Onboarding call"],
    cta: { label: "Choose Team", href: "#team" },
  },
];

export default function Page() {
  return (
    <PriceMorphMotion title="Simple pricing" description="Sample plans and prices." plans={plans} />
  );
}
