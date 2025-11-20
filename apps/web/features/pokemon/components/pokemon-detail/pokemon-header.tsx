import Link from 'next/link';
import { ArrowBackIcon, Typography } from '@pokemon-app/ui';

interface PokemonHeaderProps {
  name?: string;
  number?: number;
  backgroundColor: string;
}

export function PokemonHeader({ name, number, backgroundColor }: Readonly<PokemonHeaderProps>) {
  return (
    <div 
      className="flex items-center justify-between px-4 py-3 max-w-screen-sm mx-auto"
      style={{ backgroundColor }}
    >
      <div className="flex items-center gap-2">
        <Link href="/" className="flex items-center" aria-label="Back to Pokemon List">
          <ArrowBackIcon size={24} color="white" aria-label="Back to Pokemon List" />
        </Link>
        <Typography variant="headline" className="text-white capitalize">
          {name}
        </Typography>
      </div>
      <Typography variant="subtitle2" as="h2" className="text-white">
        #{String(number).padStart(3, '0')}
      </Typography>
    </div>
  );
}

