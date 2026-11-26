import 'server-only';
import * as z from 'zod';

// Server-only env. Parsed once, so a missing key fails at boot, not mid-request.
const EnvSchema = z.object({
  DATABASE_URL: z.string().min(1),
  OPENROUTER_API_KEY: z.string().min(1),
  OPENROUTER_MODEL: z.string().min(1).default('anthropic/claude-sonnet-5.5'),
});

export const env = EnvSchema.parse({
  DATABASE_URL: process.env.DATABASE_URL,
  OPENROUTER_API_KEY: process.env.OPENROUTER_API_KEY,
  OPENROUTER_MODEL: process.env.OPENROUTER_MODEL || undefined,
});
