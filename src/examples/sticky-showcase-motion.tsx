import { StickyShowcaseMotion } from "@/components/custom/sticky-showcase/sticky-showcase-motion";

function Screen({ children }: { children: React.ReactNode }) {
  return <div className="overflow-hidden rounded-xl border bg-card shadow-lg">{children}</div>;
}

function SampleForm() {
  return (
    <div role="img" aria-label="Sample signup form" className="space-y-3 p-6">
      <p className="text-sm font-medium">Join the waitlist (sample)</p>
      <div className="h-9 rounded-md border bg-background" />
      <div className="grid h-9 place-items-center rounded-md bg-primary text-sm font-medium text-primary-foreground">
        Join
      </div>
      <p className="text-xs text-muted-foreground">Sample screen, not a real form.</p>
    </div>
  );
}

function SampleList() {
  return (
    <div role="img" aria-label="Sample list of signups" className="space-y-2.5 p-6">
      <p className="text-sm font-medium">Signups (sample data)</p>
      {[72, 56, 64, 48].map((w, i) => (
        <div key={i} className="flex items-center gap-3 rounded-md border bg-background px-3 py-2">
          <span className="size-5 rounded-full bg-primary/20" />
          <span className="h-2 rounded-full bg-muted-foreground/30" style={{ width: `${w}%` }} />
        </div>
      ))}
    </div>
  );
}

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

const sampleShowcase = [
  {
    label: "Collect",
    title: "A form that stores every email",
    description: "Visitors sign up from the hero. Sample copy for a made-up product.",
    media: (
      <Screen>
        <SampleForm />
      </Screen>
    ),
  },
  {
    label: "Review",
    title: "See who joined, in order",
    description: "Each signup lands in a list you can export. Sample copy.",
    media: (
      <Screen>
        <SampleList />
      </Screen>
    ),
  },
  {
    label: "Measure",
    title: "Watch the launch week",
    description: "A chart of the week, without a tracking script. Sample copy.",
    media: (
      <Screen>
        <div className="p-4">
          <DemoScreen />
        </div>
      </Screen>
    ),
  },
];

export default function Page() {
  return (
    <StickyShowcaseMotion
      title="From signup to launch"
      description="Sample story for a made-up product."
      steps={sampleShowcase}
    />
  );
}
