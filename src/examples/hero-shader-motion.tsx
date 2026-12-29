import { HeroShaderMotion } from "@/components/custom/hero-shader/hero-shader-motion";

export default function Page() {
  return (
    <HeroShaderMotion
      titleAs="h2"
      eyebrow="Beta"
      title="A hero that moves like light on water"
      description="A WebGL gradient in your primary color. Sample copy."
      primaryAction={{ label: "Get started", href: "#start" }}
    />
  );
}
