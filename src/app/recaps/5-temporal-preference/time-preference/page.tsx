import JsonLd from "@/components/seo/JsonLd";
import { sectionJsonLd, sectionMetadata } from "@/lib/seo/metadata";
import Content from "./content";

export const metadata = sectionMetadata("5-temporal-preference", "time-preference");

export default function Page() {
  return (
    <>
      <JsonLd data={sectionJsonLd("5-temporal-preference", "time-preference")} />
      <Content />
    </>
  );
}
