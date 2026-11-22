import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TOKEN_GROUPS, tokenUsage, usesToken } from "./tokens";

describe("color tokens", () => {
  it("documents only variables that exist in a shadcn globals.css", () => {
    const css = readFileSync("src/app/globals.css", "utf8");
    for (const g of TOKEN_GROUPS) for (const t of g.tokens) expect(css, t.name).toContain(`--${t.name}:`);
  });
  it("matches real color classes only", () => {
    expect(usesToken(`className="hover:bg-primary/90"`, "primary")).toBe(true);
    expect(usesToken(`"border-t-border"`, "border")).toBe(true);
    expect(usesToken(`"text-primary-foreground"`, "foreground")).toBe(false);
    expect(usesToken(`"text-primary-foreground"`, "primary")).toBe(false);
    expect(usesToken(`"bg-cardigan"`, "card")).toBe(false);
  });
  it("counts sections from the source", () => {
    const usage = tokenUsage();
    expect(usage["muted-foreground"]).toBeGreaterThan(30);
    expect(usage.primary).toBeGreaterThan(10);
  });
});
