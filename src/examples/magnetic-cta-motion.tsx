import { MagneticCtaMotion } from "@/components/custom/magnetic-cta/magnetic-cta-motion";

export default function Page() {
  return (
    <MagneticCtaMotion
      title="Ready when you are"
      description="One button, hard to miss. Sample copy."
      primaryAction={{ label: "Start building", href: "#start" }}
      secondaryAction={{ label: "or read the docs first", href: "#docs" }}
    />
  );
}
