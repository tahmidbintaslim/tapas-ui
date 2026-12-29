import { SpotlightCardsMotion } from "@/components/custom/spotlight-cards/spotlight-cards-motion";
import { CreditCard, Mail, Palette, ShieldCheck, Terminal, Zap } from "lucide-react";

const sampleSpotlightCards = [
  {
    title: "Stores emails",
    description: "The waitlist form posts to your own route. Sample feature.",
    icon: <Mail />,
  },
  {
    title: "Takes a checkout link",
    description: "Point any plan's button at your payment page.",
    icon: <CreditCard />,
  },
  {
    title: "Blocks spam",
    description: "A honeypot field catches bots without a puzzle.",
    icon: <ShieldCheck />,
  },
  {
    title: "One command",
    description: "Install any section with the shadcn CLI.",
    icon: <Terminal />,
  },
  {
    title: "Your theme",
    description: "Every color comes from your shadcn tokens.",
    icon: <Palette />,
  },
  {
    title: "Optional motion",
    description: "Add the motion file where it helps, skip it where it doesn't.",
    icon: <Zap />,
  },
];

export default function Page() {
  return (
    <SpotlightCardsMotion
      title="Built for launch day"
      description="Sample features."
      items={sampleSpotlightCards}
    />
  );
}
