import { InteractiveCardMotion } from "@/components/custom/interactive-card/interactive-card-motion";

export default function Page() {
  return (
    <InteractiveCardMotion
      title="Starter kit"
      description="Everything you need to launch, in one card."
      badge="Popular"
      actionText="Open"
      className="w-full max-w-sm"
    >
      <p className="text-sm text-muted-foreground">
        Put any content here: a list, an image or a form.
      </p>
    </InteractiveCardMotion>
  );
}
