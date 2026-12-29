import { FlowBeamsMotion } from "@/components/custom/flow-beams/flow-beams-motion";
import { Database, MousePointerClick, Rocket, Send } from "lucide-react";

const sampleFlow = [
  {
    icon: <MousePointerClick />,
    label: "Visitor signs up",
    description: "From the form in your hero.",
  },
  { icon: <Database />, label: "Email is stored", description: "In your own database." },
  { icon: <Send />, label: "Welcome goes out", description: "Through your mail provider." },
  { icon: <Rocket />, label: "You launch", description: "To a list that asked for it." },
];

export default function Page() {
  return (
    <FlowBeamsMotion
      title="How a signup reaches you"
      description="Sample flow for a made-up product."
      nodes={sampleFlow}
    />
  );
}
