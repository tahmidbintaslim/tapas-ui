import { HeroSplitMotion } from "@/components/custom/hero-split/hero-split-motion";

function DemoScreen() {
  return (
    <div
      role="img"
      aria-label="Sample dashboard chart"
      className="rounded-xl border bg-card p-5 shadow-lg"
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">Weekly active users</span>
        <span className="text-xs text-muted-foreground">Sample data</span>
      </div>
      <div className="mt-6 flex h-40 items-end gap-2">
        {[38, 52, 46, 70, 64, 88, 80, 100].map((h, i) => (
          <span
            key={i}
            className="flex-1 rounded-t-md bg-primary"
            style={{ height: `${h}%`, opacity: 0.35 + i * 0.08 }}
          />
        ))}
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <HeroSplitMotion
      titleAs="h2"
      eyebrow="New"
      title="Know which features your users love"
      description="Product analytics without the setup. Sample copy."
      primaryAction={{ label: "Start free", href: "#start" }}
      secondaryAction={{ label: "Book a demo", href: "#demo" }}
      media={<DemoScreen />}
    />
  );
}
