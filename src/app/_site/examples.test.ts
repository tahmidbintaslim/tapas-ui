import { readdirSync } from "node:fs";
import { describe, expect, it } from "vitest";
import registry from "../../../registry.json";
import { exampleSource } from "./examples";
import { SECTIONS } from "./sections";

type Item = { name: string; dependencies?: string[]; registryDependencies?: string[]; files: { path: string }[] };
const items = new Map((registry.items as Item[]).map((i) => [i.name, i]));

/** Everything `shadcn add <name>` brings along: files, shadcn/ui parts and packages. */
function installed(name: string, seen = new Set<string>(), out = new Set<string>()) {
  const item = items.get(name);
  if (!item || seen.has(name)) return out;
  seen.add(name);
  item.files.forEach((f) => out.add(f.path.replace(/^src\//, "@/").replace(/\.tsx?$/, "")));
  item.dependencies?.forEach((d) => out.add(d));
  for (const dep of item.registryDependencies ?? []) {
    if (dep.startsWith("http")) installed(dep.split("/").pop()!.replace(".json", ""), seen, out);
    else out.add(`@/components/ui/${dep}`);
  }
  return out;
}

const names = SECTIONS.flatMap((s) => (s.motionSlug ? [s.slug, s.motionSlug] : [s.slug]));

describe("examples", () => {
  it("has one for every section and motion version, and no strays", () => {
    expect(readdirSync("src/examples").map((f) => f.replace(".tsx", "")).sort()).toEqual([...names].sort());
  });

  // The docs show this file as "app/page.tsx": it has to run right after the install command, with nothing else added.
  it.each(names)("%s imports only what its install command adds", (name) => {
    const ok = installed(name);
    const source = exampleSource(name);
    for (const [, from] of source.matchAll(/from "([^"]+)"/g)) {
      if (from === "react" || from === "lucide-react") continue; // in every shadcn project
      expect(ok, `${name} imports ${from}`).toContain(from);
    }
    expect(source).toMatch(/export default function Page\(\)/);
    expect(source).not.toMatch(/titleAs="h2"|"\/demo\//);
  });
});
