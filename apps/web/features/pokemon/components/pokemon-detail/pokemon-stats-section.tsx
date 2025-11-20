import { useMemo } from 'react';
import { Typography } from '@pokemon-app/ui';
import { ProgressBar } from '@/core/components/progress-bar';
import { getStatAbbreviation } from '../../utils/get-stat-abbreviation';
import { BASE_STATS_SECTION_TITLE } from '../../constants/constants';
import type { PokemonDetail } from '@pokemon-app/api';

interface PokemonStatsSectionProps {
  pokemon: PokemonDetail;
  sectionTitleColor: string;
}

const MAX_STAT_VALUE = 255;

export function PokemonStatsSection({
  pokemon,
  sectionTitleColor,
}: Readonly<PokemonStatsSectionProps>) {
  const statsEntries = useMemo(
    () => (pokemon.stats ? Object.entries(pokemon.stats) : []),
    [pokemon.stats]
  );

  if (!pokemon.stats || statsEntries.length === 0) {
    return null;
  }

  return (
    <div>
      <Typography
        variant="subtitle1"
        className="text-center mb-4 capitalize"
        style={{ color: sectionTitleColor }}
      >
        {BASE_STATS_SECTION_TITLE}
      </Typography>

      <div>
        {statsEntries.map(([stat, value]) => (
          <div key={stat} className="grid grid-cols-[48px_23px_1fr] items-center gap-4">
            <div className="col-span-1 border-r border-gray-light pr-2">
              <Typography
                variant="subtitle3"
                as="span"
                className="uppercase"
                style={{ color: sectionTitleColor }}
              >
                {getStatAbbreviation(stat)}
              </Typography>
            </div>
            <div className="col-span-1">
              <Typography variant="body3" as="span" className="text-gray-dark">
                {String(value).padStart(3, '0')}
              </Typography>
            </div>
            <div className="col-span-1">
              <ProgressBar
                value={value}
                max={MAX_STAT_VALUE}
                trackColor={sectionTitleColor}
                fillColor={sectionTitleColor}
                height={8}
                trackOpacity={0.2}
                fillOpacity={1}
                animated={true}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

