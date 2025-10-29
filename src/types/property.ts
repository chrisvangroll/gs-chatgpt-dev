/**
 * Raw property data from Coveo search results
 */
export interface PropertyRawData {
  // System Fields
  urihash: string;
  permanentid: string;
  primaryid?: string;
  rowid: number;
  date?: number;
  indexeddate?: number;
  uri: string;
  transactionid?: number;
  orderingid?: number;
  wordcount?: number;
  size?: number;

  // Core Property Information
  master_id: number;
  ec_name: string;
  ec_product_id: string;
  objecttype: string;
  title: string;
  available_units?: number;

  // Location
  latitude: number;
  longitude: number;
  address: string;
  city: string;
  state: string;
  state_name?: string;
  postal_code?: string;
  country_code: string;
  city_state?: string;
  greystar_market_area?: string;

  // Descriptions
  short_description?: string;

  // Building Details
  building_type?: string;
  area?: number;

  // Unit Details
  bedrooms?: number;
  bathrooms?: number;
  bedrooms_string?: string;
  bathrooms_string?: string;

  // Pricing
  ec_price?: number;
  min_price?: number;
  max_price?: number;
  required_monthly_fees_min?: number;
  required_monthly_fees_max?: number;

  // Amenities & Features
  highlights?: string[];

  // Images & Media
  ec_thumbnails?: string[];
  image_banner_text?: string;

  // Product/Catalog Fields
  ec_parent_id?: string;
  ec_item_group_id?: string;
  ec_brand?: string;
  ec_category?: string[];

  // Rent Matrix
  rent_matrix_start?: number;
  min_base_rent_lease_term?: string;

  // Metadata
  collection?: string;
  source?: string;
}

/**
 * Coveo search result with top-level metadata and raw property data
 */
export interface PropertySearchResult {
  // Search Result Metadata
  title: string;
  uri: string;
  printableUri: string;
  clickUri: string;
  uniqueId: string;
  excerpt: string;
  firstSentences: string | null;
  summary: string | null;
  flags: string;
  hasHtmlVersion: boolean;
  hasMobileHtmlVersion: boolean;

  // Scoring & Ranking
  score: number;
  percentScore: number;
  // rankingInfo: any | null;
  rating: number;
  isTopResult: boolean;
  isRecommendation: boolean;
  isUserActionView: boolean;

  // // Highlights
  // titleHighlights: any[];
  // firstSentencesHighlights: any[];
  // excerptHighlights: any[];
  // printableUriHighlights: any[];
  // summaryHighlights: any[];

  // // Relationships
  // parentResult: any | null;
  // childResults: any[];
  // totalNumberOfChildResults: number;
  // absentTerms: any[];

  // Raw Property Data
  raw: PropertyRawData;
}

/**
 * Legacy Property interface for backward compatibility
 * Maps directly to PropertyRawData fields
 */
export type Property = PropertySearchResult;
