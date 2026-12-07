import JsonLd from "@/components/seo/JsonLd";
import { sectionJsonLd, sectionMetadata } from "@/lib/seo/metadata";
import Content from "./content";

export const metadata = sectionMetadata("3-how-bitcoin", "virtualization");

export default function Page() {
  return (
    <>
      <JsonLd data={sectionJsonLd("3-how-bitcoin", "virtualization")} />
      <Content />
    </>
  );
}
