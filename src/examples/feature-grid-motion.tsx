import { FeatureGridMotion } from "@/components/custom/feature-grid/feature-grid-motion";
import { Accessibility, Moon, Palette, Server, Terminal, Zap } from "lucide-react";

const sampleFeatures = [
  {
    title: "One command",
    description: "Install any section with the shadcn CLI.",
    icon: <Terminal />,
  },
  { title: "Your theme", description: "Sections read your shadcn tokens.", icon: <Palette /> },
  {
    title: "Server-first",
    description: "Plain sections render as server components.",
    icon: <Server />,
  },
  {
    title: "Accessible",
    description: "Semantic HTML and keyboard support.",
    icon: <Accessibility />,
  },
  { title: "Light and dark", description: "Every section works in both themes.", icon: <Moon /> },
  {
    title: "Optional motion",
    description: "Add the motion version where it helps.",
    icon: <Zap />,
  },
];

export default function Page() {
  return (
    <FeatureGridMotion
      title="Everything a launch page needs"
      description="Sample features."
      items={sampleFeatures}
    />
  );
}
