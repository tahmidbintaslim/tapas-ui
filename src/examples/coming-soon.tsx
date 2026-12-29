import { ComingSoon } from "@/components/custom/coming-soon/coming-soon";

export default function Page() {
  return (
    <ComingSoon
      titleAs="h2"
      title="Something new is cooking"
      description="Leave your email and hear first. Sample copy."
      action="/api/waitlist"
      launchDate="2027-06-01"
    />
  );
}
