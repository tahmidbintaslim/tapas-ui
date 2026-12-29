import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { STARTS, StartWith } from "./start-with";

it("starts with the terminal command and offers every tool", () => {
  render(<StartWith />);
  expect(screen.getAllByRole("tab").map((t) => t.textContent)).toEqual(["Terminal", "Claude Code", "Codex", "Cursor", "v0"]);
  expect(screen.getByRole("button", { name: /npx shadcn@latest add/ })).toBeTruthy();
});

it("switches to a link that opens the tool", () => {
  render(<StartWith />);
  fireEvent.mouseDown(screen.getByRole("tab", { name: "v0" }));
  expect(screen.getByRole("link", { name: "Open in v0" }).getAttribute("href")).toContain("v0.app/chat/api/open?url=https%3A%2F%2Ftapas");
});

it("keeps agent prompts safe inside double quotes", () => {
  for (const s of STARTS.filter((x) => /^(claude|codex)/.test(x.command ?? ""))) {
    expect(s.command!.slice(s.command!.indexOf('"') + 1, -1)).not.toMatch(/["$`\\]/);
  }
});
