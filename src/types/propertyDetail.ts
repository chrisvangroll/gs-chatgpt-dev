import { Image, Location } from './general';

export interface PropertyDetail {
  id: string;
  sitecoreItemId: string;
  displayOnWebsite: boolean;
  name: string;
  location: Location;
  greystarNeighborhood: string;
  about: {
    buildingType: string;
    shortDescription: string;
    longDescription: string;
  };
  highlights: {
    airCon: boolean;
    dishwasher: boolean;
    eco: boolean;
    fitness: boolean;
    garages: boolean;
    limitedAccess: boolean;
    patioBalcony: boolean;
    pets: boolean;
    playground: boolean;
    pools: boolean;
    smokeFree: boolean;
    walkInClosets: boolean;
    washerDryer: boolean;
  };
  amenities: string[];
  features: string[];
  contact: {
    phoneNumber: string;
    trackingPhoneNumber: string;
    email: string;
    trackingEmail: string;
    propertyManagerEmail: string;
    regionalPropertyManager: string;
    regionalPropertyManagerEmail: string;
    customerServiceEmail: string;
    customerServicePhone: string;
    communityWebsiteUrl: string;
    communityWebsiteTrackingUrl: string;
    leaseOnlineUrl: string;
    residentPortalUrl: string;
  };
  officeHours: {
    monday: { open: string; close: string };
    tuesday: { open: string; close: string };
    wednesday: { open: string; close: string };
    thursday: { open: string; close: string };
    friday: { open: string; close: string };
    saturday: { open: string; close: string };
    sunday: { open: string; close: string };
  };
  places: {
    adminArea1: GooglePlace;
    adminArea2: GooglePlace;
    country: GooglePlace;
    locality: GooglePlace;
    neighborhood: GooglePlace;
    postalCode: GooglePlace;
  };
  externalLinks: {
    facebookUrl: string;
  };
  imageBannerText: string;
  imageFloorplans: Image &
    {
      floorplanName: string;
    }[];
  image: Image;
  imageGallery: Image[];
  tours: {
    title: string;
    tourUrl: string;
    tourProvider: string;
  }[];
  walkscoreDisplay: boolean;
  walkscoreData: {
    walkscore: number;
    bikescore: number;
    transitscore: number;
  };
  floorplans: FloorPlan[];
  engrainData: EngrainData;
  pricing: {
    processId: string;
    name: string;
    pricingStrategy: string;
    type: string;
  };
  availableUnits: {
    area: number;
    availableOn: string;
    floorPlanId: string;
    floorPlanLabel: string;
    buildingLabel: string;
    maxPrice: number;
    minPrice: number;
    minBaseRentLeaseTerm: string;
    rentMatrixStart: string;
    rentMatrix: { [key: string]: number };
    unitId: string;
    unitNumber: string;
  }[];
  requiredMonthlyFeesMin: number;
  requiredMonthlyFeesMax: number;
  fees: [
    {
      id: string;
      label: string;
      providerId: string;
      providerMethod: string;
      providerGroup: string;
      tooltipLabel: string;
      type: string;
      category: string;
      group: string;
      dueAtTiming: string;
      amount: number;
      frequency: string;
      limit: number;
      textAmount: string;
      valueType: string;
      valueCap: number;
      prorationMethod: string;
      percentageAmount: number;
      percentageRef: string;
      isEnabled: boolean;
      isRequired: boolean;
      isRefundable: boolean;
      isTaxable: boolean;
      isIncluded: boolean;
      isThirdParty: boolean;
      isPerApplicant: boolean;
      createdAt: string;
      updatededAt: string;
    }[]
  ];
}

export type FloorPlan = {
  id: string;
  bathroomCount: number;
  bedroomCount: number;
  label: string;
  imageUrl: string;
};

export type EngrainData = {
  assetId: string;
  guid: string;
  displayName: string;
  name: string;
  addressLine1: string;
  addressCity: string;
  addressState: string;
  addressPostalCode: string;
  addressCountry: string;
  addressLatitude: number;
  addressLongitude: number;
  market: string;
  unitCount: number;
  yardiCode: string;
  createdAt: string;
  updatedAt: string;
};

export type GooglePlace = {
  fullName: string;
  googlePlaceId: string;
  longName: string | number;
  shortName: string | number;
  urlSlug: string;
};
