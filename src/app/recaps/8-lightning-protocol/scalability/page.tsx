import JsonLd from "@/components/seo/JsonLd";
import { sectionJsonLd, sectionMetadata } from "@/lib/seo/metadata";
import Content from "./content";

export const metadata = sectionMetadata("8-lightning-protocol", "scalability");

export default function Page() {
  return (
    <>
      <JsonLd data={sectionJsonLd("8-lightning-protocol", "scalability")} />
      <Content />
    </>
  );
}
