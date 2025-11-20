import { getPokemonList } from '@/features/pokemon/api/get-pokemon-list';
import { PokemonList } from '@/features/pokemon/components/pokemon-list/pokemon-list';

// Enable ISR - revalidate every 1 hour (3600 seconds)
// Pokemon list is static reference data, so longer cache is efficient
export const revalidate = 3600;

export default async function HomePage() {
  const initialData = await getPokemonList({ page: 1, limit: 20 });

  return <PokemonList initialData={initialData} />;
}

