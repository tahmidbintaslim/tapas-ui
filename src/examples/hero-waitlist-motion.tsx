"use client";

import { HeroWaitlistMotion } from "@/components/custom/hero-waitlist/hero-waitlist-motion";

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
    <HeroWaitlistMotion
      titleAs="h2"
      eyebrow="Coming soon"
      title="Be first in line"
      description="Leave your email and we will write once, when it launches. Sample copy."
      action="/api/waitlist"
      onSubmit={join}
      note="One email at launch. No spam."
    />
  );
}
