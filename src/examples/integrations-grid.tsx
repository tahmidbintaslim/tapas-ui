import { IntegrationsGrid } from "@/components/custom/integrations-grid/integrations-grid";

const sampleIntegrations = [
  "Stripe",
  "Slack",
  "GitHub",
  "Linear",
  "Notion",
  "Vercel",
  "Supabase",
  "Resend",
].map((name) => ({
  name,
  description: "Sample integration",
}));

export default function Page() {
  return (
    <IntegrationsGrid
      title="Works with your stack"
      description="Sample tiles."
      items={sampleIntegrations}
    />
  );
}
