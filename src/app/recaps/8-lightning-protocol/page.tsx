import JsonLd from "@/components/seo/JsonLd";
import { recapJsonLd, recapMetadata } from "@/lib/seo/metadata";
import Content from "./content";

export const metadata = recapMetadata("8-lightning-protocol");

export default function Page() {
  return (
    <>
      <JsonLd data={recapJsonLd("8-lightning-protocol")} />
      <Content />
    </>
  );
}
