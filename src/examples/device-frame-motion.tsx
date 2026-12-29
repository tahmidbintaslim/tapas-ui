import { DeviceFrameMotion } from "@/components/custom/device-frame/device-frame-motion";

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

export default function Page() {
  return (
    <div className="grid items-center gap-12 px-4 py-16 sm:px-10 md:grid-cols-[1fr_auto]">
      <DeviceFrameMotion url="example.com/stats">
        <div className="p-4">
          <DemoScreen />
        </div>
      </DeviceFrameMotion>
      <DeviceFrameMotion device="phone">
        <SampleList />
      </DeviceFrameMotion>
    </div>
  );
}
