import { describe, expect, it } from "vitest";
import { REGISTRY, formatList, parseArgs, shadcnArgs } from "./lib.mjs";

// parseArgs returns every command shape; these cases are all "add".
const add = (argv: string[]) => shadcnArgs(parseArgs(argv) as Parameters<typeof shadcnArgs>[0]);

describe("tapasui CLI", () => {
  it("turns section names into registry URLs for shadcn add", () => {
    expect(add(["add", "hero-waitlist", "pricing-table"])).toEqual(["shadcn@4.24.1", "add", `${REGISTRY}/r/hero-waitlist.json`, `${REGISTRY}/r/pricing-table.json`]);
  });

  it("--motion picks the motion version of every section", () => {
    expect(add(["add", "faq", "--motion"])).toContain(`${REGISTRY}/r/faq-motion.json`);
    // A name that already ends in -motion is not doubled.
    expect(add(["add", "faq-motion", "--motion"])).toContain(`${REGISTRY}/r/faq-motion.json`);
  });

  it("passes other flags through to shadcn", () => {
    expect(add(["add", "faq", "-y", "--cwd", "apps/web"])).toEqual([
      "shadcn@4.24.1", "add", `${REGISTRY}/r/faq.json`, "-y", "--cwd", "apps/web",
    ]);
  });

  it("rejects names that are not plain section slugs", () => {
    expect(() => parseArgs(["add", "../../etc/passwd"])).toThrow(/Not a section name/);
    expect(() => parseArgs(["add", "https://evil.example/x.json"])).toThrow(/Not a section name/);
    expect(() => parseArgs(["add"])).toThrow(/Name at least one section/);
  });

  it("lists sections once, marking those with a motion version", () => {
    const out = formatList([
      { name: "faq", description: "Accordion FAQ." },
      { name: "faq-motion", description: "Motion FAQ." },
      { name: "team", description: "The people." },
    ]);
    expect(out).toMatch(/faq\s+Accordion FAQ\. \(\+motion\)/);
    expect(out).toMatch(/team\s+The people\./);
    expect(out).not.toMatch(/faq-motion/);
  });

  it("hides internal helpers that are not sections", () => {
    expect(formatList([{ name: "motion-lift", description: "Client island." }, { name: "team", description: "x" }])).not.toMatch(/motion-lift/);
  });

  it("knows help and version", () => {
    expect(parseArgs([]).command).toBe("help");
    expect(parseArgs(["--version"]).command).toBe("version");
    expect(() => parseArgs(["deploy"])).toThrow(/Unknown command/);
  });
});
