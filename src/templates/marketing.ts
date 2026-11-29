import { z } from 'zod';
import { defineTemplate } from './define';
import { emailTextBody, renderEmailLayout } from './brand-email';
import { IMAGE_LAYOUTS, renderImages } from './image-layouts';

export const marketing = defineTemplate({
  name: 'marketing',
  category: 'marketing',
  schema: z.object({
    title: z.string().min(1),
    body: z.string().min(1),
    eyebrow: z.string().min(1).max(60).optional(),
    subtitle: z.string().min(1).max(200).optional(),
    images: z.array(z.url({ protocol: /^https$/ })).default([]),
    imageLayout: z.enum(IMAGE_LAYOUTS).optional(),
    unsubscribeUrl: z.url({ protocol: /^https$/ }).optional(),
  }),
  render({
    title,
    body,
    eyebrow,
    subtitle,
    images,
    imageLayout,
    unsubscribeUrl,
  }) {
    const imgs = images.length
      ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 8px">${renderImages(images, imageLayout)}</table>`
      : '';
    const html = renderEmailLayout({
      preheader: subtitle ?? body.trim().split('\n')[0] ?? title,
      eyebrow: eyebrow ?? 'A taste of heritage',
      headline: title,
      subtitle,
      content: `${imgs}${emailTextBody(body)}`,
      helpText:
        "You are receiving this because you opted in to marketing emails from Bren Raphael's.",
      footer: unsubscribeUrl ? { unsubscribeUrl } : undefined,
    });
    return { subject: title, html, text: [title, '', body.trim()].join('\n') };
  },
});
