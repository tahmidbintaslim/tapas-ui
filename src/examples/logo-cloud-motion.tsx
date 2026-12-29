import { LogoCloudMotion } from "@/components/custom/logo-cloud/logo-cloud-motion";

export default function Page() {
  return (
    <LogoCloudMotion
      logos={[{ name: "Acme" }, { name: "Globex" }, { name: "Initech" }, { name: "Umbrella" }]}
    />
  );
}
