"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

const MESSAGES: Record<string, string> = {
  "1": "You're on the list. Thanks for signing up.",
  demo: "The form works, but no email service is connected, so nothing was stored.",
  invalid: "That email doesn't look right. Please check it and try again.",
  error: "We couldn't add you just now. Please try again in a minute.",
};

function Message() {
  const joined = useSearchParams()?.get("joined");
  if (!joined || !Object.hasOwn(MESSAGES, joined)) return null;
  return (
    <p
      role={joined === "1" || joined === "demo" ? "status" : "alert"}
      className="fixed inset-x-4 bottom-4 z-50 mx-auto w-fit max-w-md rounded-lg border bg-popover px-4 py-3 text-center text-sm font-medium text-popover-foreground shadow-lg"
    >
      {MESSAGES[joined]}
    </p>
  );
}

/** Tells visitors how their signup went, from the `?joined=` value the waitlist route sends them back with. */
export function WaitlistStatus() {
  // Suspense keeps the page static while the query string is read in the browser.
  return (
    <Suspense>
      <Message />
    </Suspense>
  );
}
