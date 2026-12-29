import type { ReactNode } from "react";

const line = "h-2 rounded-full bg-muted-foreground/25";

/** One sample app screen per feature row, in order. Swap each for your own screenshot. */
const SCREENS: ReactNode[] = [
  // Capture: an inbox where each note gets a folder
  <div key="inbox" className="divide-y">
    {[["Call with the design team", "Work"], ["Pasta place near the station", "Places"], ["Gift ideas for Sam", "Personal"], ["Fix the onboarding copy", "Work"]].map(([note, folder]) => (
      <div key={note} className="flex items-center justify-between gap-4 px-5 py-4 text-sm">
        <span className="truncate font-medium">{note}</span>
        <span className="shrink-0 rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">{folder}</span>
      </div>
    ))}
  </div>,
  // Connect: an open note with its related notes
  <div key="related" className="grid grid-cols-[3fr_2fr]">
    <div className="space-y-3 p-5">
      <p className="text-sm font-semibold">Trip plan</p>
      {[90, 75, 85, 40].map((w) => <div key={w} className={line} style={{ width: `${w}%` }} />)}
    </div>
    <div className="space-y-2 border-l bg-muted/40 p-4">
      <p className="text-xs text-muted-foreground">Related</p>
      {["Packing list", "Train times", "Places to eat"].map((note) => (
        <p key={note} className="truncate rounded-md border bg-card px-3 py-2 text-xs font-medium">{note}</p>
      ))}
    </div>
  </div>,
  // Recall: a question answered from the notes
  <div key="answer" className="space-y-3 p-5 text-sm">
    <p className="ml-auto w-fit max-w-[80%] rounded-2xl bg-primary px-4 py-2 text-primary-foreground">What did we decide about pricing?</p>
    <div className="max-w-[85%] space-y-3 rounded-2xl bg-muted px-4 py-3">
      <p>Start free, charge per team. You wrote it down on Tuesday.</p>
      <p className="w-fit rounded-md border bg-card px-2.5 py-1 text-xs text-muted-foreground">From: Pricing call</p>
    </div>
  </div>,
];

export function NoteShot({ index, label }: { index: number; label: string }) {
  return (
    <div role="img" aria-label={label} className="overflow-hidden rounded-xl border bg-card shadow-lg">
      <div className="flex gap-1.5 border-b px-4 py-3">
        {[0, 1, 2].map((dot) => <span key={dot} className="size-2.5 rounded-full bg-muted-foreground/25" />)}
      </div>
      {SCREENS[index % SCREENS.length]}
    </div>
  );
}
