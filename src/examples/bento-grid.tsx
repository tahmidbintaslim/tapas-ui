import { BentoGrid } from "@/components/custom/bento-grid/bento-grid";
import { Accessibility, Moon, Terminal, Zap } from "lucide-react";

export default function Page() {
  return (
    <BentoGrid
      title="Why teams pick it"
      items={[
        {
          title: "One command",
          description: "Install any section with the shadcn CLI.",
          icon: <Terminal />,
          size: "large",
        },
        { title: "Fast", description: "Plain components, no runtime.", icon: <Zap /> },
        {
          title: "Accessible",
          description: "Semantic markup and labels.",
          icon: <Accessibility />,
        },
        {
          title: "Light and dark",
          description: "Uses your shadcn theme variables.",
          icon: <Moon />,
          size: "wide",
        },
      ]}
    />
  );
}
