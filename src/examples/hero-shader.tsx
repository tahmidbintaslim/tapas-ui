import { HeroShader } from "@/components/custom/hero-shader/hero-shader";

export default function Page() {
  return (
    <HeroShader
      titleAs="h2"
      eyebrow="Beta"
      title="A hero that moves like light on water"
      description="A WebGL gradient in your primary color. Sample copy."
      primaryAction={{ label: "Get started", href: "#start" }}
    />
  );
}
