"use strict";

// YanZhou Blog · Node HTTP server
// - Serves the static site (HTML / CSS / JS / data.js)
// - Serves /assets/* from ./assets when present, otherwise redirects to the CDN (existing Cloudflare site)
// - Auth API with email verification codes:
//     POST /api/auth/request-code   { mode: "register"|"login", email, password, nickname? }
//     POST /api/auth/verify-code    { email, code }
//     GET  /api/auth/me
//     POST /api/auth/logout

const http = require("http");
const fs = require("fs");
const path = require("path");
const store = require("./store");
const { createMailer } = require("./mailer");

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 8787;

function loadConfig() {
  let fileCfg = {};
  try {
    fileCfg = JSON.parse(fs.readFileSync(path.join(ROOT, "config.json"), "utf8"));
  } catch (err) {
    if (err && err.code !== "ENOENT") console.error("[config] could not parse config.json:", err.message);
  }
  const smtp = fileCfg.smtp || {};
  const env = process.env;
  const bool = (v, fallback) => (v === undefined || v === "" ? fallback : v === "1" || v === "true");
  return {
    siteName: env.SITE_NAME || fileCfg.siteName || "YanZhou Blog",
    devMode: bool(env.DEV_MODE, fileCfg.devMode === true),
    // When DEV_MODE is on, DEV_MAIL=1 prints codes to the console instead of sending real email (for local testing)
    devMail: bool(env.DEV_MAIL, fileCfg.devMail === true),
    cookieSecure: env.COOKIE_SECURE !== undefined && env.COOKIE_SECURE !== "" ? env.COOKIE_SECURE : fileCfg.cookieSecure !== undefined ? fileCfg.cookieSecure : "auto",
    assetsBase: String(env.ASSETS_BASE || fileCfg.assetsBase || "https://yanzhou-blog.longgong313.workers.dev").replace(/\/+$/, ""),
    smtp: {
      host: env.SMTP_HOST || smtp.host || "",
      port: Number(env.SMTP_PORT || smtp.port || 465),
      secure: bool(env.SMTP_SECURE, smtp.secure !== false),
      user: env.SMTP_USER || smtp.user || "",
      pass: env.SMTP_PASS || smtp.pass || "",
      from: env.SMTP_FROM || smtp.from || ""
    }
  };
}

const config = loadConfig();
const mailer = createMailer(config);
const DEV_MODE = config.devMode;

const STATIC_FILES = new Set([
  "index.html",
  "animals.html",
  "comedy.html",
  "tech.html",
  "documentaries.html",
  "food.html",
  "series.html",
  "styles.css",
  "app.js",
  "data.js"
]);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".ico": "image/x-icon"
};

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN"
};

// ---------- small helpers ----------

const buckets = new Map();
function hitLimit(key, limit, windowMs) {
  const now = Date.now();
  let b = buckets.get(key);
  if (!b || b.resetAt <= now) {
    b = { count: 0, resetAt: now + windowMs };
    buckets.set(key, b);
  }
  b.count += 1;
  return b.count > limit;
}
setInterval(() => {
  const now = Date.now();
  for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
}, 60 * 1000).unref();

function clientIp(req) {
  const xff = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return xff || (req.socket && req.socket.remoteAddress) || "unknown";
}

function sendJSON(res, status, data, headers) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...SECURITY_HEADERS,
    ...(headers || {})
  });
  res.end(body);
}

function readJsonBody(req, limit) {
  const max = limit || 16 * 1024;
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (chunk) => {
      size += chunk.length;
      if (size > max) {
        const err = new Error("payload_too_large");
        err.code = "payload_too_large";
        req.removeAllListeners("data");
        req.resume(); // drain the rest so the 413 response can still be written
        reject(err);
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) return resolve({});
      try {
        const parsed = JSON.parse(raw);
        resolve(parsed && typeof parsed === "object" ? parsed : {});
      } catch {
        const err = new Error("invalid_json");
        err.code = "invalid_json";
        reject(err);
      }
    });
    req.on("error", reject);
  });
}

function parseCookies(req) {
  const out = {};
  const header = req.headers.cookie;
  if (!header) return out;
  header.split(";").forEach((part) => {
    const idx = part.indexOf("=");
    if (idx === -1) return;
    const name = part.slice(0, idx).trim();
    const value = part.slice(idx + 1).trim();
    if (!name) return;
    try {
      out[name] = decodeURIComponent(value);
    } catch {
      out[name] = value;
    }
  });
  return out;
}

function isSecureRequest(req) {
  if (config.cookieSecure === true || config.cookieSecure === "true" || config.cookieSecure === "always") return true;
  if (config.cookieSecure === false || config.cookieSecure === "false" || config.cookieSecure === "never") return false;
  const proto = String(req.headers["x-forwarded-proto"] || "").split(",")[0].trim().toLowerCase();
  return proto === "https" || Boolean(req.socket && req.socket.encrypted);
}

function sessionCookie(token, maxAgeSec, secure) {
  return `yz_session=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAgeSec}` + (secure ? "; Secure" : "");
}

