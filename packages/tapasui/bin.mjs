#!/usr/bin/env node
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { HELP, REGISTRY, formatList, parseArgs, shadcnArgs } from "./lib.mjs";

const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf8"));

async function main() {
  const cmd = parseArgs(process.argv.slice(2));
  if (cmd.command === "help") return console.log(HELP);
  if (cmd.command === "version") return console.log(version);

  if (cmd.command === "list") {
    const res = await fetch(`${REGISTRY}/r/registry.json`);
    if (!res.ok) throw new Error(`Could not load the section list (HTTP ${res.status}).`);
    const { items } = await res.json();
    return console.log(cmd.json ? JSON.stringify(items.map(({ name, title, description }) => ({ name, title, description })), null, 2) : formatList(items));
  }

  // No shell: arguments go to npx as a list, so names can never run as commands.
  const npx = process.platform === "win32" ? "npx.cmd" : "npx";
  const child = spawn(npx, shadcnArgs(cmd), { stdio: "inherit", shell: process.platform === "win32" });
  child.on("exit", (code) => process.exit(code ?? 1));
}

main().catch((err) => {
  console.error(`tapasui: ${err.message}`);
  process.exit(1);
});
