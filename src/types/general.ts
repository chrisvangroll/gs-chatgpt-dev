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
