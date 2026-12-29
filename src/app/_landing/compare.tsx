"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import React from "react";
import { BrandMark } from "../_site/brand-mark";
import { BrandIcon } from "./brand-icons";

export const CHECKED_ON = "29 December 2026";

// eslint-disable-next-line @next/next/no-img-element -- a 28 px mark gains nothing from the image optimizer
const Logo = ({ src }: { src: string }) => <img src={src} alt="" width={28} height={28} loading="lazy" className="size-7 rounded-md" />;

/** The kits a developer would weigh against Tapas UI. Links go to the pages the facts were read on. */
export const KITS = [
  { name: "Tapas UI", icon: <BrandMark className="size-7" />, sources: [] },
  { name: "shadcn/ui", icon: <BrandIcon name="shadcnui" className="size-6" />, sources: [{ label: "blocks", href: "https://ui.shadcn.com/blocks" }] },
  {
    name: "Magic UI",
    icon: <Logo src="/brands/magicui.svg" />,
    sources: [
      { label: "docs", href: "https://magicui.design/docs/installation" },
      { label: "Pro", href: "https://pro.magicui.design" },
    ],
  },
  {
    name: "Aceternity UI",
    icon: <BrandIcon name="aceternity" className="size-6" />,
    sources: [
      { label: "blocks", href: "https://ui.aceternity.com/blocks" },
      { label: "pricing", href: "https://ui.aceternity.com/pricing" },
    ],
  },
  {
    name: "Tailark",
    icon: <Logo src="/brands/tailark.png" />,
    sources: [
      { label: "pricing", href: "https://tailark.com/pricing" },
      { label: "code", href: "https://github.com/tailark/blocks" },
    ],
  },
] as const;

/** One value per kit, in KITS order; `true` shows a tick. Every rival value was read on its own site: re-check them before editing CHECKED_ON. */
export function compareRows({ sections, templates }: { sections: number; templates: number }): { feature: string; values: (string | true)[] }[] {
  return [
    { feature: "Best for", values: ["Launch pages", "App screens", "Animated effects", "Bold motion", "Marketing sites"] },
    { feature: "Landing sections", values: [`${sections} free`, "Not listed", "50+ in Pro", "200+ in All-Access", "Some free"] },
    { feature: "Page templates", values: [`${templates} free`, "App pages, free", "Mostly Pro", "15+ in All-Access", "Some free"] },
    { feature: "Price for everything", values: ["$0", "$0", "$199", "From $169", "$149"] },
    { feature: "MIT license", values: [true, true, true, "Own license", true] },
    { feature: "shadcn CLI", values: [true, true, true, true, true] },
  ];
}

/**
 * Tapas UI beside the kits it gets compared with. Wide screens show every
 * column; below lg the visitor picks one kit, so nothing scrolls sideways.
 */
export function Compare({ sections, templates }: { sections: number; templates: number }) {
  const [rival, setRival] = React.useState(1);
  const name = React.useId();
  // Column 0 is Tapas UI and always stays.
  const hide = (i: number) => (i === 0 || i === rival ? undefined : "max-lg:hidden");
  return (
    <div>
      <fieldset className="mb-6 flex flex-wrap gap-2 lg:hidden">
        <legend className="mb-3 text-muted-foreground">Compare Tapas UI with</legend>
        {KITS.slice(1).map((kit, i) => (
          <label
            key={kit.name}
            className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border px-4 text-sm font-medium text-muted-foreground has-[:checked]:border-brand has-[:checked]:bg-brand has-[:checked]:text-brand-foreground has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand"
          >
            <input type="radio" name={name} checked={rival === i + 1} onChange={() => setRival(i + 1)} className="sr-only" />
            <span className="grid size-6 place-items-center [&>*]:size-5">{kit.icon}</span>
            {kit.name}
          </label>
        ))}
      </fieldset>
      <table className="w-full table-fixed border-separate border-spacing-0 text-center text-sm sm:text-[15px]">
        <caption className="sr-only">Tapas UI compared with shadcn/ui, Magic UI, Aceternity UI and Tailark</caption>
        <thead>
          <tr>
            <td className="w-[30%] lg:w-[18%]" />
            {KITS.map((kit, i) => (
              <th
                key={kit.name}
                scope="col"
                className={cn("px-2 pt-6 pb-5 font-semibold tracking-tight sm:text-base", i === 0 && "rounded-t-2xl border-x border-t border-brand/40 bg-brand/10", hide(i))}
              >
                <span className="flex flex-col items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-xl border bg-card">{kit.icon}</span>
                  {kit.name}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {compareRows({ sections, templates }).map((row, r, all) => (
            <tr key={row.feature}>
              <th scope="row" className="border-t py-4 pr-2 text-left font-medium text-muted-foreground">
                {row.feature}
              </th>
              {row.values.map((value, i) => (
                <td
                  key={i}
                  className={cn(
                    "border-t px-2 py-4",
                    i === 0 ? "border-x border-x-brand/40 bg-brand/10 font-semibold text-foreground" : "text-muted-foreground",
                    i === 0 && r === all.length - 1 && "rounded-b-2xl border-b border-b-brand/40",
                    hide(i),
                  )}
                >
                  {value === true ? (
                    <>
                      <Check aria-hidden="true" className={cn("mx-auto size-5", i === 0 ? "text-brand" : "text-foreground/70")} />
                      <span className="sr-only">Yes</span>
                    </>
                  ) : (
                    value
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-8 max-w-3xl text-xs leading-relaxed text-muted-foreground">
        Checked {CHECKED_ON}. Paid prices are one-off and on sale at Aceternity UI and Tailark.{" "}
        {KITS.filter((kit) => kit.sources.length > 0).map((kit, i, all) => (
          <React.Fragment key={kit.name}>
            {kit.name}:{" "}
            {kit.sources.map((s, j) => (
              <React.Fragment key={s.href}>
                {j > 0 && ", "}
                <a href={s.href} aria-label={`${kit.name} ${s.label}`} className="underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-brand">
                  {s.label}
                </a>
              </React.Fragment>
            ))}
            {i < all.length - 1 ? "; " : "."}
          </React.Fragment>
        ))}
      </p>
    </div>
  );
}
