type FrameButton = {
  label: string;
  action?: "post" | "post_redirect" | "link";
  target?: string;
};

type FrameOptions = {
  image: string;
  buttons: FrameButton[];
  postUrl: string;
};

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

const escapeAttr = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export const absoluteUrl = (path: string) =>
  path.startsWith("http") ? path : `${APP_URL.replace(/\/$/, "")}${path}`;

export function frameHtml({ image, buttons, postUrl }: FrameOptions) {
  const parts = [
    '<!doctype html><html><head>',
    '<meta property="og:title" content="每日敲木鱼101次">',
    `<meta property="og:image" content="${escapeAttr(image)}">`,
    '<meta name="fc:frame" content="vNext">',
    `<meta name="fc:frame:image" content="${escapeAttr(image)}">`,
    `<meta name="fc:frame:post_url" content="${escapeAttr(postUrl)}">`,
  ];

  buttons.slice(0, 4).forEach((button, idx) => {
    const index = idx + 1;
    parts.push(`<meta name="fc:frame:button:${index}" content="${escapeAttr(button.label)}">`);
    parts.push(
      `<meta name="fc:frame:button:${index}:action" content="${escapeAttr(
        button.action ?? "post"
      )}">`
    );
    if (button.target) {
      parts.push(
        `<meta name="fc:frame:button:${index}:target" content="${escapeAttr(button.target)}">`
      );
    }
  });

  parts.push("</head><body></body></html>");
  return parts.join("");
}
