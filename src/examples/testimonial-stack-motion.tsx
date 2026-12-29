import { TestimonialStackMotion } from "@/components/custom/testimonial-stack/testimonial-stack-motion";

const quotes = [
  {
    quote:
      "We swapped our hero the night before launch and nothing else on the page had to change.",
    author: "Ana Diaz",
    role: "Founder, sample app (fictional)",
  },
  {
    quote: "The pricing section took my checkout links as plain hrefs. I had it live before lunch.",
    author: "Ben Okafor",
    role: "Indie hacker (fictional)",
  },
  {
    quote: "It picked up our shadcn theme without a single override, dark mode included.",
    author: "Cy Tanaka",
    role: "Designer (fictional)",
  },
  {
    quote: "I could read every file it installed. That is why I trusted it on a launch page.",
    author: "Dee Marsh",
    role: "Solo developer (fictional)",
  },
];

export default function Page() {
  return (
    <TestimonialStackMotion
      title="What founders say"
      description="Sample quotes from fictional people."
      items={quotes}
    />
  );
}
