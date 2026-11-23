import React from "react";
import { pageMeta } from "@/app/_site/meta";
import { CopyButton } from "@/app/_site/copy-button";
import { PRESETS, buildTheme } from "@/app/themes/_lib/theme";
import { A, C, CodeBlock, DocsHeader, DocsPage, H2, P } from "../_ui";
import { TOKEN_GROUPS, sectionCount, tokenUsage } from "./tokens";

export const metadata = pageMeta(
  "Colors | Tapas UI",
  "Every shadcn CSS variable Tapas sections read, what it is for, and how many sections use it.",
  "/docs/colors",
);

const slug = (s: string) => s.toLowerCase().replace(/\s+/g, "-");

/** Swatch values: shadcn's neutral defaults, which is what a fresh `shadcn init` gives you. */
const sample = buildTheme(PRESETS.find((p) => p.id === "mono")!.input);

function Swatch({ value, mode }: { value: string; mode: "light" | "dark" }) {
  // Translucent values (dark borders) are shown over their own page color, as they appear.
  return (
    <span className="flex items-center gap-2" title={`${mode}: ${value}`}>
      <span
        aria-hidden="true"
        className="size-6 shrink-0 rounded-md ring-1 ring-foreground/15"
        style={{ background: `linear-gradient(${value}, ${value}), ${sample[mode]["--background"]}` }}
      />
      <span className="sr-only">
        {mode}: {value}
      </span>
    </span>
  );
}

export default function Colors() {
  const usage = tokenUsage();
  const total = sectionCount();
  return (
    <DocsPage toc={[...TOKEN_GROUPS.map((g) => ({ id: slug(g.title), label: g.title })), { id: "radius", label: "Radius" }, { id: "change", label: "Change them" }]}>
      <>
        <DocsHeader
          crumb="Customization"
          title="Colors"
          lead="Tapas has no palette of its own. Every section reads the same handful of shadcn variables, grouped below by job. Change one in globals.css and every section follows."
        />
        <p className="text-sm text-muted-foreground">
          Swatches show shadcn&apos;s neutral defaults in light and dark. &ldquo;Sections&rdquo; counts how many of the {total} section
          folders use the variable directly; shadcn Button and Card add more. Want to try values?{" "}
          <A href="/themes">Open the theme builder</A>
          .
        </p>

        {TOKEN_GROUPS.map((g) => (
          <section key={g.title} aria-labelledby={slug(g.title)} className="space-y-4">
            <H2 id={slug(g.title)}>{g.title}</H2>
            <P>{g.about}</P>
            <div className="overflow-x-auto rounded-xl border">
              <table className="w-full text-left text-sm">
                <thead className="bg-muted/60 text-xs text-muted-foreground">
                  <tr>
                    <th scope="col" className="px-3 py-2.5 font-medium sm:px-4">
                      Variable
                    </th>
                    <th scope="col" className="px-2 py-2.5 font-medium">
                      Light
                    </th>
                    <th scope="col" className="px-2 py-2.5 font-medium">
                      Dark
                    </th>
                    <th scope="col" className="hidden px-4 py-2.5 font-medium sm:table-cell">
                      Used for
                    </th>
                    <th scope="col" className="px-3 py-2.5 text-right font-medium sm:px-4">
                      Sections
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {g.tokens.map((t) => (
                    <tr key={t.name} className="align-top">
                      <th scope="row" className="px-3 py-3 font-normal sm:px-4">
                        <span className="flex items-center gap-1">
                          <code className="font-mono text-xs sm:text-[13px]">
                            {/* Long names may break after a hyphen, never inside "--". */}
                            --
                            {t.name.split("-").map((part, i) => (
                              <React.Fragment key={i}>
                                {i > 0 && (
                                  <>
                                    -<wbr />
                                  </>
                                )}
                                {part}
                              </React.Fragment>
                            ))}
                          </code>
                          <CopyButton text={`var(--${t.name})`} label={`Copy var(--${t.name})`} className="sr-only focus:not-sr-only" />
                        </span>
                        {/* Phones: the description sits under the name instead of in its own column. */}
                        <span className="mt-1 block text-[13px] leading-snug text-muted-foreground sm:hidden">{t.use}</span>
                      </th>
                      <td className="px-2 py-3">
                        <Swatch value={sample.light[`--${t.name}`]} mode="light" />
                      </td>
                      <td className="px-2 py-3">
                        <Swatch value={sample.dark[`--${t.name}`]} mode="dark" />
                      </td>
                      <td className="hidden px-4 py-3 text-muted-foreground sm:table-cell">{t.use}</td>
                      <td className="px-3 py-3 text-right font-mono text-[13px] tabular-nums sm:px-4">
                        {usage[t.name] || <span className="font-sans text-xs text-muted-foreground">via shadcn</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}

        <section aria-labelledby="radius" className="space-y-4">
          <H2 id="radius">Radius</H2>
          <P>
            One value, <C>--radius</C>, sets every corner. Tailwind&apos;s <C>rounded-sm</C> to <C>rounded-xl</C> are derived
            from it, so cards, buttons and inputs stay in proportion.
          </P>
          <div className="flex flex-wrap gap-3">
            {[0, 0.375, 0.625, 1].map((r) => (
              <div key={r} className="grid size-20 place-items-center border bg-card font-mono text-xs text-muted-foreground" style={{ borderRadius: `${r}rem` }}>
                {r}rem
              </div>
            ))}
          </div>
        </section>

        <section aria-labelledby="change" className="space-y-4">
          <H2 id="change">Change them</H2>
          <P>
            Edit the values in the <C>:root</C> and <C>.dark</C> blocks of your globals.css. OKLCH keeps lightness steady
            when you change hue, so a new accent keeps the same contrast. Keep text pairs at 4.5:1 or more; the theme
            builder checks this for you.
          </P>
          <CodeBlock
            label="app/globals.css"
            code={`:root {
  --primary: oklch(0.546 0.245 262.881);
  --primary-foreground: oklch(0.97 0.014 254.604);
  --radius: 0.75rem;
}

.dark {
  --primary: oklch(0.707 0.165 254.624);
  --primary-foreground: oklch(0.17 0.02 262);
}`}
          />
          <P>
            To theme one section differently, set the variables on a wrapper: <C>{`<div style={{ "--primary": "oklch(0.6 0.2 25)" }}>`}</C>.
            Everything inside follows.
          </P>
        </section>
      </>
    </DocsPage>
  );
}
