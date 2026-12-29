import { Steps } from "@/components/custom/steps/steps";

const sampleSteps = [
  { title: "Pick a section", description: "Browse previews in your colors." },
  { title: "Run one command", description: "The shadcn CLI copies the code into your project." },
  { title: "Make it yours", description: "Edit it like any other file, then ship." },
];

export default function Page() {
  return <Steps title="How it works" steps={sampleSteps} />;
}
