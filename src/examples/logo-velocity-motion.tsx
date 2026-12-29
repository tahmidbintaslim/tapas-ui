import { LogoVelocityMotion } from "@/components/custom/logo-velocity/logo-velocity-motion";
import { Blocks, Braces, Layers, Palette, Triangle, Wind } from "lucide-react";

const logos = [
  {
    name: "Next.js",
    logo: (
      <>
        <Triangle />
        Next.js
      </>
    ),
  },
  {
    name: "React",
    logo: (
      <>
        <Blocks />
        React
      </>
    ),
  },
  {
    name: "Tailwind CSS",
    logo: (
      <>
        <Wind />
        Tailwind CSS
      </>
    ),
  },
  {
    name: "shadcn/ui",
    logo: (
      <>
        <Layers />
        shadcn/ui
      </>
    ),
  },
  {
    name: "TypeScript",
    logo: (
      <>
        <Braces />
        TypeScript
      </>
    ),
  },
  {
    name: "Your theme",
    logo: (
      <>
        <Palette />
        Your theme
      </>
    ),
  },
];

export default function Page() {
  return <LogoVelocityMotion title="Works with your stack" logos={logos} />;
}
