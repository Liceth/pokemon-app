'use client';

import { lazy, Suspense, memo } from 'react';
import { PokemonCard } from '../pokemon-card/pokemon-card';
import { PokemonPagination } from '../pokemon-pagination/pokemon-pagination';
import { usePokemonList } from '../../hooks/use-pokemon-list';
import type { PokemonListResponse } from '@pokemon-app/api';
import { LoadingSpinner } from '@/core/components/loading-spinner';
import { customTwMerge, PokeballIcon, Typography } from '@pokemon-app/ui';
import { LOADING_MESSAGE, NO_POKEMON_FOUND_MESSAGE, POKEDEX_TITLE } from '../../constants/constants';

const PokemonSearch = lazy(() => 
  import('../pokemon-search/pokemon-search').then(module => ({ default: module.PokemonSearch }))
);

interface PokemonListProps {
  initialData?: Readonly<PokemonListResponse>;
}

// React.memo helps prevent re-renders when parent re-renders but props don't change
// Since parent is a server component, this is mainly for future-proofing
export const PokemonList = memo(function PokemonList({ initialData }: Readonly<PokemonListProps>) {
  const { pokemon, totalPages, isLoading } = usePokemonList(initialData);

  if (isLoading && !initialData && pokemon.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner width={24} height={24} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary py-4">
      <div className="mx-auto px-1">
        <div className="mb-2">
          <div className="flex items-center gap-4">
            <PokeballIcon size={24} color="white" />
            <Typography variant="headline" className="text-white" data-testid="pokedex-title">{POKEDEX_TITLE}</Typography>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between mb-6">
          <Suspense fallback={<div className="w-full max-w-md h-10 bg-gray-light animate-pulse rounded" />}>
            <PokemonSearch />
          </Suspense>
        </div>

        {pokemon.length === 0 && !isLoading ? (
          <div className="flex items-center justify-center py-12">
            <Typography variant="body1" className={customTwMerge('text-gray-white')}>{NO_POKEMON_FOUND_MESSAGE}</Typography>
          </div>
        ) : (
          <div className="flex flex-col gap-4 bg-white rounded-lg shadow-drop-2dp px-3 py-6 relative">
            {/* Loading overlay only shows when searching with no results yet */}
            {isLoading && pokemon.length === 0 && (
              <div className="absolute inset-0 bg-white bg-opacity-90 flex items-center justify-center z-10 rounded-lg">
                <div className="flex flex-col items-center gap-2">
                  <LoadingSpinner width={24} height={24} />
                  <Typography variant="body3" className="text-gray-medium">{LOADING_MESSAGE}</Typography>
                </div>
              </div>
            )}
            <div className="grid grid-cols-3 md:grid-cols-6 lg:grid-cols-9 xl:grid-cols-12 gap-2">
              {pokemon.map((p) => (
                <PokemonCard key={p.id} pokemon={p} />
              ))}
            </div>
            <PokemonPagination totalPages={totalPages} />
          </div>
        )}
      </div>
    </div>
  );
});

