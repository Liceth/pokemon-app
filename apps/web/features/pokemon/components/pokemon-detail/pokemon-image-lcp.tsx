import Image from 'next/image';
import { PokemonSilloute } from '../../icon/pokemon-silloute';

interface PokemonImageLCPProps {
  image?: string;
  name?: string;
}

/**
 * Server component that renders the LCP image in the initial HTML
 */
export function PokemonImageLCP({ image, name }: Readonly<PokemonImageLCPProps>) {
  if (!image) {
    return <PokemonSilloute size={200} />;
  }

  return (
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
  );
}

