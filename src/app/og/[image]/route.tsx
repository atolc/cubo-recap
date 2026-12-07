import { ImageResponse } from "next/og";
import { recaps } from "@/lib/seo/recaps";
import { SITE_NAME } from "@/lib/seo/site";

export const dynamic = "force-static";
export const dynamicParams = false;

// A route handler instead of `opengraph-image.tsx`: that one exports files without
// extension, which GitHub Pages does not serve as image/png.
export function generateStaticParams() {
  return ["home", ...recaps.map((r) => r.slug)].map((name) => ({ image: `${name}.png` }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ image: string }> }) {
  const { image } = await params;
  const recap = recaps.find((r) => `${r.slug}.png` === image);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0a0a0a",
          color: "#fafafa",
          borderBottom: "16px solid #f7931a",
        }}
      >
        <div style={{ display: "flex", fontSize: 36, color: "#f7931a" }}>{SITE_NAME}</div>
        <div style={{ display: "flex", fontSize: 76, lineHeight: 1.15 }}>
          {recap?.title ?? "Aprende Bitcoin con masterclasses interactivas"}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#a3a3a3" }}>
          {recap?.lecture ?? "Quizzes, flashcards y simuladores en español"}
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
