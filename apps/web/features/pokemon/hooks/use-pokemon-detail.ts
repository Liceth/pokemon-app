'use client';

import useSWR from 'swr';
import type { PokemonDetail } from '@pokemon-app/api';
import { redirectOn404 } from '@/core/utils/redirect-on-error';

const fetcher = async (url: string): Promise<PokemonDetail> => {
  const response = await fetch(url);
  if (!response.ok) {
    // Redirect on 404: to home if logged in, to login if not
    if (response.status === 404) {
      redirectOn404();
      throw new Error('Redirecting...');
    }
    throw new Error('Failed to fetch Pokémon detail');
  }
  return response.json();
};

export function usePokemonDetail(id: string, initialData?: PokemonDetail) {
  const { data, error, isLoading } = useSWR(
    id ? ['pokemon-detail', id] : null,
    () => fetcher(`/api/pokemon/${id}`),
    {
      fallbackData: initialData,
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      // Don't revalidate immediately if we have initialData
      revalidateIfStale: !initialData,
      // Don't revalidate on mount if we have initialData
      revalidateOnMount: !initialData,
      dedupingInterval: 300000, // Dedupe requests within 5 minutes (detail data changes rarely)
      keepPreviousData: true, // Keep previous data while loading new data
    }
  );

  return {
    pokemon: data,
    isLoading,
    error,
  };
}

