import JsonLd from "@/components/seo/JsonLd";
import { sectionJsonLd, sectionMetadata } from "@/lib/seo/metadata";
import Content from "./content";

export const metadata = sectionMetadata("7-internet-infrastructure", "fundamentals");

export default function Page() {
  return (
    <>
      <JsonLd data={sectionJsonLd("7-internet-infrastructure", "fundamentals")} />
      <Content />
    </>
  );
}
