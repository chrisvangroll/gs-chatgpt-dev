import { init } from '@paralleldrive/cuid2';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { Widget } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function cuid(length: number = 10) {
  const cuid = init({ length });

  return cuid();
}

export function formatPrice(price: number): string {
  if (!price) {
    const zeroPrice = 0;
    return zeroPrice.toLocaleString('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    });
  }

  const roundedPrice = Math.ceil(price);

  return roundedPrice.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0
  });
}

/**
 * Fetches the HTML content from your Next.js app that will be rendered inside ChatGPT.
 * This HTML includes all the patches needed to run Next.js in ChatGPT's triple-iframe architecture.
 */
export async function getAppsSdkCompatibleHtml(baseUrl: string, path: string) {
  const result = await fetch(`${baseUrl}${path}`);
  return await result.text();
}

/**
 * Helper function to generate OpenAI-specific metadata that configures how ChatGPT
 * interacts with your widget. This metadata:
 * - Links tools to resources via outputTemplate
 * - Defines loading states for better UX
 * - Signals that this tool can render a widget
 */
export function widgetMeta(widget: Widget) {
  return {
    'openai/outputTemplate': widget.templateUri,
    'openai/toolInvocation/invoking': widget.invoking,
    'openai/toolInvocation/invoked': widget.invoked,
    'openai/widgetAccessible': false,
    'openai/resultCanProduceWidget': true
  } as const;
}
