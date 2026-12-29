import { NotFoundMotion } from "@/components/custom/not-found/not-found-motion";

export default function Page() {
  return <NotFoundMotion titleAs="h2" links={[{ label: "Read the docs", href: "#docs" }]} />;
}
