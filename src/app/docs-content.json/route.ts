import { source } from "@/lib/source";

// 機器人客服回答問題的依據：只有這裡公開的說明，客服才會回答。
export const dynamic = "force-static";

/** 拿掉 frontmatter、import 與元件標籤，只留文字與表格 */
const toPlain = (mdx: string) =>
  mdx
    .replace(/^---\n[\s\S]*?\n---\n/, "")
    .replace(/^import .*$/gm, "")
    .replace(/<Tab value="([^"]*)">/g, "**$1**")
    .replace(/<br\s*\/?>/g, " ")
    .replace(/<\/?[A-Z][^>]*>/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();

export async function GET() {
  const pages = await Promise.all(
    source.getPages().map(async (page) => ({
      title: page.data.title,
      path: page.url.replace(/^\/docs/, ""),
      content: toPlain(await page.data.getText("raw")),
    })),
  );
  return Response.json({ pages });
}
