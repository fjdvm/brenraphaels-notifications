/**
 * The Bren Raphael's email template, copied from the storefront's `lib/email/layout.ts` so every app's email looks the
 * same: white header with the logo, purple hero, white body, dark footer. Keep the markup in step with that file.
 * Images and footer links load from the live storefront.
 */
export const EMAIL_TOKENS = {
  primary: '#4A2373',
  ink: '#2B1B45',
  body: '#4B4458',
  muted: '#7D7590',
  lavender: '#E9DDFB',
  lavenderSoft: '#F4EEFC',
  accent: '#C9A8F0',
  bg: '#FAF8FC',
  white: '#FFFFFF',
  line: '#E4DDEC',
  footerMuted: '#A99DBF',
  serif: "'Libre Baskerville', Georgia, 'Times New Roman', serif",
  sans: "'DM Sans', Arial, Helvetica, sans-serif",
} as const;

const t = EMAIL_TOKENS;

/** The live storefront, which hosts the logo and icons under /images/email. */
const SITE_URL = 'https://brenraphaels.vercel.app';

export const DEFAULT_HELP_TEXT =
  "Questions about this? Just reply to this email or reach us through the Help Center — we're happy to help.";

/** The storefront origin every email loads its logo and icons from and links its footer to. */
export function emailSiteUrl() {
  return SITE_URL;
}

const town = 'Antipolo, Rizal';

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/p/Bren-Raphaels-Ube-Jam-Halaya-61569613527256/',
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/brenraphaelsubejamhalaya',
  },
  { label: 'TikTok', href: 'https://www.tiktok.com/@bren.raphaels.ube' },
];

const SOCIAL_ICONS: Record<string, string> = {
  Facebook: 'facebook.png',
  Instagram: 'instagram.png',
  TikTok: 'tiktok.png',
};

export function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** Primary button: ube pill, white DM Sans. */
export function emailButton(label: string, href: string) {
  return `<a href="${escapeHtml(href)}" style="display:inline-block;background:${t.primary};color:${t.white};font-family:${t.sans};font-size:15px;line-height:22px;font-weight:500;text-decoration:none;padding:14px 32px;border-radius:50px;">${escapeHtml(label)}</a>`;
}

/** Secondary button: the same pill with an ube outline and ube text, for the lesser choice beside the primary one. */
export function emailSecondaryButton(label: string, href: string) {
  return `<a href="${escapeHtml(href)}" style="display:inline-block;background:${t.white};color:${t.primary};border:1px solid ${t.primary};font-family:${t.sans};font-size:15px;line-height:22px;font-weight:500;text-decoration:none;padding:13px 31px;border-radius:50px;">${escapeHtml(label)}</a>`;
}

/** A body paragraph; `text` is escaped. */
export function emailParagraph(text: string) {
  return `<p style="margin:0 0 16px;font-family:${t.sans};font-size:15px;line-height:24px;color:${t.body};">${escapeHtml(text)}</p>`;
}

/** A smaller paragraph; `html` is trusted markup (escape its values first). */
export function emailNote(html: string) {
  return `<p style="margin:0 0 16px;font-family:${t.sans};font-size:14px;line-height:21px;color:${t.body};">${html}</p>`;
}

/** Bold ink text inside a paragraph or panel; `text` is escaped. */
export function emailStrong(text: string) {
  return `<span style="font-weight:500;color:${t.ink};">${escapeHtml(text)}</span>`;
}

/** A lavender info box with an eyebrow label; `lines` are trusted markup. */
export function emailPanel(label: string, lines: string[]) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;background:${t.lavenderSoft};border-radius:12px;"><tr><td style="padding:20px;">
<p style="margin:0 0 10px;font-family:${t.sans};font-size:11px;line-height:16px;font-weight:500;letter-spacing:0.18em;text-transform:uppercase;color:${t.primary};">${escapeHtml(label)}</p>
${lines.map((line) => `<p style="margin:0 0 6px;font-family:${t.sans};font-size:14px;line-height:21px;color:${t.body};">${line}</p>`).join('\n')}
</td></tr></table>`;
}

export type EmailRow = { label: string; value: string; strong?: boolean };

/** A label and amount table (items, totals), with a hairline above it. */
export function emailRows(rows: EmailRow[]) {
  const cells = rows
    .map(({ label, value, strong }) => {
      const style = `padding:6px 0;font-family:${t.sans};font-size:${strong ? 16 : 14}px;line-height:21px;${strong ? `font-weight:500;color:${t.ink}` : `color:${t.body}`};`;
      return `<tr><td style="${style}">${escapeHtml(label)}</td><td align="right" style="${style}">${escapeHtml(value)}</td></tr>`;
    })
    .join('');
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0 0;border-top:1px solid ${t.line};">${cells}</table>`;
}

