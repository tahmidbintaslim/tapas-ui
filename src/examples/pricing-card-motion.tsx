import { PricingCardMotion } from "@/components/custom/pricing-card/pricing-card-motion";

export default function Page() {
  return (
    <PricingCardMotion
      name="Pro"
      description="For growing teams"
      price={19}
      popular
      features={[
        { text: "10 projects", included: true },
        { text: "Priority support", included: true },
        { text: "Custom domain", included: false },
      ]}
      ctaText="Start trial"
      className="w-full max-w-sm"
    />
  );
}
