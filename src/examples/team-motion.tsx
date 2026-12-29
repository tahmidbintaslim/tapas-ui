import { TeamMotion } from "@/components/custom/team/team-motion";

const samplePeople = [
  { name: "Ana Diaz", role: "Founder", bio: "Writes most of the sections." },
  { name: "Ben Okafor", role: "Design", bio: "Draws them first." },
  { name: "Cy Tanaka", role: "Engineering", bio: "Keeps them accessible." },
  { name: "Dee Morgan", role: "Community", bio: "Answers your issues." },
];

export default function Page() {
  return (
    <TeamMotion title="The people behind it" description="Sample people." people={samplePeople} />
  );
}
