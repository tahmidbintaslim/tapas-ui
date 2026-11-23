import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

/** The shadcn variables Tapas sections read, by job. The docs page and its test share this list. */
export const TOKEN_GROUPS: { title: string; about: string; tokens: { name: string; use: string }[] }[] = [
  {
    title: "Accent",
    about: "Your brand color. Main buttons, badges, highlights and focus rings.",
    tokens: [
      { name: "primary", use: "Main buttons, active tabs, highlighted plan, links that need weight." },
      { name: "primary-foreground", use: "Text and icons on primary." },
      { name: "ring", use: "Focus outline on buttons, inputs and links." },
    ],
  },
  {
    title: "Surfaces",
    about: "The page and the boxes on it, from back to front.",
    tokens: [
      { name: "background", use: "The page behind every section." },
      { name: "card", use: "Cards, pricing tiers, testimonial boxes, framed previews." },
      { name: "muted", use: "Quiet fills: badges, table headers, skeleton bars, hover states." },
      { name: "secondary", use: "Second buttons and toggles beside a primary one." },
      { name: "accent", use: "Hover and selected fill on menu items and ghost buttons." },
      { name: "popover", use: "Menus and floating panels." },
    ],
  },
  {
    title: "Text",
    about: "Two levels are enough: what you read, and what supports it.",
    tokens: [
      { name: "foreground", use: "Headings and body copy." },
      { name: "muted-foreground", use: "Descriptions, captions, labels, small print." },
      { name: "card-foreground", use: "Text inside cards." },
      { name: "secondary-foreground", use: "Text on secondary buttons." },
      { name: "accent-foreground", use: "Text on accent hover fills." },
    ],
  },
  {
    title: "Lines",
    about: "Borders and dividers. Usually low contrast on purpose.",
    tokens: [
      { name: "border", use: "Card outlines, dividers, table rules." },
      { name: "input", use: "Form field borders." },
    ],
  },
  {
    title: "Status",
    about: "Meaning, not decoration. Pair with an icon or text, never color alone.",
    tokens: [
      { name: "destructive", use: "Errors, excluded plan features, delete actions." },
      { name: "success", use: "Form success messages, positive trends, included features." },
    ],
  },
];

const UTILITY = "(?:bg|text|border(?:-[trblxyse])?|ring(?:-offset)?|outline|fill|stroke|from|via|to|shadow|decoration|divide|placeholder|caret|accent)";

/** True when `source` uses the token in a Tailwind color class, e.g. `hover:bg-primary/90`; `text-primary-foreground` does not count as `foreground`. */
export function usesToken(source: string, name: string): boolean {
  return new RegExp(`(?<![\\w-])${UTILITY}-${name}(?:/\\d+)?(?![\\w-])`).test(source);
}

const ROOT = path.join(process.cwd(), "src/components/custom");

/** How many sections use each token in a class name (bg-primary, text-muted-foreground/80, ...), counted from the source. */
export function tokenUsage(): Record<string, number> {
  const names = TOKEN_GROUPS.flatMap((g) => g.tokens.map((t) => t.name));
  const counts: Record<string, number> = Object.fromEntries(names.map((n) => [n, 0]));
  for (const dir of readdirSync(ROOT, { withFileTypes: true })) {
    if (!dir.isDirectory()) continue;
    const source = readdirSync(path.join(ROOT, dir.name))
      .filter((f) => f.endsWith(".tsx") && !/\.(test|stories)\.tsx$/.test(f))
      .map((f) => readFileSync(path.join(ROOT, dir.name, f), "utf8"))
      .join("\n");
    for (const n of names) if (usesToken(source, n)) counts[n]++;
  }
  return counts;
}

export function sectionCount(): number {
  return readdirSync(ROOT, { withFileTypes: true }).filter((d) => d.isDirectory()).length;
}
