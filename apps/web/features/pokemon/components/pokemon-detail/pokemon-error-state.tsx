import Link from 'next/link';
import { ArrowBackIcon, Typography } from '@pokemon-app/ui';
import { PokemonSilloute } from '../../icon/pokemon-silloute';
import { FAILED_TO_LOAD_POKEMON_MESSAGE, BACK_TO_POKEMON_LIST_MESSAGE } from '../../constants/constants';

export function PokemonErrorState() {
  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="text-center gap-2">
        <Typography variant="headline" className="text-gray-dark mb-4">
          {FAILED_TO_LOAD_POKEMON_MESSAGE}
        </Typography>
        <PokemonSilloute size={200} />
        <Link
          href="/"
          className="flex items-center gap-2 justify-center border border-gray-light rounded-full px-4 py-2"
        >
          <ArrowBackIcon size={24} color="medium" />
          <Typography variant="body2" className="text-gray-dark">
            {BACK_TO_POKEMON_LIST_MESSAGE}
          </Typography>
        </Link>
      </div>
    </div>
  );
}

