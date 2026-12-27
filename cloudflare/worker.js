// Serve /assets/videos/* with HTTP Range support (206 Partial Content) so
// <video> seeking works and Safari/iOS can play. Other paths are handled by
// Cloudflare's static asset server directly.
const VIDEO_PREFIX = "/assets/videos/";

function parseRange(header, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(String(header).trim());
  if (!m) return null;
  const [, rawStart, rawEnd] = m;
  if (rawStart === "" && rawEnd === "") return null;
  let start, end;
  if (rawStart === "") {
    const suffix = Number(rawEnd);
    if (!Number.isFinite(suffix) || suffix <= 0) return null;
    start = Math.max(0, size - suffix);
    end = size - 1;
  } else {
    start = Number(rawStart);
    end = rawEnd === "" ? size - 1 : Math.min(Number(rawEnd), size - 1);
  }
  if (!Number.isFinite(start) || !Number.isFinite(end) || start > end || start >= size) return null;
  return { start, end };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith(VIDEO_PREFIX)) {
      return env.ASSETS.fetch(request);
    }

    const rangeHeader = request.headers.get("Range");
    const assetRes = await env.ASSETS.fetch(new Request(url.toString(), { method: "GET" }));
    if (!assetRes.ok) return assetRes;

    const baseHeaders = new Headers();
    baseHeaders.set("Content-Type", assetRes.headers.get("Content-Type") || "video/mp4");
    baseHeaders.set("Accept-Ranges", "bytes");
    baseHeaders.set("Cache-Control", "public, max-age=86400");
    const etag = assetRes.headers.get("ETag");
    if (etag) baseHeaders.set("ETag", etag);

    if (!rangeHeader) {
      baseHeaders.set("Content-Length", assetRes.headers.get("Content-Length") || "");
      return new Response(request.method === "HEAD" ? null : assetRes.body, { status: 200, headers: baseHeaders });
    }

    const buf = await assetRes.arrayBuffer();
    const size = buf.byteLength;
    const range = parseRange(rangeHeader, size);
    if (!range) {
      baseHeaders.set("Content-Range", `bytes */${size}`);
      return new Response(null, { status: 416, headers: baseHeaders });
    }
    const chunk = buf.slice(range.start, range.end + 1);
    baseHeaders.set("Content-Range", `bytes ${range.start}-${range.end}/${size}`);
    baseHeaders.set("Content-Length", String(chunk.byteLength));
    return new Response(request.method === "HEAD" ? null : chunk, { status: 206, headers: baseHeaders });
  }
};
