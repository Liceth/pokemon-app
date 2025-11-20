import { PokemonDetail } from '@/features/pokemon/components/pokemon-detail/pokemon-detail';
import { PokemonImageLCP } from '@/features/pokemon/components/pokemon-detail/pokemon-image-lcp';
import { getPokemonDetail } from '@/features/pokemon/api/get-pokemon-detail';
import { notFound, redirect } from 'next/navigation';
import { cookies } from 'next/headers';
import type { Metadata } from 'next';
import { PreloadImageServer } from '@/core/components/preload-image-server';

// Enable ISR - revalidate every 24 hours (86400 seconds)
// Individual Pokemon data is static reference data that never changes
export const revalidate = 86400;

interface PokemonDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PokemonDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  
  try {
    const pokemon = await getPokemonDetail({ id });
    
    // Build metadata with preload link for LCP image
    const metadata: Metadata = {
      title: `${pokemon.name} - Pokémon Details`,
      description: `Learn about ${pokemon.name}: abilities, moves, and stats`,
      openGraph: {
        images: pokemon.image ? [pokemon.image] : ['https://via.placeholder.com/150'],
      },
    };

    // Add preload link via other metadata (Next.js will handle it)
    if (pokemon.image) {
      metadata.other = {
        'link': `<${pokemon.image}>; rel=preload; as=image; fetchpriority=high`,
      };
    }

    return metadata;
  } catch {
    return {
      title: 'Pokémon Not Found',
    };
  }
}

export default async function PokemonDetailPage({
  params,
}: PokemonDetailPageProps) {
  const { id } = await params;

  try {
    const pokemon = await getPokemonDetail({ id });
    return (
      <>
        {pokemon.image && <PreloadImageServer src={pokemon.image} priority />}
        <PokemonDetail 
          id={id} 
          initialData={pokemon} 
          lcpImage={<PokemonImageLCP image={pokemon.image} name={pokemon.name} />} 
        />
      </>
    );
  } catch (error) {
    // Check if error is 404 and redirect accordingly
    const errorMessage = error instanceof Error ? error.message : '';
    if (errorMessage.includes('404') || errorMessage.includes('not found')) {
      const cookieStore = await cookies();
      const token = cookieStore.get('auth-token');
      
      if (token) {
        redirect('/');
      } else {
        redirect('/login');
      }
    }
    notFound();
  }
}

