import { Navbar } from "@/components/custom/navbar/navbar";

export default function Page() {
  return (
    <Navbar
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
