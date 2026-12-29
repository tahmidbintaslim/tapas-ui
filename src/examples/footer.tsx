import { Footer } from "@/components/custom/footer/footer";

export default function Page() {
  return (
    <Footer
      brand="Acme"
      note="© Acme. Sample content."
      columns={[
        {
          title: "Product",
          links: [
            { label: "Features", href: "#features" },
            { label: "Pricing", href: "#pricing" },
          ],
        },
        {
          title: "Company",
          links: [
            { label: "About", href: "#about" },
            { label: "Blog", href: "#blog" },
          ],
        },
      ]}
    />
  );
}
