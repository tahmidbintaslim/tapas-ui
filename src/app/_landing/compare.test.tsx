import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { Compare, KITS, compareRows } from "./compare";

it("has one value per kit in every row, and a source for every rival", () => {
  for (const row of compareRows({ sections: 60, templates: 6 })) expect(row.values, row.feature).toHaveLength(KITS.length);
  for (const kit of KITS.slice(1)) expect(kit.sources.length, kit.name).toBeGreaterThan(0);
});

it("picks which rival small screens show, and always keeps Tapas UI", () => {
  render(<Compare sections={60} templates={6} />);
  const column = (name: string) => screen.getByRole("columnheader", { name }).className;
  expect(column("shadcn/ui")).not.toContain("max-lg:hidden");
  expect(column("Tailark")).toContain("max-lg:hidden");
  fireEvent.click(screen.getByRole("radio", { name: "Tailark" }));
  expect(column("Tailark")).not.toContain("max-lg:hidden");
  expect(column("shadcn/ui")).toContain("max-lg:hidden");
  expect(column("Tapas UI")).not.toContain("max-lg:hidden");
});

it("dates the facts and links the pages they came from", () => {
  render(<Compare sections={60} templates={6} />);
  expect(screen.getByText(/29 December 2026/)).toBeTruthy();
  expect(screen.getByRole("link", { name: "Tailark pricing" }).getAttribute("href")).toBe("https://tailark.com/pricing");
});
