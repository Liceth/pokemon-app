import { Typography } from '@pokemon-app/ui';
import { NO_DESCRIPTION_AVAILABLE_MESSAGE } from '../../constants/constants';
import type { PokemonDetail } from '@pokemon-app/api';

interface PokemonDescriptionProps {
  pokemon: PokemonDetail;
}

export function PokemonDescription({ pokemon }: Readonly<PokemonDescriptionProps>) {
  const description =
    pokemon.abilities?.[0]?.description || NO_DESCRIPTION_AVAILABLE_MESSAGE;

  if (!pokemon.abilities || pokemon.abilities.length === 0) {
    return null;
  }

  return (
    <div className="mb-6">
      <Typography variant="body3" className="text-gray-dark text-justify">
        {description}
      </Typography>
    </div>
  );
}

