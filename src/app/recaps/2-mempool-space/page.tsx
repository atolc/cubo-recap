import JsonLd from "@/components/seo/JsonLd";
import { recapJsonLd, recapMetadata } from "@/lib/seo/metadata";
import Content from "./content";

export const metadata = recapMetadata("2-mempool-space");

export default function Page() {
  return (
    <>
      <JsonLd data={recapJsonLd("2-mempool-space")} />
      <Content />
    </>
  );
}
