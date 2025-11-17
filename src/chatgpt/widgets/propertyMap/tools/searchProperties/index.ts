import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';

import { searchPlacesServer } from '@/actions/places';
import { getPropertiesServer } from '@/actions/properties';
import { buildQueryParts, stripEmptyFields, widgetMeta } from '@/lib/utils';
import { Widget } from '@/types';

import { fieldMapping } from './fieldMapping';
import { propertyMapInputSchema } from './schema';

export function searchProperties(server: McpServer, widget: Widget) {
  const tool = server.registerTool(
    'search-properties',
    {
      title: 'Search Properties',
      description:
        'Gets a list of properties based on the query. If the field is optional, do not return the field key in the object',
      inputSchema: propertyMapInputSchema,
      _meta: widgetMeta(widget)
    },
    async (args) => {
      let poi: google.maps.places.PlaceResult | undefined;

      const hasPoi = args.point_of_interest && args.point_of_interest !== '';

      try {
        if (hasPoi) {
          [poi] = await searchPlacesServer(args.point_of_interest!);
        }

        const strippedArgs = stripEmptyFields(args);
        const aq = buildQueryParts(strippedArgs, fieldMapping);
        const properties = await getPropertiesServer({
          aq,
          poi,
          radiusMiles: args.radius_miles || 3
        });

        return {
          content: [
            {
              type: 'text',
              text: `Found ${properties?.length} properties in ${args.city}`
            }
          ],
          structuredContent: {
            properties,
            poi
          },
          _meta: widgetMeta(widget)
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
          _meta: widgetMeta(widget)
        };
      }
    }
  );

  return tool;
}
