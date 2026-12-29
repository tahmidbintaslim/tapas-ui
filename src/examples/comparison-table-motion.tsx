import { ComparisonTableMotion } from "@/components/custom/comparison-table/comparison-table-motion";

export default function Page() {
  return (
    <ComparisonTableMotion
      title="Compare plans"
      caption="Plans compared feature by feature"
      plans={["Hobby", "Pro", "Team"]}
      rows={[
        { feature: "Projects", values: ["1", "10", "Unlimited"] },
        { feature: "Feature reports", values: [false, true, true] },
        { feature: "Single sign-on", values: [false, false, true] },
        { feature: "Support", values: ["Community", "Email", "Priority"] },
      ]}
    />
  );
}
