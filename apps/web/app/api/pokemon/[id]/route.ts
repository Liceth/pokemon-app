import { NextRequest, NextResponse } from 'next/server';
import { cookies } from 'next/headers';

const API_URL = process.env.API_URL || 'http://localhost:3001';

// Cache duration: 24 hours (86400 seconds) for detail data
// Individual Pokemon data is static reference data that never changes
// Using stale-while-revalidate for background updates
const CACHE_DURATION = 86400; // 24 hours
const STALE_WHILE_REVALIDATE = 604800; // 7 days - serve stale content while revalidating

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  const cookieStore = await cookies();
  const token = cookieStore.get('auth-token');

  if (!token) {
    return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
  }

  try {
    const response = await fetch(`${API_URL}/pokemon/${id}`, {
      headers: {
        Authorization: `Bearer ${token.value}`,
      },
      next: {
        revalidate: CACHE_DURATION,
        tags: [`pokemon-${id}`],
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { message: 'Pokémon not found' },
        { status: response.status }
      );
    }

    const data = await response.json();
    
    // Return with optimized cache headers for static reference data
    // s-maxage: CDN cache duration (24 hours)
    // stale-while-revalidate: Serve stale content while revalidating (7 days)
    // max-age: Browser cache duration (24 hours)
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
