import { TestimonialsWallMotion } from "@/components/custom/testimonials-wall/testimonials-wall-motion";

const sampleQuotes = [
  {
    quote: "We replaced a week of landing-page work with an afternoon.",
    author: "Maya R.",
    role: "Founder",
  },
  {
    quote: "The sections picked up our theme the moment we installed them.",
    author: "Leo K.",
    role: "Frontend lead",
  },
  {
    quote: "Readable code we could change. That's the whole point.",
    author: "Priya S.",
    role: "Indie hacker",
  },
  {
    quote: "Pricing and FAQ in ten minutes, accessible out of the box.",
    author: "Tom W.",
    role: "Designer",
  },
  {
    quote: "Plain versions for the server, motion where we wanted it.",
    author: "Ana P.",
    role: "Engineer",
  },
  { quote: "Our launch page finally looks like the product.", author: "Chris D.", role: "Founder" },
];

export default function Page() {
  return (
    <TestimonialsWallMotion
      title="What builders say"
      description="Sample quotes."
      items={sampleQuotes}
    />
  );
}
