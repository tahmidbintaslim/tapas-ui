import { BlogCardMotion } from "@/components/custom/blog-card/blog-card-motion";

export default function Page() {
  return (
    <BlogCardMotion
      title="Building a landing page in an afternoon"
      excerpt="Pick the sections you need, install them with one command and spend the rest of the day on copy."
      author="Sarah Wilson"
      date="2026-01-15"
      readTime="5 min read"
      category="Guide"
      image="/demo/blog-cover.webp"
      className="w-full max-w-sm"
    />
  );
}
