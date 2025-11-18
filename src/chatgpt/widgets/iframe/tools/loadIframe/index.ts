import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

import { widgetMeta } from '@/lib/utils';
import { Widget } from '@/types';

import { loadIframeSchema } from './schema';

export function loadIframe(server: McpServer, widget: Widget) {
  server.registerTool(
    'load_iframe',
    {
      title: 'Load Iframe',
      description: 'Displays a URL in an iframe widget',
      inputSchema: loadIframeSchema,
      _meta: widgetMeta(widget)
    },
    async (args) => {
      try {
        return {
          content: [
            {
              type: 'text',
              text: `Loading ${args.title || 'content'} from ${args.url}`
            }
          ],
          structuredContent: {
            url: args.url,
            title: args.title
          },
          _meta: widgetMeta(widget)
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: 'Error loading iframe'
            }
          ],
          structuredContent: {
            error: `Error loading iframe: ${error}`
          },
          _meta: widgetMeta(widget)
        };
      }
    }
  );
}

