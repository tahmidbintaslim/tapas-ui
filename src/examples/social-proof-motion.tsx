import { SocialProofMotion } from "@/components/custom/social-proof/social-proof-motion";

export default function Page() {
  return (
    <SocialProofMotion
      text="Joined by 300 indie teams (sample)"
      rating={4.8}
      people={["Ana", "Ben", "Cy", "Dee", "Eli"].map((name) => ({ name }))}
    />
  );
}
