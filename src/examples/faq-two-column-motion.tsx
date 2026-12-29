import { FaqTwoColumnMotion } from "@/components/custom/faq-two-column/faq-two-column-motion";

export default function Page() {
  return (
    <FaqTwoColumnMotion
      description="Can't find what you need? Sample copy."
      contact={{ label: "Email us", href: "#contact" }}
      items={[
        { question: "Is it free?", answer: "Yes, MIT licensed." },
        { question: "Do I need a package?", answer: "No, the code lands in your project." },
      ]}
    />
  );
}
