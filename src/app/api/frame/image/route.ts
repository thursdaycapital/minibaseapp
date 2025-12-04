import { NextRequest } from "next/server";

export const runtime = "nodejs";

const escapeXml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const title = escapeXml(searchParams.get("text") ?? "每日敲木鱼 101 次");
  const subtext = escapeXml(
    searchParams.get("subtext") ?? "敲够 101 次，功德 +1"
  );
  const listRaw = searchParams.get("list");
  const list = listRaw
    ? listRaw
        .split("\n")
        .map((item) => item.trim())
        .filter(Boolean)
    : [];

  const listContent = list
    .map((item, idx) => {
      const y = 220 + idx * 42;
      return `<text x="48" y="${y}" font-size="26" fill="#0f172a" font-family="Arial, sans-serif">${escapeXml(
        item
      )}</text>`;
    })
    .join("");

  const svg = `
<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="bg" x1="0" x2="1" y1="0" y2="1">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#f8fafc"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#bg)" rx="32"/>
  <text x="48" y="120" font-size="56" font-weight="700" fill="#0f172a" font-family="Arial, sans-serif">${title}</text>
  <text x="48" y="180" font-size="28" fill="#1f2937" font-family="Arial, sans-serif">${subtext}</text>
  ${listContent || `<text x="48" y="230" font-size="26" fill="#334155" font-family="Arial, sans-serif">每日前 5 榜单将在这里展示</text>`}
</svg>`;

  return new Response(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml",
      "Cache-Control": "no-store",
    },
  });
}
