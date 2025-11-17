import { CosmosClient } from '@azure/cosmos';

export const cosmos = new CosmosClient({
  endpoint: process.env.COSMOS_REST_API_URL,
  key: process.env.COSMOS_SUBSCRIPTION_KEY
});
