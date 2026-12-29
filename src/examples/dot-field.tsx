import { DotField } from "@/components/custom/dot-field/dot-field";

export default function Page() {
  return (
    <DotField
      titleAs="h2"
      eyebrow="Beta"
      title="A quiet grid that notices you"
      description="Dots swell and brighten around the pointer. Sample copy."
      primaryAction={{ label: "Get started", href: "#start" }}
      secondaryAction={{ label: "See pricing", href: "#pricing" }}
    />
  );
}
