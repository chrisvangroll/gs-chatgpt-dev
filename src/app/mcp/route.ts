import { createMcpHandler } from 'mcp-handler';

import propertyMap from '@/chatgpt/widgets/propertyMap';

const handler = createMcpHandler(async (server) => {
  // Widgets
  await propertyMap(server);
});

export const GET = handler;
export const POST = handler;
