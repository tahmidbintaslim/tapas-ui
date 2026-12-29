import { NavbarMotion } from "@/components/custom/navbar/navbar-motion";

export default function Page() {
  return (
    <NavbarMotion
      brand="Acme"
      links={[
        { label: "Features", href: "#features" },
        { label: "Pricing", href: "#pricing" },
        { label: "Docs", href: "#docs" },
      ]}
      action={{ label: "Get started", href: "#start" }}
    />
  );
}
