'use server';

import { baseURL } from '@/baseUrl';
import { getAppsSdkCompatibleHtml, widgetMeta } from '@/lib/utils';
import { Widget } from '@/types';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { propertyMapInputSchema } from './inputSchema';
import { Property } from '@/types/property';

const headers = new Headers();

headers.append('Content-Type', 'application/json');
headers.append('Authorization', `Bearer ${process.env.COVEO_SEARCH_KEY}`);

export default async (server: McpServer) => {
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
				const params = new URLSearchParams();
				if (args.city !== undefined) params.append('city', args.city);
				if (args.state !== undefined) params.append('state', args.state);
				if (args.postalCode !== undefined)
					params.append('zip', args.postalCode);
				if (args.leaseLength !== undefined)
					params.append('leaseLength', args.leaseLength.toString());
				if (args.startingLeasePrice !== undefined)
					params.append(
						'startingLeasePrice',
						args.startingLeasePrice.toString()
					);
				if (args.baseRent !== undefined)
					params.append('baseRent', args.baseRent.toString());

				const url = `${baseURL}/api/properties?${params.toString()}`;
				const res = await fetch(`${process.env.COVEO_REST_API_URL}/search/v3`, {
					method: 'POST',
					headers,
					body: JSON.stringify({
						pipeline: 'ChatGPT App',
						numberOfResults: 100
						// aq: '@objecttype=property'
					})
				});
				const data = await res.json();
				// const properties = data.map((property: Property) => ({
				// 	id: property.raw.ec_product_id,
				// 	name: property.raw.ec_brand,
				// 	leaseLength: property.raw.min_base_rent_lease_term,
				// 	startingLeasePrice: property.raw.ec_price,
				// 	baseRent: property.raw.min_price,
				// 	image: property.raw.ec_thumbnails?.[0],
				// 	address: {
				// 		street: property.raw.address,
				// 		city: property.raw.city,
				// 		state: property.raw.state,
				// 		zip: property.raw.postal_code
				// 	},
				// 	coordinates: {
				// 		lat: property.raw.latitude,
				// 		lng: property.raw.longitude
				// 	}
				// }));

				return {
					content: [
						{
							type: 'text',
							text: `Found ${data.length} properties in ${args.city}`
						}
					],
					structuredContent: {
						data: data as Property[]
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
						error: 'Error fetching properties'
					},
					_meta: widgetMeta(propertyMapWidget)
				};
			}
		}
	);
};
