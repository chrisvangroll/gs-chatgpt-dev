import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

import { baseURL } from '@/baseUrl';
import { searchProperties } from '@/lib/coveo';
import { getAppsSdkCompatibleHtml, widgetMeta } from '@/lib/utils';
import { Widget } from '@/types';

import { propertyMapInputSchema } from './inputSchema';

const headers = new Headers();

headers.append('Content-Type', 'application/json');
headers.append('Authorization', `Bearer ${process.env.COVEO_SEARCH_KEY}`);

export default async function propertyMapConfig(server: McpServer) {
  const html = await getAppsSdkCompatibleHtml(baseURL, '/openai/property-map');

  const propertyMapWidget: Widget = {
    id: 'property_map',
    title: 'Property Map',
    templateUri: 'ui://widget/property-map-template.html',
    invoking: 'Loading map...',
    invoked: 'Map loaded',
    html: html,
    description: 'Displays the map with properties',
    widgetDomain: baseURL
  };

  server.registerResource(
    'property_map-widget',
    propertyMapWidget.templateUri,
    {
      title: propertyMapWidget.title,
      description: propertyMapWidget.description,
      mimeType: 'text/html+skybridge',
      _meta: {
        'openai/widgetDescription': propertyMapWidget.description,
        'openai/widgetPrefersBorder': true
      }
    },
    async (uri) => ({
      contents: [
        {
          uri: uri.href,
          mimeType: 'text/html+skybridge',
          text: `<html>${propertyMapWidget.html}</html>`,
          _meta: {
            'openai/widgetDescription': propertyMapWidget.description,
            'openai/widgetPrefersBorder': true,
            'openai/widgetDomain': propertyMapWidget.widgetDomain
          }
        }
      ]
    })
  );

  server.registerTool(
    propertyMapWidget.id,
    {
      title: propertyMapWidget.title,
      description: 'Gets a list of properties based on the prompt',
      inputSchema: propertyMapInputSchema,
      _meta: widgetMeta(propertyMapWidget)
    },
    async (args) => {
      try {
        const properties = await searchProperties({
          aq: `@city=${args.city}`
        });

        return {
          content: [
            {
              type: 'text',
              text: `Found ${properties?.length} properties in ${args.city}`
            }
          ],
          structuredContent: {
            properties
          },
          _meta: widgetMeta(propertyMapWidget)
        };
      } catch (error) {
        return {
          content: [
            {
              type: 'text',
              text: 'Error fetching properties'
            }
          ],
          structuredContent: {
            error: `Error fetching properties: ${error}`
          },
          _meta: widgetMeta(propertyMapWidget)
        };
      }
    }
  );
}
