import { NextRequest, NextResponse } from "next/server";
import { absoluteUrl, frameHtml } from "@/lib/frame";
import { DAILY_LIMIT, incrementFor } from "@/lib/store";

export const runtime = "nodejs";

const buttons = [
  {
    label: "继续敲木鱼",
    action: "post" as const,
    target: absoluteUrl("/api/frame/submit"),
  },
  {
    label: "查看榜单",
    action: "post" as const,
    target: absoluteUrl("/api/frame/leaderboard"),
  },
];

const buildImage = (title: string, subtitle: string) =>
  absoluteUrl(
    `/api/frame/image?text=${encodeURIComponent(title)}&subtext=${encodeURIComponent(
      subtitle
    )}`
  );

const frameResponse = (image: string) =>
  new NextResponse(
    frameHtml({
      image,
      buttons,
      postUrl: absoluteUrl("/api/frame/submit"),
    }),
    { status: 200, headers: { "Content-Type": "text/html" } }
  );

export async function POST(req: NextRequest) {
  type FrameRequestBody = { untrustedData?: { fid?: number } };
  let body: FrameRequestBody | null = null;
  try {
    body = await req.json();
  } catch {
    return frameResponse(buildImage("解析请求失败", "请重试"));
  }

  const fid = Number(body?.untrustedData?.fid);
  if (!Number.isFinite(fid)) {
    return frameResponse(buildImage("缺少 fid", "需要 Farcaster fid 才能计数"));
  }

  const { count, remaining, limitReached } = incrementFor(fid);

  if (limitReached) {
    return frameResponse(
      buildImage(`今日已敲满 ${DAILY_LIMIT} 次`, "明天再来积德吧")
    );
  }

  return frameResponse(
    buildImage(`已敲 ${count}/${DAILY_LIMIT}`, `今日剩余 ${remaining} 次`)
  );
}
