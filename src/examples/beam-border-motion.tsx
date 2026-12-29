import { BeamBorderMotion } from "@/components/custom/beam-border/beam-border-motion";

export default function Page() {
  return (
    <BeamBorderMotion
      eyebrow="Sample offer"
      title="Ship the landing page this weekend"
      description="Copy the sections, keep the code, change anything. Sample copy."
      primaryAction={{ label: "Get started", href: "#start" }}
      secondaryAction={{ label: "Read the docs", href: "#docs" }}
    />
  );
}
