import React from 'react';
import { cn } from '../../utils/cn';
import type { PokemonType } from '../../styles/colors';
import { Typography } from '../typography/typography';

export interface TypeBadgeProps {
  type: PokemonType;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const typeClassMap: Record<PokemonType, string> = {
  bug: 'bg-pokemon-bug',
  dark: 'bg-pokemon-dark',
  dragon: 'bg-pokemon-dragon',
  electric: 'bg-pokemon-electric',
  fairy: 'bg-pokemon-fairy',
  fighting: 'bg-pokemon-fighting',
  fire: 'bg-pokemon-fire',
  flying: 'bg-pokemon-flying',
  ghost: 'bg-pokemon-ghost',
  normal: 'bg-pokemon-normal',
  grass: 'bg-pokemon-grass',
  ground: 'bg-pokemon-ground',
  ice: 'bg-pokemon-ice',
  poison: 'bg-pokemon-poison',
  psychic: 'bg-pokemon-psychic',
  rock: 'bg-pokemon-rock',
  steel: 'bg-pokemon-steel',
  water: 'bg-pokemon-water',
};

export const TypeBadge: React.FC<TypeBadgeProps> = ({
  type,
  className,
  size = 'md',
}) => {
  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  return (
    <Typography
      variant="subtitle3"
      as="span"
      className={cn(
        'inline-flex items-center rounded-full font-medium text-white capitalize',
        typeClassMap[type],
        sizeStyles[size],
        className
      )}
    >
      {type}
    </Typography>
  );
};

