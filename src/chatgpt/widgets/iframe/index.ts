import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

import { baseURL } from '@/baseUrl';
import { getAppsSdkCompatibleHtml, registerWidget } from '@/lib/utils';
import { Widget } from '@/types';

import { loadIframe } from './tools/loadIframe';

export default async function iframe(server: McpServer) {
  const html = await getAppsSdkCompatibleHtml(baseURL, '/openai/iframe');

  const widget: Widget = {
    id: 'iframe',
    title: 'Iframe Viewer',
    templateUri: 'ui://widget/iframe-template.html',
    invoking: 'Loading iframe...',
    invoked: 'Iframe loaded',
    html,
    description: 'Displays external content in an iframe',
    widgetDomain: baseURL
  };

  registerWidget(server, widget);

  loadIframe(server, widget);
}

