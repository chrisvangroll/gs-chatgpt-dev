import { FieldMapping } from '@/types';

export const fieldMapping: FieldMapping = {
  city: { field: 'city', operator: '=' },
  state: { field: 'state', operator: '=' },
  state_name: { field: 'state_name', operator: '=' },
  postal_code: { field: 'postalCode', operator: '=' },
  point_of_interest: { field: 'point_of_interest', operator: '=' },
  radius_miles: { field: 'radius_miles', operator: '=' },
  min_base_rent_lease_term: {
    field: 'min_base_rent_lease_term',
    operator: '<='
  },
  max_price: { field: 'max_price', operator: '<=' },
  min_price: { field: 'min_price', operator: '>=' },
  greystar_neighborhood: {
    field: 'greystar_neighborhood',
    operator: '~='
  },
  greystar_market_area: {
    field: 'greystar_market_area',
    operator: '~='
  },
  highlights: {
    field: 'highlights',
    operator: '~=',
    transform: (value) =>
      Array.isArray(value) ? value.join(',') : String(value)
  },
  name: { field: 'ec_brand', operator: '~=' }
};
