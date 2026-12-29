# YanZhou Blog

个人视频博客（纯静态 HTML / CSS / JS），站点内容、视频与封面都存放在本仓库。

- 线上地址：https://yanzhou-blog.longgong313.workers.dev
- 部署方式：Cloudflare Workers 静态资源 + 一个处理视频分段请求的小 Worker

## 目录结构

```
index.html            首页（按分类分区：Animals / Animation / Tech / Documentaries / Food）
series.html           多集视频的子页（series.html?series=<id>&ep=<n>）
animals.html          分类页：Animals
comedy.html           分类页：Animation
tech.html             分类页：Tech
documentaries.html    分类页：Documentaries
food.html             分类页：Food
styles.css / app.js   样式与前端逻辑（播放器、剧集导航、收藏、评论、登录演示等）
data.js               分类与文章数据（标题、视频、封面、时长、正文、series 字段等）
assets/videos/        站内自托管视频（720p H.264/AAC MP4，共 130 集）
assets/covers/        视频封面图
cloudflare/           Cloudflare 部署配置
  worker.js           对 /assets/videos/* 返回 206 分段响应（视频拖动、Safari 兼容）
  wrangler.jsonc      Worker 与静态资源配置
```

## 多集视频（series）怎么工作

- 同一个视频切成多集时，每条数据加三个字段：`series`（剧集 id）、`seriesTitle`（剧集名）、`episode`（第几集，从 1 开始）。
- 首页和分类页只显示每个 series 的第 1 集（卡片上有“N episodes · Ep 1”角标）。
- 打开第 1 集后，播放器下方有 **Next episode →** 按钮，点击跳到子页 `series.html?series=<id>&ep=2`，在子页里可以连续看后面的集数（子页列出该系列全部集数，可点播、可上一集/下一集）。

## 添加或修改视频

1. 把视频转码后放进 `assets/videos/`（建议 720p、单个文件 < 25MB）：

   ```bash
   ffmpeg -i "原视频.mov" -vf "scale='min(1280,iw)':-2:flags=lanczos,fps=30" \
     -c:v libx264 -preset medium -crf 27 -pix_fmt yuv420p \
     -c:a aac -b:a 96k -ac 2 -movflags +faststart "assets/videos/my-clip.mp4"
   ```

2. 截一帧做封面放到 `assets/covers/`：

   ```bash
   ffmpeg -ss 10 -i "assets/videos/my-clip.mp4" -frames:v 1 -vf "scale='min(960,iw)':-2" -q:v 3 "assets/covers/my-clip.jpg"
   ```

3. 在 `data.js` 的 `INITIAL_POSTS` 中新增或修改条目（`id` 唯一，`category` 取 `animal` / `funny` / `tech` / `documentary` / `food`，`duration` 用 `MM:SS` 且与视频实际时长一致）。多集视频再补上 `series` / `seriesTitle` / `episode`，例如：

   ```js
   { id: "post-my-clip-ep1", title: "My Clip — Part 1", category: "food", duration: "01:05",
     date: "2026-12-28", views: 0, likes: 0, author: "YanZhou", featured: false,
     series: "my-clip", seriesTitle: "My Clip", episode: 1,
     video: "assets/videos/my-clip-part1.mp4", cover: "assets/covers/my-clip-part1.jpg",
     summary: "…", article: ["…"], tags: ["…"], comments: [] }
   ```

## 首页分区

- 首页默认按分类分区展示：顶部 Featured 大图下面，Animals → Animation → Tech → Documentaries → Food 各占一个区块，每块有图标、分类名、视频数量、简介和 **View all →**（未登录点它会先弹登录框，登录后跳到对应分类页）。
- 每个区块内的排序跟随右上角下拉（Latest / Most Viewed / Most Liked）。
- 系列视频仍只显示第 1 集，带“N episodes · Ep 1”角标。
- 输入搜索词或切到收藏时，自动回到原来的混合网格；清空后恢复分区。

## 部署

```bash
cd cloudflare
npx wrangler deploy
```

需要环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`。

部署后会更新：https://yanzhou-blog.longgong313.workers.dev

## 说明

- 站点里的“登录 / 注册 / 评论 / 发布”是浏览器 localStorage 演示逻辑，数据不会跨设备同步。
- 需要“输入邮箱和密码 → 后台发邮箱验证码 → 填对验证码才登录”的完整版本在另一个项目 `yanzhou-blog-cloud`（Node 后端，GitHub `longgong313-hue/yanzhou-blog` 的 `cloud` 分支），线上地址：https://wbapp-8siknhvwwrnq7iy0h31rsc.app.workbuddy.cc/?sharecode=CQEKM72EQS 。本静态站只同步了界面（首页分区等），登录仍是演示逻辑。
- 视频素材来自公开视频平台的二次整理，仅供个人非商业展示。
