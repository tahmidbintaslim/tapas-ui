"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ArrowUpRight, SquareTerminal } from "lucide-react";
import { CopyCommand } from "../_site/copy-command";
import { REGISTRY_URL, installCommand } from "../_site/links";
import { BrandIcon } from "./brand-icons";

const ITEM = `${REGISTRY_URL}/hero-waitlist.json`;
const PROMPT = `Add ${ITEM} to this Next.js app with the shadcn CLI, then show it on the home page.`;

/** Each tool starts the same way: one command to copy, or one link to open. */
export const STARTS = [
  { id: "terminal", label: "Terminal", icon: <SquareTerminal aria-hidden="true" className="size-5" />, command: installCommand("hero-waitlist") },
  { id: "claude", label: "Claude Code", icon: <BrandIcon name="claude" />, command: `claude "${PROMPT}"` },
  { id: "codex", label: "Codex", icon: <BrandIcon name="openai" />, command: `codex "${PROMPT}"` },
  { id: "cursor", label: "Cursor", icon: <BrandIcon name="cursor" />, href: `https://cursor.com/link/prompt?text=${encodeURIComponent(PROMPT)}` },
  { id: "v0", label: "v0", icon: <BrandIcon name="v0" />, href: `https://v0.app/chat/api/open?url=${encodeURIComponent(ITEM)}` },
];

/** Pick the tool you build with, then take one step. */
export function StartWith() {
  return (
    <Tabs defaultValue="terminal" className="mx-auto w-full max-w-xl gap-3">
      <TabsList aria-label="Add a waitlist section with" className="grid h-auto w-full grid-cols-[1fr_1.3fr_1fr_1fr_0.7fr] gap-1.5 bg-transparent p-0 sm:grid-cols-5">
        {STARTS.map((s) => (
          <TabsTrigger
            key={s.id}
            value={s.id}
            className="h-auto min-w-0 flex-col gap-1.5 rounded-xl border border-border bg-card/70 px-1 py-3 text-xs leading-none font-medium text-muted-foreground transition-colors hover:text-foreground data-[state=active]:border-brand data-[state=active]:bg-brand/15 data-[state=active]:text-foreground data-[state=active]:shadow-none sm:text-sm dark:data-[state=active]:border-brand dark:data-[state=active]:bg-brand/15"
          >
            {s.icon}
            <span className="whitespace-nowrap max-[400px]:text-[11px]">{s.label}</span>
          </TabsTrigger>
        ))}
      </TabsList>
      {STARTS.map((s) => (
        <TabsContent key={s.id} value={s.id} className="mt-0">
          {s.command ? (
            <CopyCommand command={s.command} className="h-12" />
          ) : (
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="flex h-12 w-full items-center justify-center gap-2 rounded-lg border bg-card px-4 text-sm font-medium transition-colors hover:border-brand/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
            >
              Open in {s.label}
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </a>
          )}
        </TabsContent>
      ))}
    </Tabs>
  );
}
