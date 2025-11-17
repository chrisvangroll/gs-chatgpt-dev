'use client';

import GoogleMapsProvider from './GoogleMapsProvider';
import TanstackQueryProvider from './TanstackQueryProvider';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <TanstackQueryProvider>
      <GoogleMapsProvider>{children}</GoogleMapsProvider>
    </TanstackQueryProvider>
  );
}
