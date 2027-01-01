import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { CONTACT_EMAIL } from '@/lib/contact';

interface EnquiryPayload {
  name: string;
  email: string;
  project?: string;
  budget?: string;
  message: string;
}

const FROM_NAME = 'MDS Studio';
// Fall back to EMAIL_* names so existing Vercel env vars keep working.
const SMTP_USER = process.env.SMTP_USER || process.env.EMAIL_USER;
const SMTP_PASS = process.env.SMTP_PASS || process.env.EMAIL_PASS;
const OWNER_INBOX = process.env.OWNER_INBOX || process.env.EMAIL_TO;
// Gmail rewrites the From to the authenticated address, so default From
// to the SMTP user (branded display name is applied below).
const FROM_EMAIL = process.env.EMAIL_FROM || SMTP_USER || 'no-reply@mdsstudio.london';

function esc(s = ''): string {
  return String(s).replace(/[&<>"]/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string)
  );
}

function row(label: string, value?: string): string {
  if (!value) return '';
  return `
  <tr>
    <td style="width:120px;color:#9a9aa0;font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.06em;text-transform:uppercase;padding:14px 20px;border-bottom:1px solid #f1f1f3;vertical-align:top;">${esc(label)}</td>
    <td style="color:#1d1d1f;font-size:15px;line-height:1.55;padding:14px 20px;border-bottom:1px solid #f1f1f3;">${esc(value)}</td>
  </tr>`;
}

// Leaves out the message body: the address is unverified, so echoing free text
// would let anyone use this form to send their own content to a stranger.
function autoReplyHtml(d: EnquiryPayload): string {
  const first = esc((d.name || 'there').split(' ')[0]);
  return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#e9e7e2;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e9e7e2;padding:32px 12px;">
   <tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:6px;overflow:hidden;font-family:Georgia,'Times New Roman',serif;">
      <tr><td style="background:#000000;padding:34px 40px;">
        <div style="font-family:Georgia,serif;font-size:34px;color:#ffffff;letter-spacing:.01em;">Milinda De Silva<span style="color:#0070f3;">.</span></div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#9a9aa0;margin-top:8px;">MDS Studio &middot; Software &amp; Web Developer</div>
      </td></tr>
      <tr><td style="padding:40px;">
        <div style="font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#0070f3;margin-bottom:14px;">Message received</div>
        <h1 style="font-family:Georgia,serif;font-weight:400;font-size:27px;line-height:1.25;margin:0 0 20px;color:#000000;">Thanks for reaching out, ${first}.</h1>
        <p style="font-size:16px;line-height:1.7;color:#3a3a3c;margin:0 0 18px;">Your message just landed with me and I&rsquo;ll personally read every word. I usually reply within one business day &mdash; often sooner. In the meantime, here are the details you sent, for your records.</p>

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e5e5e7;border-radius:8px;margin:26px 0;">
          <tr><td colspan="2" style="background:#f1f1f3;padding:12px 20px;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#6b6b70;border-bottom:1px solid #e5e5e7;">Your submission</td></tr>
          ${row('Name', d.name)}
          ${row('Email', d.email)}
          ${row('Project', d.project)}
          ${row('Budget', d.budget)}
        </table>

        <p style="font-size:15px;line-height:1.7;color:#6b6b70;margin:0 0 18px;">If any of the above looks off, just reply to this email and let me know.</p>

        <div style="margin-top:28px;padding-top:24px;border-top:1px solid #e5e5e7;">
          <div style="font-family:Georgia,serif;font-size:19px;color:#000000;">&mdash; Milinda</div>
          <div style="font-size:14px;color:#6b6b70;margin-top:3px;">MDS Studio &middot; London</div>
        </div>
      </td></tr>
      <tr><td style="background:#f1f1f3;padding:22px 40px;font-size:12px;line-height:1.6;color:#9a9aa0;">
        <span style="font-family:'JetBrains Mono',monospace;letter-spacing:.04em;">MDS STUDIO</span> &middot; London, UK<br/>
        <a href="https://mdsstudio.london" style="color:#6b6b70;text-decoration:none;">mdsstudio.london</a> &middot; This is an automated confirmation. Reply any time &mdash; it reaches me directly.
      </td></tr>
    </table>
   </td></tr>
  </table>
  </body></html>`;
}

function notificationHtml(d: EnquiryPayload): string {
  const when = new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' });
  return `<!DOCTYPE html><html><body style="margin:0;padding:0;background:#e9e7e2;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e9e7e2;padding:32px 12px;">
   <tr><td align="center">
    <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:6px;overflow:hidden;font-family:Georgia,'Times New Roman',serif;">
      <tr><td style="background:#000000;padding:34px 40px;">
        <div style="font-family:Georgia,serif;font-size:34px;color:#ffffff;letter-spacing:.01em;">New enquiry<span style="color:#0070f3;">.</span></div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.16em;text-transform:uppercase;color:#9a9aa0;margin-top:8px;">Via mdsstudio.london contact form</div>
      </td></tr>
      <tr><td style="padding:40px;">
        <div style="font-family:'JetBrains Mono',monospace;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#0070f3;margin-bottom:14px;">Action needed &middot; reply to lead</div>
        <h1 style="font-family:Georgia,serif;font-weight:400;font-size:27px;line-height:1.25;margin:0 0 20px;color:#000000;">${esc(d.name || 'Someone')} wants to work with you.</h1>
        <p style="font-size:16px;line-height:1.7;color:#3a3a3c;margin:0 0 18px;">A new enquiry came through the site. Hit reply and it goes straight to them &mdash; their address is set as the reply-to.</p>

        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e5e5e7;border-radius:8px;margin:26px 0;">
          <tr><td colspan="2" style="background:#f1f1f3;padding:12px 20px;font-family:'JetBrains Mono',monospace;font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:#6b6b70;border-bottom:1px solid #e5e5e7;">Enquiry details</td></tr>
          ${row('Name', d.name)}
          ${row('Email', d.email)}
          ${row('Project', d.project)}
          ${row('Budget', d.budget)}
        </table>

        ${d.message ? `<div style="background:#f8f8f9;border-left:2px solid #0070f3;padding:16px 20px;font-style:italic;color:#3a3a3c;line-height:1.65;font-size:15px;">&ldquo;${esc(d.message)}&rdquo;</div>` : ''}

        <p style="margin:24px 0 4px;"><a href="mailto:${esc(d.email)}" style="display:inline-block;background:#000000;color:#ffffff;text-decoration:none;font-family:'JetBrains Mono',monospace;font-size:12px;letter-spacing:.08em;text-transform:uppercase;padding:15px 30px;border-radius:999px;">Reply to ${esc((d.name || 'them').split(' ')[0])} &rarr;</a></p>

        <p style="font-size:15px;line-height:1.7;color:#6b6b70;margin:20px 0 0;">Received ${when}</p>
      </td></tr>
      <tr><td style="background:#f1f1f3;padding:22px 40px;font-size:12px;line-height:1.6;color:#9a9aa0;">
        <span style="font-family:'JetBrains Mono',monospace;letter-spacing:.04em;">DELIVERY</span> &middot; Sent from ${esc(FROM_EMAIL)} &rarr; your inbox. Reply-to is set to the visitor so hitting Reply opens a mail to them.
      </td></tr>
    </table>
   </td></tr>
  </table>
  </body></html>`;
}

const LIMITS = { name: 100, email: 254, project: 100, budget: 100, message: 5000 } as const;
const EMAIL_PATTERN = /^[^\s@<>"(),:;\\[\]]+@[^\s@<>"(),:;\\[\]]+\.[^\s@<>"(),:;\\[\]]+$/;

// Best-effort limit per server instance. Serverless instances do not share
// memory, so add a platform firewall rule if the form is ever targeted.
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  for (const [key, times] of hits) {
    if (now - times[times.length - 1] > RATE_WINDOW_MS) hits.delete(key);
  }
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_LIMIT) return true;
  hits.set(ip, [...recent, now]);
  return false;
}

/** Trimmed text within the limit, or null if it is not acceptable. */
function readField(value: unknown, max: number, multiline = false): string | null {
  if (value === undefined || value === null) return '';
  if (typeof value !== 'string') return null;
  // Single-line fields end up in email headers, so control characters go.
  const text = (multiline ? value : value.replace(/[\u0000-\u001f\u007f]+/g, ' ')).trim();
  return text.length <= max ? text : null;
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (!parsed || typeof parsed !== 'object') throw new Error('Not an object');
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }

  // Honeypot: look successful to bots, send nothing.
  if (body.website) return NextResponse.json({ ok: true }, { status: 200 });

  const name = readField(body.name, LIMITS.name);
  const email = readField(body.email, LIMITS.email);
  const project = readField(body.project, LIMITS.project);
  const budget = readField(body.budget, LIMITS.budget);
  const message = readField(body.message, LIMITS.message, true);

  if (!name || !email || !message || project === null || budget === null || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: 'Missing or invalid fields' }, { status: 400 });
  }

  const ip = request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  if (isRateLimited(ip)) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  if (!SMTP_USER || !SMTP_PASS || !OWNER_INBOX) {
    console.error('Mailer misconfigured: SMTP_USER / SMTP_PASS / OWNER_INBOX required');
    return NextResponse.json({ error: 'Mailer not configured' }, { status: 500 });
  }

  try {
    // Default to Gmail SMTP when no host is provided - matches the "use my
    // Gmail as the sender" setup. Override with SMTP_HOST/PORT for any other
    // provider (Zoho, Fastmail, Resend, etc.).
    const host = process.env.SMTP_HOST || 'smtp.gmail.com';
    const port = Number(process.env.SMTP_PORT) || 465;
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
    });

    const data: EnquiryPayload = { name, email, project, budget, message };

    await transporter.sendMail({
      from: { name: FROM_NAME, address: FROM_EMAIL },
      to: OWNER_INBOX,
      replyTo: { name, address: email },
      subject: `New enquiry - ${name}${project ? ' - ' + project : ''}`,
      html: notificationHtml(data),
      text: `New enquiry from ${name} <${email}>\nProject: ${project || '-'}\nBudget: ${budget || '-'}\n\n${message}`,
    });

    // Only confirm to the visitor once a public address exists. Otherwise this
    // email would reveal the private inbox in its From and Reply-To.
    if (CONTACT_EMAIL) {
      try {
        await transporter.sendMail({
          from: { name: FROM_NAME, address: CONTACT_EMAIL },
          to: { name, address: email },
          replyTo: CONTACT_EMAIL,
          subject: 'Thanks - your message reached MDS Studio',
          html: autoReplyHtml(data),
          text: `Hi ${name.split(' ')[0]},\n\nThanks for reaching out - I'll personally read your message and reply within one business day.\n\n- Milinda, MDS Studio`,
        });
      } catch (error) {
        // The enquiry itself arrived, so don't tell the visitor it failed.
        console.error('Confirmation email failed:', error);
      }
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch (error) {
    console.error('Mailer error:', error);
    return NextResponse.json({ error: 'Could not send' }, { status: 500 });
  }
}
