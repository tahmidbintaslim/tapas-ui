import { HeroVideoMotion } from "@/components/custom/hero-video/hero-video-motion";

export default function Page() {
  return (
    <HeroVideoMotion
      titleAs="h2"
      title="See the product in 60 seconds"
      description="A poster, a play button and your product tour. Sample copy."
      poster="/demo/blog-cover.webp"
      posterAlt="Product tour"
      videoSrc="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
    />
  );
}
