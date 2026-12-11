"use client";

import { CopyButton } from "@/app/_site/copy-button";
import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";
import React from "react";
import { NEUTRALS, PRESETS, buildTheme, contrast, decodeTheme, encodeTheme, themeCss, type Neutral, type ThemeInput } from "./_lib/theme";

const DEFAULT = PRESETS.find((p) => p.id === "tapas")!.input;
const label = "text-[13px] font-medium";
const chip =
  "inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-md border px-2.5 text-[13px] transition-colors hover:bg-muted has-checked:border-foreground has-checked:bg-muted has-focus-visible:outline-2 has-focus-visible:outline-brand [@media(pointer:coarse)]:min-h-11";

/** Pick a few values, see real sections in that theme, copy the globals.css it needs. */
export function ThemeBuilder({ children }: { children: React.ReactNode }) {
  const [input, setInput] = React.useState<ThemeInput>(DEFAULT);
  const [mode, setMode] = React.useState<"light" | "dark">("light");

  // A shared link restores its theme. Read after mount so the static page and hydration agree.
  React.useEffect(() => {
    const shared = decodeTheme(window.location.search.slice(1));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL is only readable after hydration
    if (shared) setInput(shared);
  }, []);

  const theme = React.useMemo(() => buildTheme(input), [input]);
  const css = React.useMemo(() => themeCss(theme), [theme]);
  const query = encodeTheme(input);
  React.useEffect(() => {
    window.history.replaceState(null, "", `?${query}`);
  }, [query]);

  const set = (patch: Partial<ThemeInput>) => setInput((t) => ({ ...t, ...patch }));
  const vars = { ...theme[mode], "--radius": theme.light["--radius"] } as React.CSSProperties;
  const v = theme[mode];
  const checks = [
    { name: "Text on accent buttons", ratio: contrast(v["--primary"], v["--primary-foreground"]), need: 4.5 },
    { name: "Body text", ratio: contrast(v["--foreground"], v["--background"]), need: 4.5 },
    { name: "Muted text", ratio: contrast(v["--muted-foreground"], v["--background"]), need: 4.5 },
  ];
  const preset = PRESETS.find((p) => encodeTheme(p.input) === query)?.id;

  return (
    <div className="grid gap-8 lg:grid-cols-[18rem_minmax(0,1fr)]">
      <div className="space-y-7 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:self-start lg:overflow-y-auto lg:pr-1">
        <fieldset className="space-y-2.5">
          <legend className={label}>Start from</legend>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => {
              const swatch = buildTheme(p.input).light["--primary"];
              return (
                <label key={p.id} className={chip}>
                  <input type="radio" name="preset" className="sr-only" checked={preset === p.id} onChange={() => setInput(p.input)} />
                  <span aria-hidden="true" className="size-3 rounded-full ring-1 ring-foreground/20" style={{ background: swatch }} />
                  {p.label}
                </label>
              );
            })}
          </div>
        </fieldset>

        <div className="space-y-2.5">
          <div className="flex items-baseline justify-between">
            <label htmlFor="tb-hue" className={label}>
              Accent hue
            </label>
            <output htmlFor="tb-hue" className="font-mono text-xs text-muted-foreground">
              {input.hue}°
            </output>
          </div>
          <input
            id="tb-hue"
            type="range"
            min={0}
            max={359}
            value={input.hue}
            onChange={(e) => set({ hue: Number(e.target.value) })}
            className="h-2 w-full cursor-pointer appearance-none rounded-full"
            style={{
              background: `linear-gradient(to right, ${Array.from({ length: 13 }, (_, i) => `oklch(0.7 ${Math.max(input.chroma, 0.12)} ${i * 30})`).join(", ")})`,
            }}
          />
        </div>

        <div className="space-y-2.5">
          <div className="flex items-baseline justify-between">
            <label htmlFor="tb-chroma" className={label}>
              Accent strength
            </label>
            <output htmlFor="tb-chroma" className="font-mono text-xs text-muted-foreground">
              {input.chroma === 0 ? "none" : input.chroma.toFixed(2)}
            </output>
          </div>
          <input
            id="tb-chroma"
            type="range"
            min={0}
            max={0.3}
            step={0.01}
            value={input.chroma}
            onChange={(e) => set({ chroma: Number(e.target.value) })}
            className="w-full cursor-pointer accent-foreground"
          />
        </div>

        <fieldset className="space-y-2.5">
          <legend className={label}>Neutrals</legend>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(NEUTRALS) as Neutral[]).map((k) => (
              <label key={k} className={chip}>
                <input type="radio" name="neutral" className="sr-only" checked={input.neutral === k} onChange={() => set({ neutral: k })} />
                <span aria-hidden="true" className="size-3 rounded-full ring-1 ring-foreground/20" style={{ background: `oklch(0.55 ${NEUTRALS[k].c * 4} ${NEUTRALS[k].h})` }} />
                {NEUTRALS[k].label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="space-y-2.5">
          <div className="flex items-baseline justify-between">
            <label htmlFor="tb-radius" className={label}>
              Radius
            </label>
            <output htmlFor="tb-radius" className="font-mono text-xs text-muted-foreground">
              {input.radius}rem
            </output>
          </div>
          <input
            id="tb-radius"
            type="range"
            min={0}
            max={1.25}
            step={0.125}
            value={input.radius}
            onChange={(e) => set({ radius: Number(e.target.value) })}
            className="w-full cursor-pointer accent-foreground"
          />
        </div>

        <section aria-labelledby="tb-contrast" className="space-y-2">
          <h2 id="tb-contrast" className={label}>
            Contrast in {mode} mode
          </h2>
          <ul className="space-y-1.5 text-[13px]">
            {checks.map((c) => {
              const pass = c.ratio >= c.need;
              return (
                <li key={c.name} className="flex items-center justify-between gap-3">
                  <span className="text-muted-foreground">{c.name}</span>
                  <span className={cn("inline-flex items-center gap-1 font-mono text-xs", pass ? "text-success" : "text-destructive")}>
                    {pass ? <Check aria-hidden="true" className="size-3.5" /> : <X aria-hidden="true" className="size-3.5" />}
                    {c.ratio.toFixed(1)}:1 {pass ? "AA" : "fails AA"}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="text-xs leading-relaxed text-muted-foreground">The builder adjusts accent lightness so its text always passes.</p>
        </section>
      </div>

      <div className="min-w-0 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <fieldset className="flex rounded-lg border p-0.5">
            <legend className="sr-only">Preview mode</legend>
            {(["light", "dark"] as const).map((m) => (
              <label
                key={m}
                className="cursor-pointer rounded-md px-3 py-1 text-[13px] font-medium capitalize text-muted-foreground has-checked:bg-muted has-checked:text-foreground has-focus-visible:outline-2 has-focus-visible:outline-brand [@media(pointer:coarse)]:py-2.5"
              >
                <input type="radio" name="tb-mode" className="sr-only" checked={mode === m} onChange={() => setMode(m)} />
                {m}
              </label>
            ))}
          </fieldset>
          <div className="flex flex-wrap gap-2">
            <CopyButton text={css} label="Copy CSS" />
            <CopyButton text={typeof window === "undefined" ? "" : `${window.location.origin}/themes?${query}`} label="Copy link" />
          </div>
        </div>

        {/* The sections below are the real components, re-themed by these variables only. */}
        <div
          data-testid="theme-preview"
          style={vars}
          className={cn("space-y-px overflow-hidden rounded-2xl border bg-border text-foreground [&>*]:bg-background", mode === "dark" ? "dark" : "light")}
        >
          {children}
        </div>

        <section aria-labelledby="tb-css" className="space-y-3">
          <h2 id="tb-css" className="text-lg font-semibold tracking-tight">
            Your globals.css
          </h2>
          <p className="text-sm text-muted-foreground">
            Replace the <code className="font-mono text-[13px]">:root</code> and <code className="font-mono text-[13px]">.dark</code> blocks in your
            shadcn globals.css. Every Tapas section and shadcn component picks it up.
          </p>
          <div className="relative rounded-xl border bg-card">
            <div className="flex items-center justify-between border-b px-4 py-2">
              <span className="font-mono text-xs text-muted-foreground">app/globals.css</span>
              <CopyButton text={css} label="Copy" />
            </div>
            <pre tabIndex={0} aria-label="Generated globals.css" className="max-h-96 overflow-auto p-4 font-mono text-xs leading-relaxed focus-visible:outline-2 focus-visible:outline-brand">
              <code>{css}</code>
            </pre>
          </div>
        </section>
      </div>
    </div>
  );
}
