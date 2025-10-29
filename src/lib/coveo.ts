'use server';

import { Property } from '@/types/property';

const headers = new Headers();

headers.append('Content-Type', 'application/json');
headers.append('Authorization', `Bearer ${process.env.COVEO_SEARCH_KEY}`);

type SearchQueryArgs = {
  numberOfResults?: number;
  aq?: string;
};

export async function searchProperties(args?: SearchQueryArgs | undefined) {
  try {
    const res = await fetch(`${process.env.COVEO_REST_API_URL}/search/v3`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        pipeline: 'ChatGPT App',
        numberOfResults: args?.numberOfResults || 100,
        aq: args?.aq || ''
      })
    });

    if (!res.ok) {
      throw new Error('Failed to search properties');
    }

    const data = await res.json();

    return data.results as Property[];
  } catch (error) {
    console.warn(error);

    return null;
  }
}
