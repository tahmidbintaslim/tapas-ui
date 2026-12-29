import { FooterSimple } from "@/components/custom/footer-simple/footer-simple";

export default function Page() {
  return (
    <FooterSimple
      brand="Acme"
      note="© Acme. Sample content."
      links={[
        { label: "Privacy", href: "#privacy" },
        { label: "Terms", href: "#terms" },
        { label: "Contact", href: "#contact" },
      ]}
    />
  );
}
