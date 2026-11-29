import { describe, expect, it } from 'vitest';
import { appEmail } from '../src/templates/app-email';

const render = (values: Record<string, unknown>, app = 'careers') =>
  appEmail.render(
    appEmail.schema.parse({
      title: 'Your job offer: Baker',
      body: 'x',
      ...values,
    }),
    { app },
  );

describe("the shared Bren Raphael's template for App emails", () => {
  it('puts the title in the purple hero and labels it with the sending App', () => {
    const { html } = render({});
    expect(html).toMatch(/<h1[^>]*>Your job offer: Baker<\/h1>/);
    expect(html).toContain('>Careers</p>');
  });

  it('uses the eyebrow and subtitle the request sends', () => {
    const { html } = render({
      eyebrow: 'Job offer',
      subtitle: 'Reply by 5 Dec',
    });
    expect(html).toContain('>Job offer</p>');
    expect(html).toContain('Reply by 5 Dec');
  });

  it('turns a "Dear Ana," first line into the serif greeting', () => {
    const { html } = render({
      body: 'Dear Ana,\n\nWe are pleased to offer you the job.',
    });
    expect(html).toMatch(/<p[^>]*Libre Baskerville[^>]*>Dear Ana,<\/p>/);
    expect(html.match(/Dear Ana,/g)).toHaveLength(1);
  });

  it('keeps paragraphs, line breaks and "- " lists from the plain-text body', () => {
    const { html } = render({
      body: 'Please send:\n\n- NBI clearance\n- Birth certificate\n\nThank you.\nHR',
    });
    expect(html).toContain('<li style="margin:0 0 4px;">NBI clearance</li>');
    expect(html).toMatch(/Thank you\.<br>HR/);
  });

  it('shows the button as the pill and keeps the footer transactional', () => {
    const { html } = render({
      button: { label: 'Join meeting', link: 'https://meet.example.com/x' },
    });
    expect(html).toMatch(
      /<a href="https:\/\/meet\.example\.com\/x"[^>]*border-radius:50px[^>]*>Join meeting<\/a>/,
    );
    expect(html).toContain('>Help Center</a>');
    expect(html).not.toContain('Unsubscribe');
  });

  it('escapes the request text', () => {
    const { html } = render({
      title: '<b>t</b>',
      body: '<script>x</script>',
      eyebrow: '<i>',
    });
    expect(html).not.toContain('<script>');
    expect(html).not.toContain('<b>t</b>');
    expect(html).not.toContain('<i>');
  });
});
