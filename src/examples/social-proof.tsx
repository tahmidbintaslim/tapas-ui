import { SocialProof } from "@/components/custom/social-proof/social-proof";

export default function Page() {
  return (
    <SocialProof
      text="Joined by 300 indie teams (sample)"
      rating={4.8}
      people={["Ana", "Ben", "Cy", "Dee", "Eli"].map((name) => ({ name }))}
    />
  );
}
