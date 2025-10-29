import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  try {
    // Extract the property ID from query parameters
    const searchParams = request.nextUrl.searchParams;
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Property ID is required' },
        { status: 400 }
      );
    }

    // Set up headers with subscription key
    const headers = new Headers();
    headers.append(
      'Ocp-Apim-Subscription-Key',
      process.env.COSMOS_SUBSCRIPTION_KEY!
    );

    // Fetch property detail from COSMOS API
    const res = await fetch(`${process.env.COSMOS_REST_API_URL}/${id}`, {
      method: 'GET',
      headers
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Failed to get property detail' },
        { status: res.status }
      );
    }

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching property detail:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
