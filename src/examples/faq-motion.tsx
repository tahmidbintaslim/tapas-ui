import { FaqMotion } from "@/components/custom/faq/faq-motion";

export default function Page() {
  return (
    <FaqMotion
      items={[
        {
          question: "Is it free?",
          answer: "Yes. MIT licensed, for personal and commercial projects.",
        },
        {
          question: "Do I need to install a package?",
          answer: "No. The shadcn CLI copies the component into your project.",
        },
        {
          question: "Does it work with my theme?",
          answer: "Yes. It uses your shadcn theme variables.",
        },
      ]}
    />
  );
}
