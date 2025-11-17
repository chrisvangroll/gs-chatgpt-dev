import { z } from 'zod';

export const propertyMapInputSchema = {
  name: z.string().describe('The brand name of the property.').optional(),
  city: z.string().describe('The city to search for properties.').optional(),
  state: z
    .string()
    .describe(
      'The state abbreviation to search for properties. Infer and return the state abbreviation if the full state name is known. ie "WA" for "Washington"'
    )
    .optional(),
  state_name: z
    .string()
    .describe(
      'The full state name to search for properties. Infer and return the full state name if the state abbreviation is known. ie "Washington" for "WA"'
    )
    .optional(),
  postal_code: z
    .string()
    .describe('The zip code to search for properties')
    .optional(),
  point_of_interest: z
    .string()
    .describe('A point of interest to use as a center for a proximity search')
    .optional(),
  radius_miles: z
    .number()
    .describe('The radius in miles to search for properties')
    .optional(),
  country_code: z
    .string()
    .describe('The country code to search for properties')
    .optional(),
  highlights: z
    .array(z.string())
    .describe(
      'The highlights or features of the property. ie airCon, dishwasher, eco, fitness, garages, limitedAccess, pets, smokeFree, walkInClosets, washerDryer, etc'
    )
    .optional(),
  greystar_neighborhood: z
    .string()
    .describe('The neighborhood of the property')
    .optional(),
  greystar_market_area: z
    .string()
    .describe(
      'The market area to search for properties. ie Washington DC Metro'
    )
    .optional(),
  max_price: z
    .number()
    .describe('The maximum price to search for properties')
    .optional(),
  min_price: z
    .number()
    .describe('The minimum price to search for properties.')
    .optional(),
  min_base_rent_lease_term: z
    .string()
    .describe('The minimum lease term to search for properties')
    .optional()
};
