# 每日敲木鱼 101 次（Farcaster Mini App）

最小可运行的 Warpcast Mini App，包含：
- 按钮 1「敲木鱼」：为当前 fid 计数 +1，每日封顶 101 次。
- 按钮 2「查看榜单」：返回当日 Top 5 榜单。
- 简单 SVG 画面输出，默认内存存储（演示用，Vercel 可能随实例重启丢数据）。

## 快速开始
```bash
npm install
npm run dev
# 打开 http://localhost:3000
```

### 关键地址
- Frame 入口：`/api/frame`（发布到 Warpcast 时使用完整域名）
- 提交计数：`/api/frame/submit`
- 榜单：`/api/frame/leaderboard`
- 动态图：`/api/frame/image`

### 环境变量
- `NEXT_PUBLIC_APP_URL`：站点根域名（默认 `http://localhost:3000`）。部署到 Vercel 时请设置为生产域名，否则 Frame 元数据中的链接会指向 localhost。

### 本地 curl 测试
```bash
# 获取初始 Frame
curl -X POST http://localhost:3000/api/frame

# 模拟敲木鱼
curl -X POST http://localhost:3000/api/frame/submit \
  -H "Content-Type: application/json" \
  -d '{"untrustedData":{"fid":123}}'

# 查看榜单
curl -X POST http://localhost:3000/api/frame/leaderboard
```

### 部署到 Vercel
1) 在 Vercel Dashboard 配置环境变量 `NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app`。  
2) 部署后，将 Warpcast Frame URL 填写为 `https://your-domain.vercel.app/api/frame`。  
3) 当前使用内存存储，生产建议换为 KV/Redis/数据库并按日重置。
