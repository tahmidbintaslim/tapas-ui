import { Contact } from "@/components/custom/contact/contact";

export default function Page() {
  return (
    <Contact
      description="We reply within two working days. Sample copy."
      action="/api/contact"
      details={[
        { label: "Email", value: "hello@example.com", href: "mailto:hello@example.com" },
        { label: "Office", value: "Sample Street 1, Example City" },
      ]}
    />
  );
}
