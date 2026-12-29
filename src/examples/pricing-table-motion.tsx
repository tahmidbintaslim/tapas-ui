import { PricingTableMotion } from "@/components/custom/pricing-table/pricing-table-motion";

const samplePlans = [
  {
    name: "Hobby",
    description: "For side projects",
    monthly: 0,
    yearly: 0,
    features: ["1 project", "Community support"],
    cta: { label: "Start free", href: "#start" },
  },
  {
    name: "Pro",
    description: "For growing products",
    monthly: 19,
    yearly: 190,
    popular: true,
    features: ["10 projects", "Feature reports", "Email support"],
    cta: { label: "Start trial", href: "#trial" },
  },
  {
    name: "Team",
    description: "For companies",
    monthly: 49,
    yearly: 490,
    features: ["Unlimited projects", "SSO", "Priority support"],
    cta: { label: "Contact sales", href: "#sales" },
  },
];

export default function Page() {
  return (
    <PricingTableMotion
      title="Simple pricing"
      description="Sample prices."
      plans={samplePlans}
      yearlyNote="2 months free"
    />
  );
}
