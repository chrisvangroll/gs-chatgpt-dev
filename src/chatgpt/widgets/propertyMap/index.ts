import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

import { baseURL } from '@/baseUrl';
import { getAppsSdkCompatibleHtml, registerWidget } from '@/lib/utils';
import { Widget } from '@/types';

import { searchProperties } from './tools/searchProperties';

export default async function propertyMap(server: McpServer) {
  const html = await getAppsSdkCompatibleHtml(baseURL, '/openai/property-map');

  const widget: Widget = {
    id: 'property_map',
    title: 'Property Map',
    templateUri: 'ui://widget/property-map-template.html',
    invoking: 'Loading map...',
    invoked: 'Map loaded',
    html,
    description: 'Displays the map with properties',
    widgetDomain: baseURL
  };

  // Widget
  registerWidget(server, widget);

  // Tools
  searchProperties(server, widget);
}
