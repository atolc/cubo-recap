import JsonLd from "@/components/seo/JsonLd";
import { sectionJsonLd, sectionMetadata } from "@/lib/seo/metadata";
import Content from "./content";

export const metadata = sectionMetadata("4-where-bitcoin", "scalability");

export default function Page() {
  return (
    <>
      <JsonLd data={sectionJsonLd("4-where-bitcoin", "scalability")} />
      <Content />
    </>
  );
}
