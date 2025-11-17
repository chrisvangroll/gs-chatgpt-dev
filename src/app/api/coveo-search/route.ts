import { NextRequest, NextResponse } from 'next/server';

import { coveo } from '@/lib/coveo';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { numberOfResults = 100, pipeline, childField, aq } = body;

    const response = await coveo.search.query({
      numberOfResults,
      pipeline,
      childField,
      aq
    });

    return NextResponse.json(response);
  } catch (error) {
    console.error('Coveo search error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch properties' },
      { status: 500 }
    );
  }
}
