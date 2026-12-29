import { NavbarFloating } from "@/components/custom/navbar-floating/navbar-floating";

export default function Page() {
  return (
    <div className="py-6">
      <NavbarFloating
        brand="Acme"
        links={[
          { label: "Product", href: "#product" },
          { label: "Pricing", href: "#pricing" },
          { label: "Docs", href: "#docs" },
        ]}
        action={{ label: "Sign up", href: "#signup" }}
      />
    </div>
  );
}
