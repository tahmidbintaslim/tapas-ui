import { FeatureCardMotion } from "@/components/custom/feature-card/feature-card-motion";
import { Copy } from "lucide-react";

export default function Page() {
  return (
    <FeatureCardMotion
      title="Copy and paste"
      description="Install with one command, then edit the code like any other file in your project."
      icon={Copy}
      badge="New"
      ctaText="Learn more"
      className="w-full max-w-sm"
    />
  );
}
