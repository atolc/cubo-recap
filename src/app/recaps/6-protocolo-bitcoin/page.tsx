import JsonLd from "@/components/seo/JsonLd";
import { recapJsonLd, recapMetadata } from "@/lib/seo/metadata";
import Content from "./content";

export const metadata = recapMetadata("6-protocolo-bitcoin");

export default function Page() {
  return (
    <>
      <JsonLd data={recapJsonLd("6-protocolo-bitcoin")} />
      <Content />
    </>
  );
}
