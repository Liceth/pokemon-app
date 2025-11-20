'use client';

import { memo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import type { Pokemon } from '@pokemon-app/api';
import { Card, Typography } from '@pokemon-app/ui';
import { PokemonSilloute } from '../../icon/pokemon-silloute';

interface PokemonCardProps {
  pokemon: Readonly<Pokemon>;
}

export const PokemonCard = memo(function PokemonCard({ pokemon }: Readonly<PokemonCardProps>) {
  const { id, name, number, image } = pokemon;
  
  return (
    <Link
      href={`/pokemon/${id}`}
      prefetch={true}
      className="block"
    >
      <Card
        shadow="drop-2dp"
        hoverShadow="drop-6dp"
        backgroundColor="white"
        rounded="lg"
        enableHover={true}
        className="flex flex-col w-[104px] h-[108px] overflow-hidden"
        data-testid={`pokemon-card-${id}`}
      >
        <div className="flex justify-end px-2 pt-1 relative z-10">
          <Typography variant="caption" className="text-gray-medium">
            #{String(number).padStart(3, '0')}
          </Typography>
        </div>

        <div className="flex items-center justify-center relative z-10">
          {image ? (
            <Image
              src={image}
              alt={name || 'Pokemon Image'}
              width={72}
              height={72}
              className="object-contain"
              loading="lazy"
            />
          ) : (
            <PokemonSilloute size={72} />
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 px-2 py-1.5 flex items-end justify-center rounded-md bg-gray-background h-16 pb-2">
          <Typography
            variant="body3"
            className="capitalize text-center truncate w-full text-gray-dark"
          >
            {name}
          </Typography>
        </div>
      </Card>
    </Link>
  );
});

