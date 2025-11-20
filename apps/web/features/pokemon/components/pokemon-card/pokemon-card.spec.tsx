import '@testing-library/jest-dom';
import { render } from '@testing-library/react';
import { PokemonCard } from './pokemon-card';
import type { Pokemon } from '@pokemon-app/api';

// Mock Next.js components
jest.mock('next/link', () => {
  return ({ children, href, ...props }: { children: React.ReactNode; href: string; [key: string]: unknown }) => (
    <a href={href} {...props}>
      {children}
    </a>
  );
});

jest.mock('next/image', () => {
  return ({ src, alt, ...props }: { src: string; alt: string; [key: string]: unknown }) => (
    <img src={src} alt={alt} {...props} />
  );
});

// Mock UI components
jest.mock('@pokemon-app/ui', () => ({
  Card: ({ children, ...props }: { children: React.ReactNode; [key: string]: unknown }) => (
    <div data-testid="card" {...props}>
      {children}
    </div>
  ),
  Typography: ({ children, variant }: { children: React.ReactNode; variant?: string }) => (
    <span data-testid={`typography-${variant || 'default'}`}>{children}</span>
  ),
}));

// Mock PokemonSilloute
jest.mock('../../icon/pokemon-silloute', () => ({
  PokemonSilloute: ({ size }: { size: number }) => (
    <div data-testid="pokemon-silloute" data-size={size}>
      Silloute
    </div>
  ),
}));

describe('PokemonCard', () => {
  const mockPokemonWithImage: Pokemon = {
    id: 1,
    name: 'bulbasaur',
    number: 1,
    image: 'https://example.com/bulbasaur.png',
    types: ['grass'],
    height: 7,
    weight: 69,
  };

  const mockPokemonWithoutImage: Pokemon = {
    id: 2,
    name: 'ivysaur',
    number: 25,
    image: '',
    types: ['grass'],
    height: 10,
    weight: 130,
  };

  it('renders pokemon card with image', () => {
    const { getByTestId, getByAltText } = render(<PokemonCard pokemon={mockPokemonWithImage} />);

    expect(getByTestId('pokemon-card-1')).toBeInTheDocument();
    expect(getByAltText('bulbasaur')).toBeInTheDocument();
    expect(getByAltText('bulbasaur')).toHaveAttribute('src', 'https://example.com/bulbasaur.png');
  });

  it('renders pokemon card without image (shows silloute)', () => {
    const { getByTestId, queryByAltText } = render(<PokemonCard pokemon={mockPokemonWithoutImage} />);

    expect(getByTestId('pokemon-card-2')).toBeInTheDocument();
    expect(getByTestId('pokemon-silloute')).toBeInTheDocument();
    expect(getByTestId('pokemon-silloute')).toHaveAttribute('data-size', '72');
    expect(queryByAltText('ivysaur')).not.toBeInTheDocument();
  });

  it('renders pokemon number with correct formatting', () => {
    const { getByTestId } = render(<PokemonCard pokemon={mockPokemonWithImage} />);

    const numberTypography = getByTestId('typography-caption');
    expect(numberTypography).toHaveTextContent('#001');
  });

  it('renders pokemon number with padding for multi-digit numbers', () => {
    const pokemonWithLargeNumber: Pokemon = {
      ...mockPokemonWithImage,
      number: 25,
    };

    const { getByTestId } = render(<PokemonCard pokemon={pokemonWithLargeNumber} />);

    const numberTypography = getByTestId('typography-caption');
    expect(numberTypography).toHaveTextContent('#025');
  });

  it('renders pokemon name', () => {
    const { getByTestId } = render(<PokemonCard pokemon={mockPokemonWithImage} />);

    const nameTypography = getByTestId('typography-body3');
    expect(nameTypography).toHaveTextContent('bulbasaur');
  });

  it('renders Link with correct href', () => {
    const { container } = render(<PokemonCard pokemon={mockPokemonWithImage} />);

    const link = container.querySelector('a');
    expect(link).toHaveAttribute('href', '/pokemon/1');
  });

  it('renders Card with correct props', () => {
    const { getByTestId, container } = render(<PokemonCard pokemon={mockPokemonWithImage} />);

    const card = getByTestId('pokemon-card-1');
    // Check Card props are passed (they appear as attributes in the rendered HTML)
    expect(card).toHaveAttribute('shadow', 'drop-2dp');
    expect(card).toHaveAttribute('hovershadow', 'drop-6dp');
    expect(card).toHaveAttribute('backgroundcolor', 'white');
    expect(card).toHaveAttribute('rounded', 'lg');
  });

  it('renders all required elements', () => {
    const { getByTestId } = render(<PokemonCard pokemon={mockPokemonWithImage} />);

    expect(getByTestId('pokemon-card-1')).toBeInTheDocument();
    expect(getByTestId('typography-caption')).toBeInTheDocument();
    expect(getByTestId('typography-body3')).toBeInTheDocument();
  });
});

