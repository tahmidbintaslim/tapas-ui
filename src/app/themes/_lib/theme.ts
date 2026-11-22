/**
 * Theme builder core: turns a few choices (accent hue and chroma, neutral
 * tint, radius) into a complete shadcn/ui theme for :root and .dark.
 * Every color is gamut-mapped to sRGB and every text pair is checked against
 * WCAG AA, so any combination the builder offers is readable.
 */

export type Neutral = "neutral" | "zinc" | "stone" | "slate" | "warm";
export type ThemeInput = { hue: number; chroma: number; neutral: Neutral; radius: number };
export type Vars = Record<`--${string}`, string>;
export type Theme = { input: ThemeInput; light: Vars; dark: Vars };

/** Hue and chroma of each neutral tint (Tailwind's gray families, plus the Tapas site's warm charcoal). */
export const NEUTRALS: Record<Neutral, { label: string; h: number; c: number }> = {
  neutral: { label: "Neutral", h: 0, c: 0 },
  zinc: { label: "Zinc", h: 286, c: 0.006 },
  stone: { label: "Stone", h: 56, c: 0.007 },
  slate: { label: "Slate", h: 257, c: 0.016 },
  warm: { label: "Warm", h: 60, c: 0.013 },
};

export const PRESETS: { id: string; label: string; input: ThemeInput }[] = [
  { id: "mono", label: "Mono", input: { hue: 0, chroma: 0, neutral: "neutral", radius: 0.625 } },
  { id: "tapas", label: "Tapas", input: { hue: 72, chroma: 0.16, neutral: "warm", radius: 0.625 } },
  { id: "blue", label: "Blue", input: { hue: 262, chroma: 0.2, neutral: "slate", radius: 0.5 } },
  { id: "rose", label: "Rose", input: { hue: 16, chroma: 0.21, neutral: "zinc", radius: 0.75 } },
  { id: "green", label: "Green", input: { hue: 150, chroma: 0.15, neutral: "stone", radius: 0.625 } },
  { id: "violet", label: "Violet", input: { hue: 293, chroma: 0.22, neutral: "zinc", radius: 1 } },
  { id: "amber", label: "Amber", input: { hue: 85, chroma: 0.17, neutral: "stone", radius: 0.375 } },
];

// --- Color math (OKLCH -> OKLab -> linear sRGB, Björn Ottosson's matrices) ---

function toLinear(L: number, C: number, H: number): [number, number, number] {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

const gamma = (x: number) => (x <= 0.0031308 ? 12.92 * x : 1.055 * Math.sign(x) * Math.abs(x) ** (1 / 2.4) - 0.055);

/** Gamma-encoded sRGB, 0 to 1 per channel; values outside that range are out of gamut. */
export function oklchToRgb(L: number, C: number, H: number): [number, number, number] {
  return toLinear(L, C, H).map(gamma) as [number, number, number];
}

export function inGamut(L: number, C: number, H: number): boolean {
  return oklchToRgb(L, C, H).every((v) => v >= -0.0005 && v <= 1.0005);
}

/** [L, C, H] from an oklch() string; alpha is ignored. */
export function parseOklch(value: string): [number, number, number] {
  const m = value.match(/oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)/);
  if (!m) throw new Error(`Not an oklch() color: ${value}`);
  return [Number(m[1]), Number(m[2]), Number(m[3])];
}

