import JsonLd from "@/components/seo/JsonLd";
import { sectionJsonLd, sectionMetadata } from "@/lib/seo/metadata";
import Content from "./content";

export const metadata = sectionMetadata("6-protocolo-bitcoin", "transactions");

export default function Page() {
  return (
    <>
      <JsonLd data={sectionJsonLd("6-protocolo-bitcoin", "transactions")} />
      <Content />
    </>
  );
}
