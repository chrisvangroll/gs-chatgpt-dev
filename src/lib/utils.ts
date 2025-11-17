import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { init } from '@paralleldrive/cuid2';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { FieldMapping, Widget } from '@/types';

/**
 * Merges tailwind class names
 * @param inputs - The class names to merge
 * @returns The merged class names
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Generates a unique ID
 * @param length - The length of the ID
 * @returns The unique ID
 */
export function cuid(length: number = 10) {
  const cuid = init({ length });

  return cuid();
}

/**
 * Formats a price to a currency string
 * @param price - The price to format
 * @returns The formatted price
 */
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
 * Converts miles to meters
 * @param miles - The number of miles to convert
 * @returns The number of meters
 */
export function milesToMeters(miles: number) {
  return miles * 1609.34;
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

/**
 * Registers a widget with the MCP server
 * @param server - The MCP server to register the widget with
 * @param widget - The widget to register
 * @returns The widget resource
 */
export function registerWidget(server: McpServer, widget: Widget) {
  const widgetResource = server.registerResource(
    `${widget.id}`,
    widget.templateUri,
    {
      title: widget.title,
      description: widget.description,
      mimeType: 'text/html+skybridge',
      _meta: {
        'openai/widgetDescription': widget.description,
        'openai/widgetPrefersBorder': true
      }
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: 'text/html+skybridge',
          text: `<html>${widget.html}</html>`,
          _meta: {
            'openai/widgetDescription': widget.description,
            'openai/widgetPrefersBorder': true,
            'openai/widgetDomain': widget.widgetDomain
          }
        }
      ]
    })
  );

  return widgetResource;
}

/**
 * Strips empty fields from an object
 * @param args - The object to strip empty fields from
 * @returns The object with empty fields removed
 */
export function stripEmptyFields(args: Record<string, unknown>) {
  const result: Record<string, unknown> = {};

  for (const [key, value] of Object.entries(args)) {
    if (value === undefined || value === null) continue;
    if (typeof value === 'string' && value.trim() === '') continue;
    if (typeof value === 'number' && value === 0) continue;
    if (Array.isArray(value) && value.length === 0) continue;

    result[key] = value;
  }

  return result;
}

/**
 * Builds a query string from a set of arguments and a field mapping
 * @param args - The arguments to build the query string from
 * @param fieldMapping - The field mapping to use
 * @returns The query string
 */
export function buildQueryParts(
  args: Record<string, unknown>,
  fieldMapping: FieldMapping
) {
  const queryParts = Object.entries(args)
    .filter(([, value]) => value !== undefined)
    .map(([key, value]) => {
      const config = fieldMapping[key];
      if (!config) return null;

      const transformedValue = config.transform
        ? config.transform(value as string | number | string[])
        : value;
      return `@${config.field}${config.operator}${transformedValue}`;
    })
    .filter(Boolean);

  return queryParts.join(' AND ');
}
