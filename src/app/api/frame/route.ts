import { NextRequest, NextResponse } from "next/server";
import { absoluteUrl, frameHtml } from "@/lib/frame";

export const runtime = "nodejs";

const introImage = () =>
  absoluteUrl(
    `/api/frame/image?text=${encodeURIComponent(
      "每日敲木鱼 101 次"
    )}&subtext=${encodeURIComponent("点击敲木鱼，今日限 101 次")}`
  );

const frameButtons = [
  {
    label: "敲木鱼",
    action: "post" as const,
    target: absoluteUrl("/api/frame/submit"),
  },
  {
    label: "查看榜单",
    action: "post" as const,
    target: absoluteUrl("/api/frame/leaderboard"),
  },
];

const buildFrame = (image?: string) =>
  frameHtml({
    image: image ?? introImage(),
    buttons: frameButtons,
    postUrl: absoluteUrl("/api/frame/submit"),
  });

export async function GET() {
  return new NextResponse(buildFrame(), {
    status: 200,
    headers: { "Content-Type": "text/html" },
  });
}

export async function POST(req: NextRequest) {
  // Warpcast may POST without body for preview; fall back to intro.
  if (!req.body) {
    return new NextResponse(buildFrame(), {
      status: 200,
      headers: { "Content-Type": "text/html" },
    });
  }

  return new NextResponse(buildFrame(), {
    status: 200,
    headers: { "Content-Type": "text/html" },
  });
}
