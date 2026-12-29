import { Newsletter } from "@/components/custom/newsletter/newsletter";

export default function Page() {
  return (
    <Newsletter
      title="One email a month"
      description="New sections and templates, nothing else. Sample copy."
      action="/api/waitlist"
      note="Unsubscribe anytime."
    />
  );
}
