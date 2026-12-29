import { Faq } from "@/components/custom/faq/faq";

export default function Page() {
  return (
    <Faq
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
