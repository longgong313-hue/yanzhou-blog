"use strict";

// Tiny JSON-file backed store for users, sessions and pending verification codes.
// Good enough for a personal blog: no external database needed, survives restarts.

const fs = require("fs");
const os = require("os");
const path = require("path");
const crypto = require("crypto");

// Prefer ./data next to the code; fall back to the OS temp dir if the app folder is read-only.
function resolveDataDir() {
  const candidates = [process.env.DATA_DIR || path.join(__dirname, "data"), path.join(os.tmpdir(), "yanzhou-blog-data")];
  for (const dir of candidates) {
    try {
      fs.mkdirSync(dir, { recursive: true });
      fs.accessSync(dir, fs.constants.W_OK);
      return dir;
    } catch {
      // try the next candidate
    }
  }
  return candidates[candidates.length - 1];
}

const DATA_DIR = resolveDataDir();
const DB_FILE = path.join(DATA_DIR, "db.json");

const CODE_TTL_MS = 10 * 60 * 1000; // verification code valid for 10 minutes
const RESEND_COOLDOWN_MS = 60 * 1000; // one code per minute per email
const MAX_CODES_PER_HOUR = 8;
const MAX_VERIFY_ATTEMPTS = 5;
const SESSION_TTL_SEC = 30 * 24 * 60 * 60; // 30 days
const SESSION_TTL_MS = SESSION_TTL_SEC * 1000;

let db = { users: [], sessions: {}, codes: {} };

function emptyDb() {
  return { users: [], sessions: {}, codes: {} };
}

function load() {
  try {
    const raw = fs.readFileSync(DB_FILE, "utf8");
    const parsed = JSON.parse(raw);
    db = {
      users: Array.isArray(parsed.users) ? parsed.users : [],
      sessions: parsed.sessions && typeof parsed.sessions === "object" ? parsed.sessions : {},
      codes: parsed.codes && typeof parsed.codes === "object" ? parsed.codes : {}
    };
  } catch (err) {
    if (err && err.code !== "ENOENT") console.error("[store] failed to read db, starting fresh:", err.message);
    db = emptyDb();
  }
  prune();
}

function persist() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = DB_FILE + ".tmp";
  fs.writeFileSync(tmp, JSON.stringify(db, null, 2), { mode: 0o600 });
  fs.renameSync(tmp, DB_FILE);
}

function prune() {
  const now = Date.now();
  let changed = false;
  for (const [k, s] of Object.entries(db.sessions)) {
    if (!s || !s.expiresAt || s.expiresAt <= now) {
      delete db.sessions[k];
      changed = true;
    }
  }
  for (const [k, c] of Object.entries(db.codes)) {
    if (!c || !c.expiresAt || c.expiresAt <= now) {
      delete db.codes[k];
      changed = true;
    }
  }
  return changed;
}

// ---------- crypto helpers ----------

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

function verifyPassword(user, password) {
  try {
    const expected = Buffer.from(user.passwordHash, "hex");
    const actual = crypto.scryptSync(password, user.salt, 64);
    return expected.length === actual.length && crypto.timingSafeEqual(expected, actual);
  } catch {
    return false;
  }
}

function hashCode(code, salt) {
  return crypto.createHash("sha256").update(salt + ":" + code).digest("hex");
}

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

function safeEqualHex(a, b) {
  const ba = Buffer.from(String(a), "hex");
  const bb = Buffer.from(String(b), "hex");
  return ba.length > 0 && ba.length === bb.length && crypto.timingSafeEqual(ba, bb);
}

// ---------- users ----------

function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 254;
}

function findUserByEmail(email) {
  const e = normalizeEmail(email);
  return db.users.find((u) => u.email === e) || null;
}

function publicUser(user) {
  return { email: user.email, nickname: user.nickname };
}

// ---------- verification codes ----------

/**
 * Create (or replace) a pending verification code for `email`.
 * - mode "register": email must be free; nickname + password are hashed and held until verified.
 * - mode "login": account must exist and the password must match.
 * Returns { ok, code, cooldown, ttl, previous } or { error, message, retryAfter? }.
 */
