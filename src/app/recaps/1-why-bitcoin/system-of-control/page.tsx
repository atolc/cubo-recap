import JsonLd from "@/components/seo/JsonLd";
import { sectionJsonLd, sectionMetadata } from "@/lib/seo/metadata";
import Content from "./content";

export const metadata = sectionMetadata("1-why-bitcoin", "system-of-control");

export default function Page() {
  return (
    <>
      <JsonLd data={sectionJsonLd("1-why-bitcoin", "system-of-control")} />
      <Content />
    </>
  );
}
