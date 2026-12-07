import JsonLd from "@/components/seo/JsonLd";
import { recapJsonLd, recapMetadata } from "@/lib/seo/metadata";
import Content from "./content";

export const metadata = recapMetadata("5-temporal-preference");

export default function Page() {
  return (
    <>
      <JsonLd data={recapJsonLd("5-temporal-preference")} />
      <Content />
    </>
  );
}
