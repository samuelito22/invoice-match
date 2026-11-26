import 'server-only';
import { createOpenRouter } from '@openrouter/ai-sdk-provider';

import { env } from './env';

const openrouter = createOpenRouter({ apiKey: env.OPENROUTER_API_KEY });

// The one model the app uses: reading invoice PDFs. Change it with OPENROUTER_MODEL.
export const extractionModel = openrouter(env.OPENROUTER_MODEL);
