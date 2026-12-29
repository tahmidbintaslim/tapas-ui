import { TestimonialCard } from "@/components/custom/testimonial-card/testimonial-card";

export default function Page() {
  return (
    <TestimonialCard
      testimonial="We swapped our hand-built landing page for Tapas sections in an afternoon. Sample quote."
      author="Sarah Johnson"
      role="Product Manager"
      company="Example Co"
      rating={5}
      avatar="/demo/avatar.webp"
      className="w-full max-w-md"
    />
  );
}
