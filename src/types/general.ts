import { Property } from './property';

export interface CoveoSearchResponse {
  totalCount: number;
  totalCountFiltered: number;
  duration: number;
  indexDuration: number;
  requestDuration: number;
  searchUid: string;
  pipeline: string;
  apiVersion: number;
  queryCorrections: string[];
  warnings: string[];
  index: string;
  refinedKeywords: string[];
  triggers: string[];
  termsToHighlight: Record<string, string>;
  phrasesToHighlight: Record<string, string>;
  groupByResults: string[];
  facets: string[];
  extendedResults: Record<string, string>;
  results: Property[];
}

export type Location = {
  address: string;
  city: string;
  state: string;
  stateName: string;
  postalCode: string;
  countryCode: string;
  latitude: number;
  longitude: number;
  googlePlaceId: string;
  greystarMarketArea: string;
  urlSlug: string;
};

export type Image = {
  alt: string;
  url: string;
  width: number;
  height: number;
};
