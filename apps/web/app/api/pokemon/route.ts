import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const API_URL = process.env.API_URL || 'http://localhost:3001';

// Cache duration: 1 hour (3600 seconds) for list data
// Pokemon list is static reference data that rarely changes
// Using stale-while-revalidate for background updates
const CACHE_DURATION = 3600; // 1 hour
const STALE_WHILE_REVALIDATE = 86400; // 24 hours - serve stale content while revalidating

export async function GET(request: NextRequest) {
  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token');

  if (!token) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  const searchParams = request.nextUrl.searchParams;
  const url = new URL(`${API_URL}/pokemon`);
  for (const [key, value] of searchParams) {
    url.searchParams.set(key, value);
  }

  try {
    const response = await fetch(url.toString(), {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
      next: {
        revalidate: CACHE_DURATION,
        tags: ['pokemon-list'],
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { message: 'Failed to fetch Pokémon' },
        { status: response.status }
      );
    }

    const data = await response.json();
    
    // Return with optimized cache headers
    // s-maxage: CDN cache duration
    // stale-while-revalidate: Serve stale content while revalidating in background
    return NextResponse.json(data, {
      headers: {
        'Cache-Control': `public, s-maxage=${CACHE_DURATION}, stale-while-revalidate=${STALE_WHILE_REVALIDATE}, max-age=${CACHE_DURATION}`,
      },
    });
  } catch (error) {
    return NextResponse.json(
      { message: error instanceof Error ? error.message : 'Internal server error' },
      { status: 500 }
    );
  }
}

