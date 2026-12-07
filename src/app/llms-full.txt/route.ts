import { getGlossary, getQA, recaps } from "@/lib/seo/recaps";
import { SITE_DESCRIPTION, SITE_NAME, absoluteUrl } from "@/lib/seo/site";

export const dynamic = "force-static";

export function GET() {
  const blocks = [`# ${SITE_NAME}`, `> ${SITE_DESCRIPTION}`];
  for (const recap of recaps) {
    blocks.push(
      `## ${recap.title}`,
      `${recap.lecture}\nURL: ${absoluteUrl(recap.path)}`,
      recap.description,
      recap.summary
    );
    for (const s of recap.sections) {
      blocks.push(`### ${s.title}`, `URL: ${absoluteUrl(s.path)}`, s.description);
    }
    const glossary = getGlossary(recap);
    if (glossary.length) {
      blocks.push(
        `### Conceptos clave: ${recap.title}`,
        glossary.map((g) => `- **${g.term}**: ${g.definition}`).join("\n")
      );
    }
    const qa = getQA(recap);
    if (qa.length) {
      blocks.push(`### Preguntas y respuestas: ${recap.title}`);
      for (const { question, answer } of qa) blocks.push(`**${question}**\n${answer}`);
    }
  }
  return new Response(`${blocks.join("\n\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
