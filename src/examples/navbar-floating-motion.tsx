import { NavbarFloatingMotion } from "@/components/custom/navbar-floating/navbar-floating-motion";

export default function Page() {
  return (
    <div className="py-6">
      <NavbarFloatingMotion
        brand="Acme"
        links={[
          { label: "Product", href: "#product" },
          { label: "Pricing", href: "#pricing" },
        ]}
        action={{ label: "Sign up", href: "#signup" }}
      />
    </div>
  );
}
