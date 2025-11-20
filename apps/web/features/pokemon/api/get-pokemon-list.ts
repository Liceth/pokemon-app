import { cookies } from 'next/headers';
import { unstable_cache } from 'next/cache';
import type { GetPokemonListDto, PokemonListResponse } from '@pokemon-app/api';

const API_URL = process.env.API_URL || 'http://localhost:3001';

// Cache duration: 1 hour (3600 seconds) for list data
// Pokemon list is static reference data that rarely changes
const CACHE_DURATION = 3600; // 1 hour

async function fetchPokemonList(
  params: Readonly<GetPokemonListDto>,
  tokenValue: string
): Promise<PokemonListResponse> {
  const searchParams = new URLSearchParams();
  
  if (params.page) searchParams.set('page', params.page.toString());
  if (params.limit) searchParams.set('limit', params.limit.toString());
  if (params.search) searchParams.set('search', params.search);
  if (params.sortBy) searchParams.set('sortBy', params.sortBy);
  if (params.sortOrder) searchParams.set('sortOrder', params.sortOrder);

  const response = await fetch(`${API_URL}/pokemon?${searchParams.toString()}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${tokenValue}`,
    },
    next: {
      revalidate: CACHE_DURATION,
      tags: ['pokemon-list'],
    },
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Failed to fetch Pokémon list');
    throw new Error(errorText || 'Failed to fetch Pokémon list');
  }

  return response.json();
}

export async function getPokemonList(
  params: Readonly<GetPokemonListDto>
): Promise<PokemonListResponse> {
  // Get auth token from cookies
  const cookieStore = await cookies();
  const tokens = cookieStore.getAll();
  const token = tokens.find((token) => token.name === 'auth-token');

  if (!token) {
    throw new Error('Unauthorized - No authentication token');
  }

  // Create cache key from params
  const cacheKey = `pokemon-list-${JSON.stringify(params)}-${token.value.slice(0, 10)}`;

  // Use unstable_cache for server-side caching
  return unstable_cache(
    async () => fetchPokemonList(params, token.value),
    [cacheKey],
    {
      revalidate: CACHE_DURATION,
      tags: ['pokemon-list'],
    }
  )();
}
