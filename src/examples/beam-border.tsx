import { BeamBorder } from "@/components/custom/beam-border/beam-border";

export default function Page() {
  return (
    <BeamBorder
      eyebrow="Sample offer"
      title="Ship the landing page this weekend"
      description="Copy the sections, keep the code, change anything. Sample copy."
      primaryAction={{ label: "Get started", href: "#start" }}
      secondaryAction={{ label: "Read the docs", href: "#docs" }}
    />
  );
}
