import { FeatureRows } from "@/components/custom/feature-rows/feature-rows";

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
    <FeatureRows
      rows={[
        {
          label: "Install",
          title: "One command, then it's yours",
          description: "The CLI copies the component into your project. Sample copy.",
          media: <DemoScreen />,
        },
        {
          label: "Theme",
          title: "Matches the rest of your app",
          description: "Sections read your shadcn tokens. Sample copy.",
          media: <DemoScreen />,
        },
      ]}
    />
  );
}
