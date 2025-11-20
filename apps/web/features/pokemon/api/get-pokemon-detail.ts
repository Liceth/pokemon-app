import { cookies } from 'next/headers';
import { unstable_cache } from 'next/cache';
import type { PokemonDetail } from '@pokemon-app/api';

const API_URL = process.env.API_URL || 'http://localhost:3001';

const CACHE_DURATION = 86400; // 24 hours

async function fetchPokemonDetail(
  id: string,
  tokenValue: string
): Promise<PokemonDetail> {
  const response = await fetch(`${API_URL}/pokemon/${id}`, {
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${tokenValue}`,
    },
    next: {
      revalidate: CACHE_DURATION,
      tags: [`pokemon-${id}`],
    },
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => 'Failed to fetch Pokémon detail');
    throw new Error(errorText || 'Failed to fetch Pokémon detail');
  }

  return response.json();
}

export async function getPokemonDetail(props: Readonly<{ id: string }>): Promise<PokemonDetail> {
  const { id } = props;
  const cookieStore = await cookies();
  const tokens = cookieStore.getAll();
  const token = tokens.find((token) => token.name === 'auth-token');

  if (!token) { 
    throw new Error('Unauthorized - No authentication token');
  }

  // Use unstable_cache for server-side caching
  return unstable_cache(
    async () => fetchPokemonDetail(id, token.value),
    [`pokemon-detail-${id}`],
    {
      revalidate: CACHE_DURATION,
      tags: [`pokemon-${id}`],
    }
  )();
}

