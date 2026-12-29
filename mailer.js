"use strict";

// Sends the verification-code email over SMTP (works with QQ Mail / 163 / Gmail / Outlook / any SMTP server).

const nodemailer = require("nodemailer");

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function createMailer(config) {
  const smtp = config.smtp || {};
  const configured = Boolean(smtp.host && smtp.user && smtp.pass);
  const siteName = config.siteName || "YanZhou Blog";
  let transporter = null;

  if (configured) {
    const port = Number(smtp.port) || 465;
    const secure = smtp.secure !== undefined ? smtp.secure !== false : port === 465;
    transporter = nodemailer.createTransport({
      host: smtp.host,
      port,
      secure,
      auth: { user: smtp.user, pass: smtp.pass },
      connectionTimeout: 15000,
      greetingTimeout: 10000,
      socketTimeout: 25000,
      tls: { servername: smtp.host }
    });
  }

  function buildMessage({ to, code, ttlMinutes, mode }) {
    const from = smtp.from || smtp.user;
    const actionEn = mode === "register" ? "finish creating your account" : "log in to your account";
    const subject = `${siteName} verification code: ${code}`;

    const text = [
      `Your ${siteName} verification code is: ${code}`,
      "",
      `Enter this code to ${actionEn}. It expires in ${ttlMinutes} minutes.`,
      "If you did not request this code, you can safely ignore this email.",
      "",
      "—— 中文 ——",
      `您的 ${siteName} 邮箱验证码是：${code}`,
      `请在 ${ttlMinutes} 分钟内输入该验证码完成${mode === "register" ? "注册" : "登录"}。请勿将验证码告诉他人；如非本人操作，请忽略本邮件。`
    ].join("\n");

    const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:0;background:#f4f1ea;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#1f2937;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1ea;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e5e0d5;">
          <tr>
            <td style="background:#1f3d36;padding:22px 28px;">
              <span style="display:inline-block;width:34px;height:34px;line-height:34px;text-align:center;border-radius:50%;background:#d9a441;color:#1f3d36;font-weight:700;font-size:16px;vertical-align:middle;">Y</span>
              <span style="display:inline-block;margin-left:10px;color:#ffffff;font-size:18px;font-weight:600;vertical-align:middle;">${escapeHtml(siteName)}</span>
            </td>
          </tr>
          <tr>
            <td style="padding:30px 28px 8px 28px;">
              <p style="margin:0 0 8px 0;font-size:16px;line-height:1.6;">Hi,</p>
              <p style="margin:0 0 20px 0;font-size:15px;line-height:1.7;color:#374151;">Use the verification code below to ${escapeHtml(actionEn)}.</p>
              <div style="margin:0 0 20px 0;padding:18px 12px;background:#f8f5ee;border:1px dashed #d9a441;border-radius:12px;text-align:center;">
                <span style="font-family:'SFMono-Regular',Consolas,'Liberation Mono',Menlo,monospace;font-size:34px;font-weight:700;letter-spacing:10px;color:#1f3d36;padding-left:10px;">${escapeHtml(code)}</span>
              </div>
              <p style="margin:0 0 6px 0;font-size:14px;line-height:1.7;color:#4b5563;">This code expires in <strong>${ttlMinutes} minutes</strong>. If you did not request it, you can safely ignore this email.</p>
              <p style="margin:18px 0 0 0;padding-top:16px;border-top:1px solid #eee7da;font-size:13px;line-height:1.7;color:#6b7280;">
                您的验证码是 <strong style="color:#1f3d36;">${escapeHtml(code)}</strong>，${ttlMinutes} 分钟内有效，请勿泄露给他人。如非本人操作，请忽略本邮件。
              </p>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 28px 24px 28px;">
              <p style="margin:0;font-size:12px;line-height:1.6;color:#9ca3af;">This is an automated message from ${escapeHtml(siteName)}. Please do not reply.</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

    return { from, to, subject, text, html };
  }

  async function sendVerificationCode(opts) {
    if (!transporter) throw new Error("SMTP is not configured");
    const message = buildMessage(opts);
    const info = await transporter.sendMail(message);
    return info;
  }

  async function verifyConnection() {
    if (!transporter) return false;
    await transporter.verify();
    return true;
  }

  return { configured, sendVerificationCode, verifyConnection };
}

module.exports = { createMailer };
