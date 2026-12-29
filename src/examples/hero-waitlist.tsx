import { HeroWaitlist } from "@/components/custom/hero-waitlist/hero-waitlist";

export default function Page() {
  return (
    <HeroWaitlist
      titleAs="h2"
      eyebrow="Coming soon"
      title="Be first in line"
      description="Leave your email and we will write once, when it launches. Sample copy."
      action="/api/waitlist"
      note="One email at launch. No spam."
    />
  );
}
