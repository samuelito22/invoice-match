import { createTV } from 'tailwind-variants/config';

import { twMergeConfig } from './utils';

/**
 * `tv` that merges classes with the project's tailwind-merge rules. The stock
 * `tv` reads `border-line` (a width) as a colour and drops it whenever a border
 * colour follows, so bordered variants lose their border.
 */
export const tv = createTV({ twMergeConfig });
