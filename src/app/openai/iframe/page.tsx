'use client';

import { useWidgetProps } from '@/hooks';

interface IframeProps extends Record<string, unknown> {
  url: string;
  title?: string;
}

export default function IframePage() {
    //hardcoded for now
  const props = useWidgetProps<IframeProps>({
    url: 'https://com-pdp-test.vercel.app/p/p_10079/calculator',
    title: 'Property Calculator'
  });


  return (
    <div className="flex h-screen w-full flex-col">
      {props?.url ? (
        <>
          {props.title && (
            <div className="bg-gray-100 p-4">
              <h1 className="text-lg font-semibold">{props.title}</h1>
            </div>
          )}
          <iframe
            src={props.url}
            title={props.title || 'Embedded Content'}
            className="h-full w-full flex-1 border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </>
      ) : (
        <div className="flex h-full items-center justify-center">
          <p className="text-gray-500">No URL provided</p>
        </div>
      )}
    </div>
  );
}

