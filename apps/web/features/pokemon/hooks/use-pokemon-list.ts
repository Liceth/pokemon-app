'use client';

import { useEffect, useMemo } from 'react';
import useSWR from 'swr';
import { useShallow } from 'zustand/react/shallow';
import { usePokemonStore } from '../store/pokemon-store';
import type { PokemonListResponse } from '@pokemon-app/api';
import { redirectOn404 } from '@/core/utils/redirect-on-error';

const fetcher = async (url: string): Promise<PokemonListResponse> => {
  const response = await fetch(url);
  if (!response.ok) {
    if (response.status === 404) {
      redirectOn404();
      throw new Error('Redirecting...');
    }
    throw new Error('Failed to fetch Pokémon list');
  }
  return response.json();
};

export function usePokemonList(initialData?: PokemonListResponse) {
  const { 
    searchQuery, 
    sortBy, 
    sortOrder, 
    currentPage, 
    setPokemonList, 
    setLoading 
  } = usePokemonStore(
    useShallow((state) => ({
      searchQuery: state.searchQuery,
      sortBy: state.sortBy,
      sortOrder: state.sortOrder,
      currentPage: state.currentPage,
      setPokemonList: state.setPokemonList,
      setLoading: state.setLoading,
    }))
  );
  

  const limit = 20;
  
  // Memoize searchParams to avoid recreating on every render
  const searchParams = useMemo(() => {
    const params = new URLSearchParams();
    params.set('page', currentPage.toString());
    params.set('limit', limit.toString());
    if (searchQuery) params.set('search', searchQuery);
    if (sortBy) params.set('sortBy', sortBy);
    params.set('sortOrder', sortOrder);
    return params;
  }, [currentPage, searchQuery, sortBy, sortOrder]);

  // Check if we're on the initial page load with initialData
  const isInitialLoad = useMemo(
    () => initialData && currentPage === 1 && !searchQuery && !sortBy,
    [initialData, currentPage, searchQuery, sortBy]
  );

  const { data, error, isLoading, mutate } = useSWR(
    ['pokemon-list', searchQuery, sortBy, sortOrder, currentPage],
    () => fetcher(`/api/pokemon?${searchParams.toString()}`),
    {
      fallbackData: initialData,
      revalidateOnFocus: false,
      revalidateOnReconnect: true,
      revalidateIfStale: !isInitialLoad,
      dedupingInterval: 60000, 
      keepPreviousData: true, 
      // Don't revalidate on mount if we have initialData
      revalidateOnMount: !isInitialLoad,
      onSuccess: (data) => {
        setPokemonList(data.data, data.total, data.totalPages);
      },
    }
  );

  // Update loading state in useEffect to avoid setState during render
  useEffect(() => {
    setLoading(isLoading);
  }, [isLoading, setLoading]);

  return {
    pokemon: data?.data || [],
    total: data?.total || 0,
    totalPages: data?.totalPages || 1,
    isLoading,
    error,
    mutate,
  };
}

