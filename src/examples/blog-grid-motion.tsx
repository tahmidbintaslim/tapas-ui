import { BlogGridMotion } from "@/components/custom/blog-grid/blog-grid-motion";

const samplePosts = [
  {
    title: "Ship a landing page in an afternoon",
    excerpt: "Pick sections, install, write copy. Sample post.",
    author: "Ana Diaz",
    date: "2026-10-12",
    readTime: "5 min read",
    category: "Guide",
    image: "/demo/blog-cover.webp",
    href: "#post-1",
  },
  {
    title: "Plain or motion: when to animate",
    excerpt: "Motion should carry meaning. Sample post.",
    author: "Ben Okafor",
    date: "2026-10-20",
    readTime: "4 min read",
    category: "Design",
    href: "#post-2",
  },
  {
    title: "Accessible pricing tables",
    excerpt: "Prices that screen readers can read. Sample post.",
    author: "Cy Tanaka",
    date: "2026-10-28",
    readTime: "6 min read",
    category: "A11y",
    href: "#post-3",
  },
];

export default function Page() {
  return (
    <BlogGridMotion
      title="From the blog"
      description="Sample posts."
      posts={samplePosts}
      viewAll={{ label: "All posts", href: "#blog" }}
    />
  );
}
