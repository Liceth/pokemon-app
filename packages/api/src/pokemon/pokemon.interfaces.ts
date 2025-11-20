export interface Pokemon {
  id: number;
  name: string;
  number: number;
  image: string;
  types: string[];
  height?: number;
  weight?: number;
}

export interface Ability {
  name: string;
  description: string;
  isHidden: boolean;
}

export interface Move {
  name: string;
  type: string;
  power?: number;
  accuracy?: number;
  pp?: number;
}

export interface Form {
  name: string;
  image: string;
}

export interface PokemonDetail extends Pokemon {
  abilities: Ability[];
  moves: Move[];
  forms: Form[];
  stats: {
    hp: number;
    attack: number;
    defense: number;
    specialAttack: number;
    specialDefense: number;
    speed: number;
  };
}

export interface GetPokemonListDto {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: 'name' | 'number';
  sortOrder?: 'asc' | 'desc';
}

export interface PokemonListResponse {
  data: Pokemon[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface LoginDto {
  username: string;
  password: string;
}

export interface User {
  username: string;
  id?: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

