import JsonLd from "@/components/seo/JsonLd";
import { homeJsonLd, homeMetadata } from "@/lib/seo/metadata";
import Content from "./content";

export const metadata = homeMetadata();

export default function Page() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Content />
    </>
  );
}
