import { LogoCloud } from "@/components/custom/logo-cloud/logo-cloud";

export default function Page() {
  return (
    <LogoCloud
      logos={[{ name: "Acme" }, { name: "Globex" }, { name: "Initech" }, { name: "Umbrella" }]}
    />
  );
}
