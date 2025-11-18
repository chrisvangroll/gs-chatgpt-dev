import { z } from 'zod';

export const loadIframeSchema = {
  url: z
    .string()
    .url()
    .describe('The URL to display in the iframe'),
  title: z
    .string()
    .describe('The title/description of the iframe content')
    .optional()
};

