'use client';

import { useMemo, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { usePokemonDetail } from '../../hooks/use-pokemon-detail';
import { getPokemonTypeColor, PokemonType } from '@pokemon-app/ui';
import { PokemonHeader } from './pokemon-header';
import { PokemonImageSection } from './pokemon-image-section';
import { PokemonImageNavigation } from './pokemon-image-navigation';
import { PokemonTypeBadges } from './pokemon-type-badges';
import { PokemonAboutSection } from './pokemon-about-section';
import { PokemonDescription } from './pokemon-description';
import { PokemonStatsSection } from './pokemon-stats-section';
import { PokemonLoadingState } from './pokemon-loading-state';
import { PokemonErrorState } from './pokemon-error-state';

interface PokemonDetailProps {
  id: string;
  initialData?: Readonly<import('@pokemon-app/api').PokemonDetail>;
  lcpImage?: React.ReactNode; 
}

export function PokemonDetail({ id, initialData, lcpImage }: Readonly<PokemonDetailProps>) {
  const router = useRouter();
  const { pokemon, isLoading, error } = usePokemonDetail(id, initialData);
  const { name, number, image, types } = pokemon || {};

  const currentId = Number.parseInt(id, 10);
  const previousId = currentId > 1 ? currentId - 1 : null;
  const nextId = currentId + 1;

  // Memoize pokemonTypeColor - used in multiple child components
  const pokemonTypeColor = useMemo(
    () => getPokemonTypeColor(types?.[0] as PokemonType),
    [types]
  );

  // Memoize event handlers to prevent unnecessary re-renders
  const handlePrevious = useCallback(() => {
    if (previousId) {
      router.push(`/pokemon/${previousId}`);
    }
  }, [previousId, router]);

  const handleNext = useCallback(() => {
    router.push(`/pokemon/${nextId}`);
  }, [nextId, router]);

  if (isLoading) {
    return <PokemonLoadingState />;
  }

  if (error || !pokemon) {
    return <PokemonErrorState />;
  }

  return (
    <div className="min-h-screen" style={{ backgroundColor: pokemonTypeColor }}>
      <PokemonHeader
        name={name}
        number={number}
        backgroundColor={pokemonTypeColor}
      />

      <PokemonImageSection backgroundColor={pokemonTypeColor}>
        <PokemonImageNavigation
          onPrevious={handlePrevious}
          onNext={handleNext}
          hasPrevious={!!previousId}
          hasNext={!!nextId}
          image={image}
          name={name}
          lcpImage={lcpImage}
        />
      </PokemonImageSection>

      <div className="flex items-center justify-center mx-auto">
        <div className="relative -mt-14 rounded-lg z-20 px-5 pt-14 pb-5 inner-shadow-2dp bg-white mx-1 w-full max-w-screen-sm">
          <PokemonTypeBadges types={types} />

          <PokemonAboutSection
            pokemon={pokemon}
            sectionTitleColor={pokemonTypeColor}
          />

          <PokemonDescription pokemon={pokemon} />

          <PokemonStatsSection
            pokemon={pokemon}
            sectionTitleColor={pokemonTypeColor}
          />
        </div>
      </div>
    </div>
  );
}

