import { TypeBadge, PokemonType } from '@pokemon-app/ui';

interface PokemonTypeBadgesProps {
  types?: readonly string[];
}

export function PokemonTypeBadges({ types }: Readonly<PokemonTypeBadgesProps>) {
  if (!types || types.length === 0) {
    return null;
  }

  return (
    <div className="flex justify-center gap-2 mb-6">
      {types.map((type) => (
        <TypeBadge key={type} type={type as PokemonType} size="sm" />
      ))}
    </div>
  );
}

