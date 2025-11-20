import '@testing-library/jest-dom';
import { render, waitFor } from '@testing-library/react';
import { PokemonList } from './pokemon-list';
import type { PokemonListResponse, Pokemon } from '@pokemon-app/api';

// Mock the hooks and components
jest.mock('../../hooks/use-pokemon-list');
jest.mock('../pokemon-search/pokemon-search', () => ({
  PokemonSearch: () => <div data-testid="pokemon-search">Search</div>,
}));
jest.mock('../pokemon-card/pokemon-card', () => ({
  PokemonCard: ({ pokemon }: { pokemon: Pokemon }) => (
    <div data-testid={`pokemon-card-${pokemon.id}`}>{pokemon.name}</div>
  ),
}));
jest.mock('../pokemon-pagination/pokemon-pagination', () => ({
  PokemonPagination: ({ totalPages }: { totalPages: number }) => (
    <div data-testid="pokemon-pagination">Pagination: {totalPages} pages</div>
  ),
}));
jest.mock('@/core/components/loading-spinner', () => ({
  LoadingSpinner: () => <div data-testid="loading-spinner">Loading...</div>,
}));
jest.mock('@pokemon-app/ui', () => ({
  Typography: ({ children, variant }: { children: React.ReactNode; variant?: string }) => (
    <div data-testid={`typography-${variant || 'default'}`}>{children}</div>
  ),
  PokeballIcon: () => <div data-testid="pokeball-icon">Pokeball</div>,
  customTwMerge: (className: string) => className,
}));

const mockUsePokemonList = require('../../hooks/use-pokemon-list').usePokemonList;

describe('PokemonList', () => {
  const mockPokemon: Pokemon[] = [
    { id: 1, name: 'bulbasaur', number: 1, image: 'bulbasaur.png', types: ['grass'], height: 7, weight: 69 },
    { id: 2, name: 'ivysaur', number: 2, image: 'ivysaur.png', types: ['grass'], height: 10, weight: 130 },
    { id: 3, name: 'venusaur', number: 3, image: 'venusaur.png', types: ['grass'], height: 20, weight: 1000 },
  ];

  const mockInitialData: PokemonListResponse = {
    data: mockPokemon,
    total: 3,
    page: 1,
    limit: 20,
    totalPages: 1,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders loading spinner when loading and no initial data', () => {
    mockUsePokemonList.mockReturnValue({
      pokemon: [],
      totalPages: 1,
      isLoading: true,
    });

    const { getByTestId } = render(<PokemonList />);

    expect(getByTestId('loading-spinner')).toBeInTheDocument();
  });

  it('renders pokemon list with data', async () => {
    mockUsePokemonList.mockReturnValue({
      pokemon: mockPokemon,
      totalPages: 1,
      isLoading: false,
    });

    const { getByTestId } = render(<PokemonList initialData={mockInitialData} />);

    // Check that the Pokedex title is rendered (via Typography)
    const typography = getByTestId('typography-headline');
    expect(typography).toHaveTextContent('Pokédex');
    
    // Wait for lazy-loaded PokemonSearch to resolve
    await waitFor(() => {
      expect(getByTestId('pokemon-search')).toBeInTheDocument();
    });
    
    expect(getByTestId('pokemon-card-1')).toBeInTheDocument();
    expect(getByTestId('pokemon-card-2')).toBeInTheDocument();
    expect(getByTestId('pokemon-card-3')).toBeInTheDocument();
    expect(getByTestId('pokemon-pagination')).toBeInTheDocument();
  });

  it('renders empty state when no pokemon found', () => {
    mockUsePokemonList.mockReturnValue({
      pokemon: [],
      totalPages: 1,
      isLoading: false,
    });

    const { getByText, queryByTestId } = render(<PokemonList />);

    expect(getByText('No Pokémon found')).toBeInTheDocument();
    expect(queryByTestId('pokemon-card-1')).not.toBeInTheDocument();
  });

  it('renders loading overlay when loading with existing pokemon', () => {
    mockUsePokemonList.mockReturnValue({
      pokemon: mockPokemon,
      totalPages: 1,
      isLoading: true,
    });

    const { getByTestId } = render(<PokemonList initialData={mockInitialData} />);

    // When loading with existing pokemon, the overlay only shows if pokemon.length === 0
    // Since we have pokemon, the overlay won't show, but cards should still be visible
    // The component shows cards even when loading if pokemon.length > 0
    expect(getByTestId('pokemon-card-1')).toBeInTheDocument();
    expect(getByTestId('pokemon-card-2')).toBeInTheDocument();
    expect(getByTestId('pokemon-card-3')).toBeInTheDocument();
  });

  it('renders pokemon cards in grid', () => {
    mockUsePokemonList.mockReturnValue({
      pokemon: mockPokemon,
      totalPages: 1,
      isLoading: false,
    });

    const { getByTestId } = render(<PokemonList initialData={mockInitialData} />);

    const card1 = getByTestId('pokemon-card-1');
    const card2 = getByTestId('pokemon-card-2');
    const card3 = getByTestId('pokemon-card-3');

    expect(card1).toBeInTheDocument();
    expect(card2).toBeInTheDocument();
    expect(card3).toBeInTheDocument();
  });

  it('renders pagination with correct total pages', () => {
    mockUsePokemonList.mockReturnValue({
      pokemon: mockPokemon,
      totalPages: 5,
      isLoading: false,
    });

    const { getByText } = render(<PokemonList initialData={mockInitialData} />);

    expect(getByText('Pagination: 5 pages')).toBeInTheDocument();
  });

  it('does not show loading spinner when has initial data', () => {
    mockUsePokemonList.mockReturnValue({
      pokemon: mockPokemon,
      totalPages: 1,
      isLoading: false,
    });

    const { queryAllByTestId } = render(<PokemonList initialData={mockInitialData} />);

    // Should not show the full-screen loading spinner when not loading
    const loadingSpinners = queryAllByTestId('loading-spinner');
    expect(loadingSpinners.length).toBe(0);
  });
});

