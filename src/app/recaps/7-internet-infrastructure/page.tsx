import JsonLd from "@/components/seo/JsonLd";
import { recapJsonLd, recapMetadata } from "@/lib/seo/metadata";
import Content from "./content";

export const metadata = recapMetadata("7-internet-infrastructure");

export default function Page() {
  return (
    <>
      <JsonLd data={recapJsonLd("7-internet-infrastructure")} />
      <Content />
    </>
  );
}
