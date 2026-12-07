import JsonLd from "@/components/seo/JsonLd";
import { recapJsonLd, recapMetadata } from "@/lib/seo/metadata";
import Content from "./content";

export const metadata = recapMetadata("3-how-bitcoin");

export default function Page() {
  return (
    <>
      <JsonLd data={recapJsonLd("3-how-bitcoin")} />
      <Content />
    </>
  );
}
