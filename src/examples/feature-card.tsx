import { FeatureCard } from "@/components/custom/feature-card/feature-card";
import { Copy } from "lucide-react";

export default function Page() {
  return (
    <FeatureCard
      title="Copy and paste"
      description="Install with one command, then edit the code like any other file in your project."
      icon={Copy}
      badge="New"
      ctaText="Learn more"
      className="w-full max-w-sm"
    />
  );
}
