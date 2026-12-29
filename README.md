# 砚舟博客 · 邮箱验证码登录版（yanzhou-blog-cloud）

这是带**真实邮箱验证码**的完整站点：注册 / 登录时输入邮箱和密码，服务器会往这个邮箱发一封 6 位数字验证码邮件，填对验证码之后才会真正登录成功。

- 后端：纯 Node.js（`http` 模块 + `nodemailer`），无框架、无外部数据库
- 数据：`data/db.json`（用户、会话、待验证的验证码），首次启动自动创建
- 页面：`index.html`、`animals.html`、`comedy.html`、`tech.html`、`documentaries.html`、`food.html`、`series.html`、`styles.css`、`app.js`、`data.js`
- 视频/封面：本目录没有 `assets/` 时，`/assets/*` 会 302 跳转到原来的 Cloudflare 站点 `https://yanzhou-blog.longgong313.workers.dev/assets/...`（可用 `assetsBase` 配置）

## 一、验证码登录流程

1. 用户点右上角 **Log In**（或在分类页的会员门禁点登录）
2. 输入邮箱 + 密码（注册时还要填显示昵称），点 **Log In / Create Account**
3. 服务器校验后生成 6 位验证码（10 分钟有效），通过 SMTP 发到该邮箱
4. 弹窗切到第二步 "Check Your Inbox"：填入验证码，点 **Verify & Log In / Verify & Create Account**
5. 验证通过 → 服务器创建账号（注册时）并下发 `HttpOnly` 会话 Cookie `yz_session`（30 天）→ 页面进入已登录状态

安全细节：

- 密码用 `scrypt` + 随机盐哈希后存储，从不保存明文；旧的浏览器本地演示账号 `yanzhou_users` 会在加载时自动清除
- 验证码只存哈希，10 分钟过期；同一个验证码最多输错 5 次；同一邮箱 60 秒内只能发一次、每小时最多 8 次；按 IP 限流
- 登录模式：邮箱不存在或密码错误统一提示 "Incorrect email or password."
- 会话令牌只存哈希；Cookie 为 `HttpOnly; SameSite=Lax`，HTTPS 下自动带 `Secure`
- 前端只在 `localStorage` 缓存一份 `{email, nickname}` 用来即时显示，页面加载时会用 `/api/auth/me` 向服务器确认；退出登录会同时清掉服务器会话和本地缓存

## 二、配置发件邮箱（SMTP）

编辑 `config.json`：

```json
{
  "smtp": {
    "host": "smtp.qq.com",
    "port": 465,
    "secure": true,
    "user": "你的邮箱@qq.com",
    "pass": "邮箱授权码（不是 QQ 密码）",
    "from": "YanZhou Blog <你的邮箱@qq.com>"
  },
  "siteName": "YanZhou Blog",
  "devMode": false,
  "cookieSecure": "auto",
  "assetsBase": "https://yanzhou-blog.longgong313.workers.dev"
}
```

常见邮箱参数：

| 邮箱 | host | port | secure | 密码填什么 |
| --- | --- | --- | --- | --- |
| QQ 邮箱 | smtp.qq.com | 465 | true | 设置 → 账户 → 开启 SMTP 服务后生成的「授权码」 |
| 163 邮箱 | smtp.163.com | 465 | true | 设置 → POP3/SMTP → 开启后生成的「客户端授权密码」 |
| 126 邮箱 | smtp.126.com | 465 | true | 同上 |
| Gmail | smtp.gmail.com | 465 | true | Google 账号「应用专用密码」（需开启两步验证） |
| Outlook / Hotmail | smtp-mail.outlook.com | 587 | false | 账号密码或应用密码 |

也可以用环境变量覆盖（优先级高于 `config.json`）：
`SMTP_HOST`、`SMTP_PORT`、`SMTP_SECURE`、`SMTP_USER`、`SMTP_PASS`、`SMTP_FROM`、`SITE_NAME`、`DEV_MODE`、`DEV_MAIL`、`COOKIE_SECURE`、`ASSETS_BASE`、`DATA_DIR`、`PORT`。

> 没配 SMTP 时：`devMode: true`（或 `DEV_MODE=1`）会把验证码打印到服务器控制台并直接填到页面输入框里，方便本地测试；正式环境请保持 `devMode: false`，否则会提示 "Email delivery is not set up on this server yet"。
> 本机想用"验证码自动填"但 `config.json` 里已经填了真实 SMTP 时，用 `DEV_MODE=1 DEV_MAIL=1 npm start`，不会真的发邮件。

## 二点五、首页分类分区

- 首页默认（未搜索、未筛选、未看收藏时）按 `CATEGORIES` 顺序显示 5 个区块：Animals / Animation / Tech / Documentaries / Food
- 每个区块有：图标、分类名、视频数、一句简介、`View all →`（跳到对应分类页；未登录时会先弹出登录框）
- 系列视频在区块里仍然只显示第 1 集（带 "N episodes · Ep 1" 角标），点开后在播放器里点「Next episode」进系列子页
- 搜索、点收藏筛选时自动回到原来的混合网格；清空后恢复分区
- 顶部 Featured 大图仍保留，并会从所属分类区块里排除，避免重复

## 三、本地运行

```bash
cd yanzhou-blog-cloud
npm install
npm start                 # http://localhost:8787
# 本地测试（不发真邮件，验证码自动填好）：
DEV_MODE=1 npm start      # Windows cmd: set DEV_MODE=1 && npm start
```

## 四、API 一览

| 方法 | 路径 | 请求体 | 说明 |
| --- | --- | --- | --- |
| POST | `/api/auth/request-code` | `{ mode: "register"\|"login", email, password, nickname? }` | 校验邮箱/密码，生成并发送 6 位验证码。返回 `{ ok, email, mode, resendAfter, expiresIn }` |
| POST | `/api/auth/verify-code` | `{ email, code }` | 校验验证码；成功则建号/建会话并 `Set-Cookie: yz_session=...`，返回 `{ ok, user, isNew }` |
| GET | `/api/auth/me` | — | 返回 `{ user: { email, nickname } \| null }` |
| POST | `/api/auth/logout` | — | 删除服务器会话并清除 Cookie |
| GET | `/api/health` | — | 健康检查 |

错误统一返回 `{ error, message }`，`message` 可直接显示给用户（英文文案与站点界面一致）。

## 五、目录结构

```
yanzhou-blog-cloud/
├── server.js          # HTTP 服务：静态文件 + /api/auth/* + /assets 跳转
├── store.js           # JSON 文件存储：用户、会话、验证码（scrypt 哈希、限流、过期）
├── mailer.js          # nodemailer SMTP 发信 + 验证码邮件模板（英文 + 中文）
├── config.json        # 本机配置（含 SMTP 账号，已被 .gitignore 忽略，不会对外提供访问）
├── config.example.json
├── data/db.json       # 运行时自动生成（用户 / 会话 / 待验证码）
├── *.html / styles.css / app.js / data.js
└── package.json
```

## 六、部署注意

- 服务监听 `process.env.PORT || 8787`，绑定 `0.0.0.0`
- 需要把 `config.json` 里的 SMTP 配置一并带上（或部署环境里设置上面的环境变量）
- `server.js` 的静态文件走白名单，`config.json`、`data/`、`server.js` 等都不会被当成静态文件返回
- 若以后把整个站点搬到别的域名，把 `assetsBase` 改成新的资源地址，或把 `assets/` 文件夹拷进来即可本地托管
