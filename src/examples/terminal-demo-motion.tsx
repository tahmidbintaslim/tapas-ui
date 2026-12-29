import { type TerminalLine } from "@/components/custom/terminal-demo/terminal-demo";
import { TerminalDemoMotion } from "@/components/custom/terminal-demo/terminal-demo-motion";

const frame = "mx-auto max-w-3xl px-4 py-16";

const sampleTerminal: TerminalLine[] = [
  { kind: "command", text: "npx shadcn@latest add https://example.com/r/hero.json" },
  { kind: "output", text: "✔ Checking registry." },
  { kind: "output", text: "✔ Created 1 file:" },
  { kind: "output", text: "  - components/custom/hero/hero.tsx" },
  { kind: "command", text: "pnpm dev" },
  { kind: "output", text: "▲ Ready on http://localhost:3000 (sample output)" },
];

export default function Page() {
  return (
    <div className={frame}>
      <TerminalDemoMotion label="zsh (sample session)" lines={sampleTerminal} />
    </div>
  );
}
