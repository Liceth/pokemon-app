'use client';

import { useState, useEffect } from 'react';
import { useShallow } from 'zustand/react/shallow';
import { usePokemonStore } from '../../store/pokemon-store';
import { Search } from '@/core/components/search';
import { Filter } from '@/core/components/filter';

export function PokemonSearch() {
  const { searchQuery, setSearchQuery, isLoading, pokemonList } = usePokemonStore(
    useShallow((state) => ({
      searchQuery: state.searchQuery,
      setSearchQuery: state.setSearchQuery,
      isLoading: state.isLoading,
      pokemonList: state.pokemonList,
    }))
  );
  const [localQuery, setLocalQuery] = useState(searchQuery);
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    setIsSearching(true);
    const timer = setTimeout(() => {
      setSearchQuery(localQuery);
      // Reset searching state after a short delay to show loading indicator
      setTimeout(() => setIsSearching(false), 100);
    }, 300);
    return () => clearTimeout(timer);
  }, [localQuery, setSearchQuery]);

  // Show loading spinner only when searching and we don't have results yet
  // If there are already results, don't show the spinner (keep results visible)
  const hasResults = pokemonList.length > 0;
  const showLoading = (isSearching || (isLoading && localQuery !== searchQuery)) && !hasResults;

  return (
    <div className="w-full max-w-md flex items-center gap-4" data-testid="pokemon-search">
      <div className="relative flex-1">
        <Search value={localQuery} onChange={setLocalQuery} placeholder="Search" />
        {showLoading && (
          <div className="absolute right-12 top-1/2 transform -translate-y-1/2">
            <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>
      <Filter />
    </div>
  );
}

