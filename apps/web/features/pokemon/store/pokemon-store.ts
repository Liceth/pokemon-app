import { create } from 'zustand';
import type { Pokemon } from '@pokemon-app/api';

interface PokemonState {
  pokemonList: Pokemon[];
  searchQuery: string;
  sortBy: 'name' | 'number' | null;
  sortOrder: 'asc' | 'desc';
  currentPage: number;
  totalPages: number;
  total: number;
  isLoading: boolean;
  setPokemonList: (pokemon: Pokemon[], total: number, totalPages: number) => void;
  setSearchQuery: (query: string) => void;
  setSortBy: (sort: 'name' | 'number' | null) => void;
  setSortOrder: (order: 'asc' | 'desc') => void;
  setPage: (page: number) => void;
  setLoading: (loading: boolean) => void;
}

export const usePokemonStore = create<PokemonState>((set) => ({
  pokemonList: [],
  searchQuery: '',
  sortBy: null,
  sortOrder: 'asc',
  currentPage: 1,
  totalPages: 1,
  total: 0,
  isLoading: false,

  setPokemonList: (pokemonList, total, totalPages) =>
    set({ pokemonList, total, totalPages }),

  setSearchQuery: (searchQuery) => set({ searchQuery, currentPage: 1, isLoading: true }),

  setSortBy: (sortBy) => set({ sortBy }),

  setSortOrder: (sortOrder) => set({ sortOrder }),

  setPage: (currentPage) => set({ currentPage }),

  setLoading: (isLoading) => set({ isLoading }),
}));

