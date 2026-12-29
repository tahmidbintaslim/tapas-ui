import { FaqTwoColumn } from "@/components/custom/faq-two-column/faq-two-column";

export default function Page() {
  return (
    <FaqTwoColumn
      description="Can't find what you need? Sample copy."
      contact={{ label: "Email us", href: "#contact" }}
      items={[
        { question: "Is it free?", answer: "Yes, MIT licensed." },
        { question: "Do I need a package?", answer: "No, the code lands in your project." },
        { question: "Does it work with my theme?", answer: "Yes, it reads your shadcn tokens." },
      ]}
    />
  );
}
