import { NextResponse } from "next/server";
import { absoluteUrl, frameHtml } from "@/lib/frame";
import { leaderboard } from "@/lib/store";

export const runtime = "nodejs";

const buttons = [
  {
    label: "敲木鱼",
    action: "post" as const,
    target: absoluteUrl("/api/frame/submit"),
  },
  {
    label: "刷新榜单",
    action: "post" as const,
    target: absoluteUrl("/api/frame/leaderboard"),
  },
];

const buildImage = (list: string[]) => {
  const listParam = encodeURIComponent(list.join("\n"));
  return absoluteUrl(
    `/api/frame/image?text=${encodeURIComponent("今日榜单 Top 5")}&subtext=${encodeURIComponent(
      "按照今日敲击次数排序"
    )}&list=${listParam}`
  );
};

export async function POST() {
  const rows = leaderboard().slice(0, 5);
  const list =
    rows.length > 0
      ? rows.map((row, idx) => `${idx + 1}. fid ${row.fid}: ${row.count} 次`)
      : ["暂时没人敲木鱼"];

  const image = buildImage(list);

  return new NextResponse(
    frameHtml({
      image,
      buttons,
      postUrl: absoluteUrl("/api/frame/leaderboard"),
    }),
    {
      status: 200,
      headers: { "Content-Type": "text/html" },
    }
  );
}
