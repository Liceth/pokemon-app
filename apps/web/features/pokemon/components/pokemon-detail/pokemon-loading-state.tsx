import { Typography } from '@pokemon-app/ui';
import { LoadingSpinner } from '@/core/components/loading-spinner';
import { LOADING_POKEMON_DETAILS_MESSAGE } from '../../constants/constants';

export function PokemonLoadingState() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 min-h-screen">
      <Typography variant="body2" className="text-gray-dark">
        {LOADING_POKEMON_DETAILS_MESSAGE}
      </Typography>
      <div className="w-12 h-12 flex items-center justify-center animate-spin">
        <LoadingSpinner width={24} height={24} />
      </div>
    </div>
  );
}

