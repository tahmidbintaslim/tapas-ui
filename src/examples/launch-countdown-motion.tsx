import { LaunchCountdownMotion } from "@/components/custom/launch-countdown/launch-countdown-motion";

function WaitlistForm() {
  return (
    <form action="/api/waitlist" method="post" className="flex w-full flex-col gap-2 sm:flex-row">
      <label htmlFor="countdown-email" className="sr-only">
        Email address
      </label>
      <input
        id="countdown-email"
        name="email"
        type="email"
        required
        autoComplete="email"
        placeholder="you@example.com"
        className="h-11 min-w-0 rounded-md border bg-background px-3 text-base shadow-xs outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:flex-1 sm:text-sm"
      />
      <button
        type="submit"
        className="h-11 rounded-md bg-primary px-6 text-sm font-medium text-primary-foreground outline-none hover:bg-primary/90 focus-visible:ring-[3px] focus-visible:ring-ring/50"
      >
        Join the waitlist
      </button>
    </form>
  );
}

export default function Page() {
  return (
    <LaunchCountdownMotion
      title="Something new is on the way"
      description="One email on launch day, nothing before. Sample copy."
      launchDate="2027-06-01T15:00:00Z"
    >
      <WaitlistForm />
    </LaunchCountdownMotion>
  );
}