function requestCode({ mode, email, password, nickname }) {
  const now = Date.now();
  prune();
  const e = normalizeEmail(email);
  const existing = findUserByEmail(e);

  if (mode === "register") {
    if (existing) {
      return { error: "email_taken", message: "This email is already registered. Please log in instead." };
    }
  } else {
    if (!existing || !verifyPassword(existing, password)) {
      return { error: "invalid_credentials", message: "Incorrect email or password." };
    }
  }

  const prev = db.codes[e] ? { ...db.codes[e] } : null;

  if (prev && now - prev.lastSentAt < RESEND_COOLDOWN_MS) {
    const retryAfter = Math.ceil((RESEND_COOLDOWN_MS - (now - prev.lastSentAt)) / 1000);
    return { error: "cooldown", message: `Please wait ${retryAfter}s before requesting another code.`, retryAfter };
  }

  const sameWindow = prev && now - (prev.windowStart || 0) < 60 * 60 * 1000;
  const windowStart = sameWindow ? prev.windowStart : now;
  const sendCount = sameWindow ? prev.sendCount || 0 : 0;
  if (sendCount >= MAX_CODES_PER_HOUR) {
    return { error: "rate_limited", message: "Too many codes requested for this email. Please try again in about an hour." };
  }

  const code = String(crypto.randomInt(0, 1000000)).padStart(6, "0");
  const salt = crypto.randomBytes(16).toString("hex");
  const record = {
    mode,
    codeHash: hashCode(code, salt),
    salt,
    expiresAt: now + CODE_TTL_MS,
    attempts: 0,
    lastSentAt: now,
    windowStart,
    sendCount: sendCount + 1
  };

  if (mode === "register") {
    const pwSalt = crypto.randomBytes(16).toString("hex");
    record.pending = {
      nickname,
      pwSalt,
      pwHash: hashPassword(password, pwSalt)
    };
  }

  db.codes[e] = record;
  persist();
  return { ok: true, code, cooldown: Math.round(RESEND_COOLDOWN_MS / 1000), ttl: Math.round(CODE_TTL_MS / 1000), previous: prev };
}

/** Roll back a code record when the email could not be sent (so the cooldown does not block retries). */
function cancelCode(email, previous) {
  const e = normalizeEmail(email);
  if (previous) db.codes[e] = previous;
  else delete db.codes[e];
  persist();
}

/**
 * Check a submitted code. On success creates the account (register) or session (login).
 * Returns { ok, token, user, isNew } or { error, message }.
 */
function verifyCode(email, code) {
  const now = Date.now();
  prune();
  const e = normalizeEmail(email);
  const rec = db.codes[e];
  if (!rec) {
    return { error: "no_code", message: "No active code for this email. Please request a new one." };
  }
  if (rec.expiresAt <= now) {
    delete db.codes[e];
    persist();
    return { error: "code_expired", message: "This code has expired. Please request a new one." };
  }
  if (rec.attempts >= MAX_VERIFY_ATTEMPTS) {
    delete db.codes[e];
    persist();
    return { error: "too_many_attempts", message: "Too many incorrect attempts. Please request a new code." };
  }
  const ok = safeEqualHex(hashCode(String(code), rec.salt), rec.codeHash);
  if (!ok) {
    rec.attempts += 1;
    const left = MAX_VERIFY_ATTEMPTS - rec.attempts;
    if (left <= 0) {
      delete db.codes[e];
      persist();
      return { error: "too_many_attempts", message: "Too many incorrect attempts. Please request a new code." };
    }
    persist();
    return { error: "invalid_code", message: `Incorrect code. Please check your email and try again (${left} ${left === 1 ? "attempt" : "attempts"} left).` };
  }

  const mode = rec.mode;
  let user = null;
  if (mode === "register") {
    if (findUserByEmail(e)) {
      delete db.codes[e];
      persist();
      return { error: "email_taken", message: "This email is already registered. Please log in instead." };
    }
    user = {
      id: "u_" + crypto.randomBytes(8).toString("hex"),
      email: e,
      nickname: rec.pending.nickname,
      salt: rec.pending.pwSalt,
      passwordHash: rec.pending.pwHash,
      createdAt: new Date(now).toISOString(),
      verifiedAt: new Date(now).toISOString()
    };
    db.users.push(user);
  } else {
    user = findUserByEmail(e);
    if (!user) {
      delete db.codes[e];
      persist();
      return { error: "invalid_credentials", message: "Incorrect email or password." };
    }
  }

  delete db.codes[e];
  const token = crypto.randomBytes(32).toString("hex");
  db.sessions[hashToken(token)] = { userId: user.id, createdAt: now, expiresAt: now + SESSION_TTL_MS };
  persist();
  return { ok: true, token, user: publicUser(user), isNew: mode === "register" };
}

// ---------- sessions ----------

function getUserByToken(token) {
  if (!token) return null;
  const now = Date.now();
  const key = hashToken(token);
  const session = db.sessions[key];
  if (!session) return null;
  if (session.expiresAt <= now) {
    delete db.sessions[key];
    persist();
    return null;
  }
  return db.users.find((u) => u.id === session.userId) || null;
}

function deleteSession(token) {
  if (!token) return;
  const key = hashToken(token);
  if (db.sessions[key]) {
    delete db.sessions[key];
    persist();
  }
}

load();

module.exports = {
  SESSION_TTL_SEC,
  CODE_TTL_SEC: Math.round(CODE_TTL_MS / 1000),
  RESEND_COOLDOWN_SEC: Math.round(RESEND_COOLDOWN_MS / 1000),
  normalizeEmail,
  isValidEmail,
  requestCode,
  cancelCode,
  verifyCode,
  getUserByToken,
  deleteSession,
  publicUser,
  _stats: () => ({ users: db.users.length, sessions: Object.keys(db.sessions).length, pendingCodes: Object.keys(db.codes).length })
};