// ---------- static files ----------

function notFound(res, message) {
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", ...SECURITY_HEADERS });
  res.end(message || "Not found");
}

function serveFile(req, res, filePath, cacheControl) {
  fs.stat(filePath, (err, stat) => {
    if (err || !stat.isFile()) {
      notFound(res);
      return;
    }
    const type = MIME[path.extname(filePath).toLowerCase()] || "application/octet-stream";
    const total = stat.size;
    const range = req.headers.range;
    const baseHeaders = {
      "Content-Type": type,
      "Accept-Ranges": "bytes",
      "Cache-Control": cacheControl || "public, max-age=300",
      ...SECURITY_HEADERS
    };

    if (range) {
      const match = /^bytes=(\d*)-(\d*)$/.exec(String(range).trim());
      if (match && (match[1] !== "" || match[2] !== "")) {
        let start;
        let end;
        if (match[1] === "") {
          const suffix = Number(match[2]);
          start = Math.max(total - suffix, 0);
          end = total - 1;
        } else {
          start = Number(match[1]);
          end = match[2] === "" ? total - 1 : Math.min(Number(match[2]), total - 1);
        }
        if (Number.isNaN(start) || Number.isNaN(end) || start > end || start >= total) {
          res.writeHead(416, { "Content-Range": `bytes */${total}`, ...baseHeaders });
          res.end();
          return;
        }
        res.writeHead(206, {
          ...baseHeaders,
          "Content-Range": `bytes ${start}-${end}/${total}`,
          "Content-Length": String(end - start + 1)
        });
        if (req.method === "HEAD") {
          res.end();
          return;
        }
        fs.createReadStream(filePath, { start, end }).on("error", () => res.end()).pipe(res);
        return;
      }
    }

    res.writeHead(200, { ...baseHeaders, "Content-Length": String(total) });
    if (req.method === "HEAD") {
      res.end();
      return;
    }
    fs.createReadStream(filePath).on("error", () => res.end()).pipe(res);
  });
}

function serveStatic(req, res, pathname, search) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405, { Allow: "GET, HEAD", ...SECURITY_HEADERS });
    res.end();
    return;
  }

  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    notFound(res, "Bad request");
    return;
  }
  if (decoded.includes("\0") || decoded.includes("..")) {
    notFound(res);
    return;
  }

  let rel = decoded.replace(/^\/+/, "");
  if (rel === "") rel = "index.html";
  if (!path.extname(rel)) rel += ".html"; // clean URLs: /series -> series.html

  // Video / cover assets
  if (rel.startsWith("assets/")) {
    const localAssets = path.join(ROOT, "assets");
    const localFile = path.join(ROOT, rel);
    if (localFile.startsWith(localAssets + path.sep) && fs.existsSync(localFile)) {
      serveFile(req, res, localFile, "public, max-age=86400");
      return;
    }
    if (config.assetsBase) {
      res.writeHead(302, { Location: `${config.assetsBase}/${rel.split("/").map(encodeURIComponent).join("/")}${search || ""}`, "Cache-Control": "no-store" });
      res.end();
      return;
    }
    notFound(res);
    return;
  }

  if (!STATIC_FILES.has(rel)) {
    notFound(res);
    return;
  }

  const filePath = path.join(ROOT, rel);
  const isHtml = rel.endsWith(".html");
  const cache = isHtml ? "no-cache" : rel === "data.js" ? "public, max-age=60" : "public, max-age=300";
  serveFile(req, res, filePath, cache);
}

// ---------- auth API ----------

async function handleRequestCode(req, res) {
  const body = await readJsonBody(req);
  const mode = body.mode === "register" ? "register" : "login";
  const email = store.normalizeEmail(body.email);
  const password = String(body.password || "");
  const nickname = String(body.nickname || "").trim().replace(/\s+/g, " ").slice(0, 20);

  if (!store.isValidEmail(email)) {
    return sendJSON(res, 400, { error: "invalid_email", message: "Please enter a valid email address." });
  }
  if (password.length < 6 || password.length > 128) {
    return sendJSON(res, 400, { error: "invalid_password", message: "Password must be 6–128 characters long." });
  }
  if (mode === "register" && nickname.length < 1) {
    return sendJSON(res, 400, { error: "invalid_nickname", message: "Please choose a display name." });
  }
  if (hitLimit(`request:ip:${clientIp(req)}`, 30, 15 * 60 * 1000)) {
    return sendJSON(res, 429, { error: "rate_limited", message: "Too many requests. Please wait a few minutes and try again." });
  }

  const result = store.requestCode({ mode, email, password, nickname });
  if (result.error) {
    const status = result.error === "invalid_credentials" ? 401 : result.error === "cooldown" || result.error === "rate_limited" ? 429 : 400;
    return sendJSON(res, status, { error: result.error, message: result.message, retryAfter: result.retryAfter });
  }

  const useDevMail = !mailer.configured || (DEV_MODE && config.devMail);
  if (useDevMail) {
    if (DEV_MODE) {
      console.log(`[dev] verification code for ${email} (${mode}): ${result.code}`);
      return sendJSON(res, 200, {
        ok: true,
        email,
        mode,
        resendAfter: result.cooldown,
        expiresIn: result.ttl,
        delivery: "dev",
        devCode: result.code
      });
    }
    store.cancelCode(email, result.previous);
    return sendJSON(res, 503, {
      error: "mail_not_configured",
      message: "Email delivery is not set up on this server yet, so verification codes can't be sent right now."
    });
  }

  try {
    await mailer.sendVerificationCode({ to: email, code: result.code, ttlMinutes: Math.round(result.ttl / 60), mode });
  } catch (err) {
    console.error("[mail] send failed:", err && (err.message || err));
    store.cancelCode(email, result.previous);
    return sendJSON(res, 502, {
      error: "mail_send_failed",
      message: "We couldn't send the verification email right now. Please try again in a moment."
    });
  }

  return sendJSON(res, 200, { ok: true, email, mode, resendAfter: result.cooldown, expiresIn: result.ttl, delivery: "email" });
}