/** The template's image block: a lavender frame holding one real image (a refund proof, a photo). */
export function emailImage(src: string, alt: string, label?: string) {
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:24px 0;background:${t.lavenderSoft};border-radius:12px;"><tr><td align="center" style="padding:20px;">
${label ? `<p style="margin:0 0 12px;font-family:${t.sans};font-size:11px;line-height:16px;font-weight:500;letter-spacing:0.18em;text-transform:uppercase;color:${t.muted};">${escapeHtml(label)}</p>` : ''}<img src="${escapeHtml(src)}" alt="${escapeHtml(alt)}" style="display:block;max-width:100%;height:auto;margin:0 auto;border-radius:8px;" />
</td></tr></table>`;
}

/** Plain text split on blank lines into paragraphs; lines starting with "- " become a list. Everything is escaped. */
export function emailTextBody(text: string) {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const lines = block
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean);
      if (lines.length > 0 && lines.every((line) => line.startsWith('- '))) {
        return `<ul style="margin:0 0 16px;padding-left:20px;font-family:${t.sans};font-size:15px;line-height:24px;color:${t.body};">${lines.map((line) => `<li style="margin:0 0 4px;">${escapeHtml(line.slice(2))}</li>`).join('')}</ul>`;
      }
      return `<p style="margin:0 0 16px;font-family:${t.sans};font-size:15px;line-height:24px;color:${t.body};">${lines.map(escapeHtml).join('<br>')}</p>`;
    })
    .join('\n');
}

function wordmark(logo: string, onDark: boolean) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" align="center"><tr>
<td style="padding-right:12px;"><img src="${logo}" width="44" height="44" alt="Bren Raphael&#39;s" style="display:block;width:44px;height:44px;border:0;border-radius:6px;"></td>
<td align="left"><div style="font-family:${t.serif};font-size:19px;line-height:24px;color:${onDark ? t.white : t.primary};">Bren Raphael&#39;s</div>
<div style="font-family:${t.sans};font-size:9px;line-height:14px;font-weight:500;letter-spacing:0.22em;text-transform:uppercase;color:${onDark ? t.footerMuted : t.muted};">Ube Jam &amp; Halaya</div></td>
</tr></table>`;
}

export type EmailLayout = {
  /** The preview line inbox lists show beside the subject. */
  preheader: string;
  /** The hero: a small uppercase label, the serif headline and an optional subtitle. */
  eyebrow: string;
  headline: string;
  subtitle?: string;
  /** "Hi Juan," in serif above the content. */
  greeting?: string;
  /** Trusted body markup built from the helpers above. */
  content: string;
  button?: { label: string; href: string };
  secondaryButton?: { label: string; href: string };
  /** Trusted markup right under the buttons, such as a pasted-link fallback. */
  afterButtons?: string;
  /** Small text under the divider; defaults to the reply / Help Center line. */
  helpText?: string;
  /** Marketing emails only: Unsubscribe and Update preferences links in the footer. */
  footer?: { unsubscribeUrl?: string; preferencesUrl?: string };
};

