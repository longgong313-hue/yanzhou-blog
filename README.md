# YanZhou Blog

个人视频博客（纯静态 HTML / CSS / JS），站点内容、视频与封面都存放在本仓库。

- 线上地址：https://yanzhou-blog.longgong313.workers.dev
- 部署方式：Cloudflare Workers 静态资源 + 一个处理视频分段请求的小 Worker

## 目录结构

```
index.html            首页（All Stories）
animals.html          分类页：Animals
comedy.html           分类页：Animation
tech.html             分类页：Tech
documentaries.html    分类页：Documentaries
food.html             分类页：Food
styles.css / app.js   样式与前端逻辑（播放器、收藏、评论、登录演示等）
data.js               分类与文章数据（标题、视频、封面、时长、正文等）
assets/videos/        站内自托管视频（720p H.264/AAC MP4）
assets/covers/        视频封面图
cloudflare/           Cloudflare 部署配置
  worker.js           对 /assets/videos/* 返回 206 分段响应（视频拖动、Safari 兼容）
  wrangler.jsonc      Worker 与静态资源配置
```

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

3. 在 `data.js` 的 `INITIAL_POSTS` 中新增或修改条目（`id` 唯一，`category` 取 `animal` / `funny` / `tech` / `documentary` / `food`，`duration` 用 `MM:SS` 且与视频实际时长一致）。

## 部署

```bash
cd cloudflare
npx wrangler deploy
```

需要环境变量 `CLOUDFLARE_API_TOKEN` 和 `CLOUDFLARE_ACCOUNT_ID`。

部署后会更新：https://yanzhou-blog.longgong313.workers.dev

## 说明

- 站点里的“登录 / 注册 / 评论 / 发布”是浏览器 localStorage 演示逻辑，数据不会跨设备同步。
- 视频素材来自公开视频平台的二次整理，仅供个人非商业展示。
