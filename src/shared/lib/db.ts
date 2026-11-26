import 'server-only';
import { PrismaClient } from '@prisma/client';

// One client per process. The global survives dev hot reloads.
const g = globalThis as unknown as { prisma?: PrismaClient };

export const db = g.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== 'production') g.prisma = db;

// Interactive transactions make several round trips. Prisma's 5s default is
// too tight for a remote database on a cold connection (seen at ~6s on Neon).
export const TX_OPTIONS = { maxWait: 10_000, timeout: 20_000 } as const;
