import { PlatformClient } from '@coveo/platform-client';

export const coveo = new PlatformClient({
  organizationId: process.env.COVEO_ORG_ID,
  accessToken: () => process.env.COVEO_SEARCH_KEY!
});
