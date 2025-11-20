import { WeightIcon, StraightenIcon, Typography } from '@pokemon-app/ui';
import { formatWeight, formatHeight } from '../../utils/get-format';
import { WEIGHT_LABEL, HEIGHT_LABEL, MOVES_LABEL, ABOUT_SECTION_TITLE } from '../../constants/constants';
import type { PokemonDetail } from '@pokemon-app/api';

interface PokemonAboutSectionProps {
  pokemon: PokemonDetail;
  sectionTitleColor: string;
}

export function PokemonAboutSection({
  pokemon,
  sectionTitleColor,
}: Readonly<PokemonAboutSectionProps>) {
  return (
    <div className="mb-6">
      <Typography
        variant="subtitle1"
        className="text-center mb-4"
        style={{ color: sectionTitleColor }}
      >
        {ABOUT_SECTION_TITLE}
      </Typography>

      <div className="grid grid-cols-3 gap-4">
        {/* Weight */}
        <div className="flex flex-col items-center justify-between gap-2">
          <div className="flex flex-row gap-2">
            <WeightIcon size={16} />
            <Typography variant="body3" as="span" className="text-gray-dark">
              {formatWeight(pokemon.weight)}
            </Typography>
          </div>
          <Typography variant="caption" className="text-gray-medium">
            {WEIGHT_LABEL}
          </Typography>
        </div>

        {/* Height */}
        <div className="flex flex-col items-center justify-between gap-2 border-l border-r border-gray-light">
          <div className="flex flex-row gap-2">
            <StraightenIcon size={16} className="rotate-90 transform" />
            <Typography variant="body3" as="span" className="mb-1 text-gray-dark">
              {formatHeight(pokemon.height)}
            </Typography>
          </div>
          <Typography variant="caption" className="text-gray-medium">
            {HEIGHT_LABEL}
          </Typography>
        </div>

        {/* Abilities */}
        <div className="flex flex-col items-center justify-between gap-2">
          <div className="flex flex-col items-left">
            {pokemon.abilities && pokemon.abilities.length > 0 && (
              <>
                <Typography variant="body3" className="capitalize text-gray-dark">
                  {pokemon.abilities[0]?.name}
                </Typography>
                {pokemon.abilities.length > 1 && (
                  <Typography variant="body3" className="capitalize text-gray-dark">
                    {pokemon.abilities[1]?.name}
                  </Typography>
                )}
              </>
            )}
          </div>
          <Typography variant="caption" className="text-gray-medium">
            {MOVES_LABEL}
          </Typography>
        </div>
      </div>
    </div>
  );
}

