export const colors = {
  identity: {
    primary: '#DC0A2D',
  },
  pokemonType: {
    bug: '#A7B723',
    dark: '#75574C',
    dragon: '#7037FF',
    electric: '#F9CF30',
    fairy: '#E69EAC',
    fighting: '#C12239',
    fire: '#F57D31',
    flying: '#A891EC',
    ghost: '#70559B',
    normal: '#AAA67F',
    grass: '#74CB48',
    ground: '#DEC16B',
    ice: '#9AD6DF',
    poison: '#A43E9E',
    psychic: '#FB5584',
    rock: '#B69E31',
    steel: '#B7B9D0',
    water: '#6493EB',
  },
  grayscale: {
    dark: '#212121',
    medium: '#666666',
    light: '#E0E0E0',
    background: '#EFEFEF',
    white: '#FFFFFF',
  },
} as const;

export type PokemonType =
  | 'bug'
  | 'dark'
  | 'dragon'
  | 'electric'
  | 'fairy'
  | 'fighting'
  | 'fire'
  | 'flying'
  | 'ghost'
  | 'normal'
  | 'grass'
  | 'ground'
  | 'ice'
  | 'poison'
  | 'psychic'
  | 'rock'
  | 'steel'
  | 'water';

export type GrayscaleColor = 'dark' | 'medium' | 'light' | 'background' | 'white';
export type PokemonTypeColor = keyof typeof colors.pokemonType;

/**
 * Helper function to get Pokemon type color
 */
export function getPokemonTypeColor(type: PokemonType): string {
  return colors.pokemonType[type];
}

/**
 * Helper function to get grayscale color
 */
export function getGrayscaleColor(color: GrayscaleColor): string {
  return colors.grayscale[color];
}

