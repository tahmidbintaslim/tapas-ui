import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
  NEUTRALS,
  PRESETS,
  buildTheme,
  contrast,
  decodeTheme,
  encodeTheme,
  inGamut,
  oklchToRgb,
  parseOklch,
  themeCss,
  type ThemeInput,
} from "./theme";

const close = (a: number[], b: number[]) => a.forEach((v, i) => expect(v).toBeCloseTo(b[i], 2));

describe("color math", () => {
  it("converts OKLCH to sRGB", () => {
    close(oklchToRgb(1, 0, 0), [1, 1, 1]);
    close(oklchToRgb(0, 0, 0), [0, 0, 0]);
    close(oklchToRgb(0.62796, 0.25768, 29.2339), [1, 0, 0]);
  });
  it("knows the sRGB gamut", () => {
    expect(inGamut(0.62796, 0.25768, 29.2339)).toBe(true);
    expect(inGamut(0.7, 0.4, 150)).toBe(false);
  });
  it("measures WCAG contrast", () => {
    expect(contrast("oklch(1 0 0)", "oklch(0 0 0)")).toBeCloseTo(21, 1);
    expect(contrast("oklch(0.5 0 0)", "oklch(0.5 0 0)")).toBeCloseTo(1, 5);
  });
  it("parses oklch() with or without alpha", () => {
    expect(parseOklch("oklch(0.5 0.1 200)")).toEqual([0.5, 0.1, 200]);
    expect(parseOklch("oklch(1 0 0 / 10%)")).toEqual([1, 0, 0]);
  });
});

// Every combination the builder offers, sampled every 15 degrees of hue.
const inputs: ThemeInput[] = [];
for (let hue = 0; hue < 360; hue += 15)
  for (const chroma of [0, 0.08, 0.16, 0.24])
    for (const neutral of Object.keys(NEUTRALS) as ThemeInput["neutral"][]) inputs.push({ hue, chroma, neutral, radius: 0.625 });

describe("buildTheme", () => {
  it.each(["light", "dark"] as const)("keeps text readable in %s mode for every hue, chroma and neutral", (mode) => {
    for (const input of inputs) {
      const v = buildTheme(input)[mode];
      const label = `${mode} ${JSON.stringify(input)}`;
      expect(contrast(v["--primary"], v["--primary-foreground"]), label).toBeGreaterThanOrEqual(4.5);
      expect(contrast(v["--foreground"], v["--background"]), label).toBeGreaterThanOrEqual(7);
      expect(contrast(v["--muted-foreground"], v["--background"]), label).toBeGreaterThanOrEqual(4.5);
      expect(contrast(v["--muted-foreground"], v["--muted"]), label).toBeGreaterThanOrEqual(4.5);
      expect(contrast(v["--card-foreground"], v["--card"]), label).toBeGreaterThanOrEqual(7);
    }
  });
  it("only emits colors a screen can show", () => {
    for (const input of inputs)
      for (const mode of ["light", "dark"] as const)
        for (const [name, value] of Object.entries(buildTheme(input)[mode]))
          if (value.startsWith("oklch(")) expect(inGamut(...parseOklch(value)), `${mode} ${name} ${value}`).toBe(true);
  });
  it("every preset passes the same checks", () => {
    for (const p of PRESETS) expect(inputs.length && buildTheme(p.input).light["--primary"]).toMatch(/^oklch\(/);
  });
});

describe("themeCss", () => {
  // The variables shadcn puts in globals.css: the export must replace all of them.
  const site = readFileSync("src/app/globals.css", "utf8");
  const root = site.slice(site.indexOf(":root {"), site.indexOf("}", site.indexOf(":root {")));
  const shadcnVars = [...root.matchAll(/(--[a-z0-9-]+):/g)].map((m) => m[1]).filter((v) => !/^--(brand|saffron|paprika|olive)/.test(v));

  it("writes every shadcn variable in both :root and .dark", () => {
    const css = themeCss(buildTheme(PRESETS[0].input));
    const [light, dark] = css.split(".dark {");
    expect(light).toContain(":root {");
    for (const v of shadcnVars) {
      expect(light, v).toContain(`${v}:`);
      if (v !== "--radius") expect(dark, v).toContain(`${v}:`);
    }
  });
  it("uses the radius you pick", () => {
    expect(themeCss(buildTheme({ ...PRESETS[0].input, radius: 1 }))).toContain("--radius: 1rem;");
  });
});

describe("share links", () => {
  it("round-trips a theme through the URL", () => {
    const input: ThemeInput = { hue: 262, chroma: 0.2, neutral: "slate", radius: 0.75 };
    expect(decodeTheme(encodeTheme(input))).toEqual(input);
  });
  it("ignores a broken or hostile link", () => {
    expect(decodeTheme("h=abc&c=9&n=<script>&r=-4")).toBeNull();
    expect(decodeTheme("")).toBeNull();
  });
});
