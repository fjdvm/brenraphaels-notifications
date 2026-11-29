import type { z } from 'zod';

export interface EmailTemplate<S extends z.ZodType = z.ZodType> {
  name: string;
  category: 'app' | 'marketing';
  schema: S;
  /** `context.app` is the sending App, for defaults such as the hero's label. */
  render(
    values: z.infer<S>,
    context?: { app?: string },
  ): { subject: string; html: string; text?: string };
}

export function defineTemplate<S extends z.ZodType>(
  t: EmailTemplate<S>,
): EmailTemplate<S> {
  return t;
}
