import { z } from 'zod';
import { defineTemplate } from './define';
import { emailTextBody, renderEmailLayout } from './brand-email';

/** The hero's small label when the request names none, from the sending App. */
const eyebrowFor = (app?: string) =>
  app?.toLowerCase() === 'careers'
    ? 'Careers'
    : app?.toUpperCase() === 'HRMS'
      ? 'HRMS'
      : "Bren Raphael's";

/** "Dear Ana," or "Hi Ana," on the body's first line becomes the template's serif greeting. */
const GREETING =
  /^(dear|hi|hello|good (morning|afternoon|evening))\b[^\n]{0,80},$/i;

export const appEmail = defineTemplate({
  name: 'app-email',
  category: 'app',
  schema: z.object({
    title: z.string().min(1),
    body: z.string().min(1),
    eyebrow: z.string().min(1).max(60).optional(),
    subtitle: z.string().min(1).max(200).optional(),
    button: z
      .object({
        label: z.string().min(1),
        link: z.url({ protocol: /^https?$/ }),
      })
      .optional(),
  }),
  render({ title, body, eyebrow, subtitle, button }, context) {
    const [first = '', ...rest] = body.trim().split('\n');
    const greeting = GREETING.test(first.trim()) ? first.trim() : undefined;
    const content = greeting ? rest.join('\n') : body;
    const html = renderEmailLayout({
      preheader: subtitle ?? content.trim().split('\n')[0] ?? title,
      eyebrow: eyebrow ?? eyebrowFor(context?.app),
      headline: title,
      subtitle,
      greeting,
      content: content.trim() ? emailTextBody(content) : '',
      button: button ? { label: button.label, href: button.link } : undefined,
    });
    const text = [
      title,
      '',
      body.trim(),
      ...(button ? ['', `${button.label}: ${button.link}`] : []),
    ].join('\n');
    return { subject: title, html, text };
  },
});
