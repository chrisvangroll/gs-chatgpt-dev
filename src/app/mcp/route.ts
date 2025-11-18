import { createMcpHandler } from 'mcp-handler';

import iframe from '@/chatgpt/widgets/iframe';
import propertyMap from '@/chatgpt/widgets/propertyMap';

const handler = createMcpHandler(async (server) => {
  // Widgets
  await propertyMap(server);
  await iframe(server);
});

export const GET = handler;
export const POST = handler;
