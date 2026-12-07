import { recaps } from "@/lib/seo/recaps";
import { SITE_DESCRIPTION, SITE_NAME, absoluteUrl } from "@/lib/seo/site";

export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${SITE_NAME}`,
    `> ${SITE_DESCRIPTION}`,
    `Contenido completo en un solo archivo: [llms-full.txt](${absoluteUrl("/llms-full.txt")})`,
    ...recaps.map((r) =>
      [
        `## ${r.title}`,
        "",
        `- [${r.title}](${absoluteUrl(r.path)}): ${r.description}`,
        ...r.sections.map((s) => `- [${s.title}](${absoluteUrl(s.path)}): ${s.description}`),
      ].join("\n")
    ),
  ].join("\n\n");
  return new Response(`${body}\n`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