/** Wraps an email's content in the shared template. */
export function renderEmailLayout(email: EmailLayout) {
  const site = emailSiteUrl();
  const asset = (name: string) => escapeHtml(`${site}/images/email/${name}`);
  const logo = asset('logo.png');
  const year = new Intl.DateTimeFormat('en-PH', {
    year: 'numeric',
    timeZone: 'Asia/Manila',
  }).format(new Date());

  const buttons =
    email.button || email.secondaryButton
      ? `<div style="margin:28px 0 0;">${email.secondaryButton ? `${emailSecondaryButton(email.secondaryButton.label, email.secondaryButton.href)}&nbsp;&nbsp;` : ''}${email.button ? emailButton(email.button.label, email.button.href) : ''}</div>`
      : '';

  const footerLink = (label: string, href: string) =>
    `<a href="${escapeHtml(href)}" style="color:${t.lavender};text-decoration:none;">${escapeHtml(label)}</a>`;
  const links = [
    ...(email.footer?.unsubscribeUrl
      ? [footerLink('Unsubscribe', email.footer.unsubscribeUrl)]
      : []),
    ...(email.footer?.preferencesUrl
      ? [footerLink('Update preferences', email.footer.preferencesUrl)]
      : []),
    footerLink('Help Center', `${site}/faq`),
    footerLink('Contact us', `${site}/contact`),
  ].join(
    `<span style="color:${t.footerMuted};">&nbsp;&nbsp;·&nbsp;&nbsp;</span>`,
  );

  const socials = socialLinks
    .filter((link) => SOCIAL_ICONS[link.label])
    .map(
      (link) =>
        `<td style="padding:0 6px;"><a href="${escapeHtml(link.href)}" style="text-decoration:none;"><img src="${asset(SOCIAL_ICONS[link.label])}" width="20" height="20" alt="${escapeHtml(link.label)}" style="display:block;width:20px;height:20px;border:0;"></a></td>`,
    )
    .join('');

  return `<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light">
<title>${escapeHtml(email.headline)}</title>
<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500&amp;family=Libre+Baskerville&amp;display=swap" rel="stylesheet">
</head>
<body style="margin:0;padding:0;background:${t.bg};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(email.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${t.bg};">
<tr><td align="center" style="padding:32px 12px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:${t.white};">
<tr><td align="center" style="padding:28px 32px;background:${t.white};">${wordmark(logo, false)}</td></tr>
<tr><td align="center" style="padding:44px 40px;background:${t.primary};">
<p style="margin:0 0 14px;font-family:${t.sans};font-size:11px;line-height:16px;font-weight:500;letter-spacing:0.22em;text-transform:uppercase;color:${t.accent};">${escapeHtml(email.eyebrow)}</p>
<h1 style="margin:0;font-family:${t.serif};font-size:32px;line-height:42px;font-weight:400;color:${t.white};">${escapeHtml(email.headline)}</h1>
${email.subtitle ? `<p style="margin:16px 0 0;font-family:${t.sans};font-size:15px;line-height:24px;color:${t.lavender};">${escapeHtml(email.subtitle)}</p>` : ''}
</td></tr>
<tr><td style="padding:40px 40px 32px;background:${t.white};">
${email.greeting ? `<p style="margin:0 0 20px;font-family:${t.serif};font-size:22px;line-height:30px;color:${t.ink};">${escapeHtml(email.greeting)}</p>` : ''}
${email.content}
${buttons}
${email.afterButtons ?? ''}
<div style="margin:32px 0 20px;height:1px;line-height:1px;font-size:1px;background:${t.line};">&nbsp;</div>
<p style="margin:0;font-family:${t.sans};font-size:13px;line-height:20px;color:${t.muted};">${escapeHtml(email.helpText ?? DEFAULT_HELP_TEXT)}</p>
</td></tr>
<tr><td align="center" style="padding:36px 32px;background:${t.ink};">
${wordmark(logo, true)}
<p style="margin:18px 0 0;font-family:${t.sans};font-size:13px;line-height:20px;color:${t.lavender};">Premium ube jam &amp; halaya, handmade in ${escapeHtml(town)}.</p>
${socials ? `<table role="presentation" cellpadding="0" cellspacing="0" align="center" style="margin:18px auto 0;"><tr>${socials}</tr></table>` : ''}
<p style="margin:18px 0 0;font-family:${t.sans};font-size:12px;line-height:18px;">${links}</p>
<p style="margin:18px 0 0;font-family:${t.sans};font-size:11px;line-height:16px;color:${t.footerMuted};">&copy; ${year} Bren Raphael&#39;s. All rights reserved.</p>
</td></tr>
</table>
</td></tr></table>
</body></html>`;
}
