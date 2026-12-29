"use client";

import { NewsletterMotion } from "@/components/custom/newsletter/newsletter-motion";

async function join(email: string) {
  const res = await fetch("/api/waitlist", {
    method: "POST",
    headers: { Accept: "application/json" },
    body: new URLSearchParams({ email }),
  });
  if (!res.ok) throw new Error("Signup failed");
}

export default function Page() {
  return (
    <NewsletterMotion
      title="One email a month"
      description="New sections and templates, nothing else. Sample copy."
      action="/api/waitlist"
      onSubmit={join}
      note="Unsubscribe anytime."
    />
  );
}