async function handleVerifyCode(req, res) {
  const body = await readJsonBody(req);
  const email = store.normalizeEmail(body.email);
  const code = String(body.code || "").replace(/\D/g, "");

  if (!store.isValidEmail(email)) {
    return sendJSON(res, 400, { error: "invalid_email", message: "Please enter a valid email address." });
  }
  if (!/^\d{6}$/.test(code)) {
    return sendJSON(res, 400, { error: "invalid_code_format", message: "Please enter the 6-digit code from your email." });
  }
  if (hitLimit(`verify:ip:${clientIp(req)}`, 60, 15 * 60 * 1000)) {
    return sendJSON(res, 429, { error: "rate_limited", message: "Too many attempts. Please wait a few minutes and try again." });
  }

  const result = store.verifyCode(email, code);
  if (result.error) {
    const status = result.error === "too_many_attempts" ? 429 : 400;
    return sendJSON(res, status, { error: result.error, message: result.message });
  }

  res.setHeader("Set-Cookie", sessionCookie(result.token, store.SESSION_TTL_SEC, isSecureRequest(req)));
  return sendJSON(res, 200, { ok: true, user: result.user, isNew: result.isNew });
}

function handleMe(req, res) {
  const token = parseCookies(req).yz_session;
  const user = token ? store.getUserByToken(token) : null;
  return sendJSON(res, 200, { user: user ? store.publicUser(user) : null });
}

function handleLogout(req, res) {
  const token = parseCookies(req).yz_session;
  if (token) store.deleteSession(token);
  res.setHeader("Set-Cookie", sessionCookie("", 0, isSecureRequest(req)));
  return sendJSON(res, 200, { ok: true });
}

async function handleApi(req, res, pathname) {
  if (pathname === "/api/auth/request-code" && req.method === "POST") return handleRequestCode(req, res);
  if (pathname === "/api/auth/verify-code" && req.method === "POST") return handleVerifyCode(req, res);
  if (pathname === "/api/auth/me" && req.method === "GET") return handleMe(req, res);
  if (pathname === "/api/auth/logout" && req.method === "POST") return handleLogout(req, res);
  if (pathname === "/api/health" && req.method === "GET") return sendJSON(res, 200, { ok: true });
  return sendJSON(res, 404, { error: "not_found", message: "Unknown API endpoint." });
}

// ---------- server ----------

const server = http.createServer((req, res) => {
  let url;
  try {
    url = new URL(req.url, "http://localhost");
  } catch {
    notFound(res, "Bad request");
    return;
  }
  const pathname = url.pathname;

  if (pathname.startsWith("/api/")) {
    handleApi(req, res, pathname).catch((err) => {
      if (err && (err.code === "payload_too_large" || err.code === "invalid_json")) {
        sendJSON(res, err.code === "payload_too_large" ? 413 : 400, {
          error: err.code,
          message: err.code === "payload_too_large" ? "Request is too large." : "Invalid request body."
        });
        return;
      }
      console.error("[api] unexpected error:", err);
      if (!res.headersSent) sendJSON(res, 500, { error: "server_error", message: "Something went wrong. Please try again." });
      else res.end();
    });
    return;
  }

  serveStatic(req, res, pathname, url.search);
});

server.listen(PORT, "0.0.0.0", () => {
  const stats = store._stats();
  console.log(`[yanzhou] listening on http://0.0.0.0:${PORT}`);
  console.log(`[yanzhou] users=${stats.users} sessions=${stats.sessions} pendingCodes=${stats.pendingCodes}`);
  console.log(`[yanzhou] mail delivery: ${mailer.configured ? `SMTP ${config.smtp.host}:${config.smtp.port}` : DEV_MODE ? "DEV MODE (codes printed to console and returned to the page)" : "NOT CONFIGURED"}`);
  if (mailer.configured) {
    mailer
      .verifyConnection()
      .then(() => console.log("[yanzhou] SMTP connection verified"))
      .catch((err) => console.error("[yanzhou] SMTP verify failed:", err && err.message));
  }
});
