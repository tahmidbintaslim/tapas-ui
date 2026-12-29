import { HeroCommandMotion } from "@/components/custom/hero-command/hero-command-motion";

export default function Page() {
  return (
    <HeroCommandMotion
      titleAs="h2"
      title="Install a section in one line"
      description="Then edit it like any other file in your project."
      command="npx shadcn@latest add https://tapas.tahmid.space/r/hero.json"
      primaryAction={{ label: "Read the docs", href: "#docs" }}
    />
  );
}
