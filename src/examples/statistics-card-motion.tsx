import { StatisticsCardMotion } from "@/components/custom/statistics-card/statistics-card-motion";
import { Users } from "lucide-react";

export default function Page() {
  return (
    <StatisticsCardMotion
      title="Monthly active users"
      value="125,430"
      change={12.5}
      changePeriod="vs last month"
      icon={Users}
      className="w-full max-w-sm"
    />
  );
}
