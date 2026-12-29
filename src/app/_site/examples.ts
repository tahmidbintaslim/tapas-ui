import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SITE_URL } from "./links";

/**
 * The source of `src/examples/<name>.tsx`, ready to paste into `app/page.tsx`. The docs render the same file,
 * so what people copy always compiles. Two things differ: on a docs page the preview's title is an h2,
 * and sample images live on this site.
 */
export function exampleSource(name: string) {
  return readFileSync(join(process.cwd(), "src", "examples", `${name}.tsx`), "utf8")
    .replace(/\n\s*titleAs="h2"(?=\n)/g, "")
    .replaceAll(' titleAs="h2"', "")
    .replaceAll('"/demo/', `"${SITE_URL}/demo/`)
    .trimEnd();
}
