import { NotFound } from "@/components/custom/not-found/not-found";

export default function Page() {
  return <NotFound titleAs="h2" links={[{ label: "Read the docs", href: "#docs" }]} />;
}