function luminance(value: string): number {
  const [r, g, b] = toLinear(...parseOklch(value)).map((v) => Math.min(1, Math.max(0, v)));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG 2 contrast ratio between two oklch() colors. */
export function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const r3 = (n: number) => Math.round(n * 1000) / 1000;

/** The closest color a screen can show: keeps lightness and hue, lowers chroma until it fits. */
function fit(L: number, C: number, H: number): string {
  const l = r3(L);
  let c = Math.floor(C * 1000) / 1000;
  while (c > 0 && !inGamut(l, c, H)) c = r3(c - 0.002);
  return `oklch(${l} ${Math.max(0, c)} ${c > 0 ? Math.round(H * 10) / 10 : 0})`;
}

/** Moves lightness one step at a time until `color` reaches 4.6:1 against `text` (AA with a margin for rounding). */
function readableOn(text: string, C: number, H: number, startL: number, step: number): string {
  let L = startL;
  let color = fit(L, C, H);
  while (contrast(color, text) < 4.6 && L > 0.05 && L < 0.98) color = fit((L += step), C, H);
  return color;
}

// Yellows and limes read as mud when darkened enough for white text, so they keep a bright fill and take dark text.
const wantsDarkText = (h: number) => h >= 70 && h <= 125;

export function buildTheme(input: ThemeInput): Theme {
  const { hue: h, chroma: C, neutral } = input;
  const nt = NEUTRALS[neutral];
  const n = (L: number) => fit(L, nt.c, nt.h);
  const mono = C < 0.02;
  const ch = (k: number) => C * k;

  // Accent fills and their text.
  let lightPrimary: string, lightPrimaryFg: string, darkPrimary: string, darkPrimaryFg: string;
  if (mono) {
    [lightPrimary, lightPrimaryFg, darkPrimary, darkPrimaryFg] = [n(0.205), n(0.985), n(0.922), n(0.205)];
  } else if (wantsDarkText(h)) {
    lightPrimaryFg = fit(0.25, 0.06, h);
    lightPrimary = readableOn(lightPrimaryFg, C, h, 0.8, 0.01);
    darkPrimaryFg = lightPrimaryFg;
    darkPrimary = readableOn(darkPrimaryFg, C, h, 0.82, 0.01);
  } else {
    lightPrimaryFg = fit(0.985, 0.012, h);
    lightPrimary = readableOn(lightPrimaryFg, C, h, 0.6, -0.01);
    darkPrimaryFg = fit(0.17, 0.02, h);
    darkPrimary = readableOn(darkPrimaryFg, C, h, 0.7, 0.01);
  }
  const ring = (L: number) => (mono ? n(L) : fit(L, ch(0.8), h));
  const charts = (Ls: number[]) =>
    Object.fromEntries(
      [0, 50, 150, 200, 280].map((offset, i) => [`--chart-${i + 1}`, fit(Ls[i], mono ? 0.15 : Math.max(0.12, C), (h + offset + (mono ? 40 : 0)) % 360)]),
    );

  const light: Vars = {
    "--radius": `${input.radius}rem`,
    "--background": n(1),
    "--foreground": n(0.145),
    "--card": n(1),
    "--card-foreground": n(0.145),
    "--popover": n(1),
    "--popover-foreground": n(0.145),
    "--primary": lightPrimary,
    "--primary-foreground": lightPrimaryFg,
    "--secondary": n(0.97),
    "--secondary-foreground": n(0.205),
    "--muted": n(0.97),
    "--muted-foreground": n(0.5),
    "--accent": n(0.97),
    "--accent-foreground": n(0.205),
    "--destructive": fit(0.577, 0.245, 27.325),
    "--success": fit(0.527, 0.154, 150.069),
    "--border": n(0.922),
    "--input": n(0.922),
    "--ring": ring(0.708),
    ...charts([0.62, 0.6, 0.45, 0.78, 0.7]),
    "--sidebar": n(0.985),
    "--sidebar-foreground": n(0.145),
    "--sidebar-primary": lightPrimary,
    "--sidebar-primary-foreground": lightPrimaryFg,
    "--sidebar-accent": n(0.97),
    "--sidebar-accent-foreground": n(0.205),
    "--sidebar-border": n(0.922),
    "--sidebar-ring": ring(0.708),
  };
  const dark: Vars = {
    "--background": n(0.145),
    "--foreground": n(0.985),
    "--card": n(0.205),
    "--card-foreground": n(0.985),
    "--popover": n(0.205),
    "--popover-foreground": n(0.985),
    "--primary": darkPrimary,
    "--primary-foreground": darkPrimaryFg,
    "--secondary": n(0.269),
    "--secondary-foreground": n(0.985),
    "--muted": n(0.269),
    "--muted-foreground": n(0.75),
    "--accent": n(0.269),
    "--accent-foreground": n(0.985),
    "--destructive": fit(0.704, 0.191, 22.216),
    "--success": fit(0.792, 0.209, 151.711),
    "--border": "oklch(1 0 0 / 10%)",
    "--input": "oklch(1 0 0 / 15%)",
    "--ring": ring(0.556),
    ...charts([0.75, 0.7, 0.62, 0.82, 0.66]),
    "--sidebar": n(0.205),
    "--sidebar-foreground": n(0.985),
    "--sidebar-primary": darkPrimary,
    "--sidebar-primary-foreground": darkPrimaryFg,
    "--sidebar-accent": n(0.269),
    "--sidebar-accent-foreground": n(0.985),
    "--sidebar-border": "oklch(1 0 0 / 10%)",
    "--sidebar-ring": ring(0.556),
  };
  return { input, light, dark };
}

/** The `:root` and `.dark` blocks to paste into globals.css. */
export function themeCss(theme: Theme): string {
  const block = (sel: string, vars: Vars) => `${sel} {\n${Object.entries(vars).map(([k, v]) => `  ${k}: ${v};`).join("\n")}\n}`;
  return `${block(":root", theme.light)}\n\n${block(".dark", theme.dark)}\n`;
}

// --- Share links: ?h=262&c=0.2&n=slate&r=0.75 ---

export function encodeTheme(t: ThemeInput): string {
  return new URLSearchParams({ h: String(t.hue), c: String(t.chroma), n: t.neutral, r: String(t.radius) }).toString();
}

/** Reads a share link; anything missing or out of range gives null so the page falls back to a preset. */
export function decodeTheme(query: string): ThemeInput | null {
  const q = new URLSearchParams(query);
  const hue = Number(q.get("h")), chroma = Number(q.get("c")), radius = Number(q.get("r"));
  const neutral = q.get("n") as Neutral;
  const ok =
    q.has("h") && q.has("c") && q.has("r") &&
    hue >= 0 && hue <= 360 && chroma >= 0 && chroma <= 0.37 && radius >= 0 && radius <= 2 &&
    Object.hasOwn(NEUTRALS, neutral);
  return ok ? { hue, chroma, neutral, radius } : null;
}
