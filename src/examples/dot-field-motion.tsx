import { DotFieldMotion } from "@/components/custom/dot-field/dot-field-motion";

export default function Page() {
  return (
    <DotFieldMotion
      titleAs="h2"
      eyebrow="Beta"
      title="A quiet grid that notices you"
      description="Dots swell and brighten around the pointer. Sample copy."
      primaryAction={{ label: "Get started", href: "#start" }}
      secondaryAction={{ label: "See pricing", href: "#pricing" }}
    />
  );
}
