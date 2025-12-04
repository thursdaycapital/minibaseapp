export default function Home() {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const frameUrl = `${appUrl.replace(/\/$/, "")}/api/frame`;
  const samplePayload = '{"untrustedData":{"fid":123}}';

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-10 bg-white px-6 py-14 text-slate-900">
      <header className="flex flex-col gap-4">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
          Farcaster Mini App
        </p>
        <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
          每日敲木鱼 101 次 · 带排行榜
        </h1>
        <p className="text-lg text-slate-600">
          按钮 1「敲木鱼」会为当前 fid +1（每日封顶 101 次）。按钮 2「查看榜单」返回当日 Top 5
          计数。当前实现使用内存存储，部署到 Vercel 后用于演示。
        </p>
      </header>

      <section className="rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5">
        <h2 className="text-xl font-semibold text-slate-900">Frame URL</h2>
        <p className="mt-2 text-slate-600">
          在 Warpcast 创建 Frame 时使用：
          <br />
          <code className="mt-1 inline-block rounded bg-white px-3 py-1 text-sm text-slate-800">
            {frameUrl}
          </code>
        </p>
        <p className="mt-3 text-sm text-slate-500">
          可本地测试：<code>curl -X POST {frameUrl}</code> 或{" "}
          <code>
            curl -X POST {frameUrl}/submit -H &apos;Content-Type: application/json&apos; -d
            &apos;{samplePayload}&apos;
          </code>
        </p>
      </section>

      <section className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 px-6 py-5">
          <h3 className="text-lg font-semibold text-slate-900">本地运行</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600">
            <li><code>npm install</code></li>
            <li><code>npm run dev</code> 并打开 <code>http://localhost:3000</code></li>
            <li>设置 <code>NEXT_PUBLIC_APP_URL</code>（本地可省略，默认 http://localhost:3000）</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-slate-200 px-6 py-5">
          <h3 className="text-lg font-semibold text-slate-900">部署到 Vercel</h3>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-slate-600">
            <li><code>npm run build</code> 确认通过</li>
            <li>在 Vercel 环境变量里设置 <code>NEXT_PUBLIC_APP_URL</code>（指向生产域名）</li>
            <li>部署完成后，将 Frame URL 更新为线上地址</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
