import Image from 'next/image';
import { ChevronLeftIcon, ChevronRightIcon, cn } from '@pokemon-app/ui';
import { PokemonSilloute } from '../../icon/pokemon-silloute';

interface PokemonImageNavigationProps {
  onPrevious: () => void;
  onNext: () => void;
  hasPrevious: boolean;
  hasNext: boolean;
  image?: string;
  name?: string;
  lcpImage?: React.ReactNode;
}

export function PokemonImageNavigation({
  onPrevious,
  onNext,
  hasPrevious,
  hasNext,
  image,
  name,
  lcpImage,
}: Readonly<PokemonImageNavigationProps>) {
  return (
    <>
      <button
        className={cn('z-10', !hasPrevious && 'opacity-50 cursor-not-allowed')}
        onClick={onPrevious}
        disabled={!hasPrevious}
        aria-label="Previous Pokemon"
      >
        <ChevronLeftIcon size={24} color="white" />
      </button>

      {/* Use server-rendered LCP image if provided, otherwise fallback to client-side */}
      {lcpImage || (image ? (
        <Image
          src={image}
          alt={name || 'Pokemon Image'}
          width={200}
          height={200}
          sizes="(max-width: 768px) 200px, 200px"
          className="relative z-30"
          priority
          fetchPriority="high"
        />
      ) : (
        <PokemonSilloute size={200} />
      ))}

      <button
        className="z-10"
        onClick={onNext}
        disabled={!hasNext}
        aria-label="Next Pokemon"
      >
        <ChevronRightIcon size={24} color="white" />
      </button>
    </>
  );
}

