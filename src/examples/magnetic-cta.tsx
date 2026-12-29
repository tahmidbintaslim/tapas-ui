import { MagneticCta } from "@/components/custom/magnetic-cta/magnetic-cta";

export default function Page() {
  return (
    <MagneticCta
      title="Ready when you are"
      description="One button, hard to miss. Sample copy."
      primaryAction={{ label: "Start building", href: "#start" }}
      secondaryAction={{ label: "or read the docs first", href: "#docs" }}
    />
  );
}
