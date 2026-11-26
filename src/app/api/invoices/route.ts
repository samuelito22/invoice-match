// Segment config must live in the route file; Next doesn't read it from a re-export.
export const maxDuration = 60;
export const runtime = 'nodejs';

export { POST } from '@/feature/invoices/api/api-invoices';
