import { Injectable, NotFoundException } from '@nestjs/common';
import axios from 'axios';
import type {
  Pokemon,
  PokemonDetail,
  PokemonListResponse,
  GetPokemonListDto,
  Ability,
  Move,
  Form,
} from '@pokemon-app/api';

const POKEAPI_BASE_URL = 'https://pokeapi.co/api/v2';

@Injectable()
export class PokemonService {
  private async fetchFromPokeAPI<T>(endpoint: string, retries = 2): Promise<T> {
    try {
      const response = await axios.get<T>(`${POKEAPI_BASE_URL}${endpoint}`, {
        timeout: 10000, 
        validateStatus: (status) => status === 200, 
      });
      return response.data;
    } catch (error) {
      // Retry on server errors (5xx) if retries remaining
      if (retries > 0 && axios.isAxiosError(error) && error.response?.status >= 500) {
        // Wait 1 second before retrying
        await new Promise(resolve => setTimeout(resolve, 1000));
        return this.fetchFromPokeAPI<T>(endpoint, retries - 1);
      }
      if (axios.isAxiosError(error)) {
        if (error.response) {
          const status = error.response.status;
          const message = error.response.data?.message || error.response.statusText;
          
          if (status === 404) {
            throw new NotFoundException(`Pokémon not found: ${endpoint}`);
          } else if (status >= 500) {
            throw new NotFoundException(
              `PokeAPI server error (${status}): ${message || 'Internal server error'}. Please try again later.`
            );
          } else {
            throw new NotFoundException(
              `Failed to fetch Pokémon data: ${message || `HTTP ${status}`}`
            );
          }
        } else if (error.request) {
          throw new NotFoundException(
            `Unable to reach PokeAPI. Please check your connection and try again.`
          );
        } else {
          throw new NotFoundException(
            `Error fetching Pokémon data: ${error.message}`
          );
        }
      }
      // Non-axios error
      throw new NotFoundException(
        `Unexpected error fetching Pokémon data: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
    }
  }

  async getList(dto: GetPokemonListDto): Promise<PokemonListResponse> {
    const limit = dto.limit || 20;
    const offset = ((dto.page || 1) - 1) * limit;

    // Fetch from PokeAPI - get list of all Pokemon
    // According to PokeAPI docs: https://pokeapi.co/docs/v2#resource-listspagination
    // We can fetch up to the total count, but for performance we'll fetch in chunks
    // First, get the total count with a small limit
    const countResponse = await this.fetchFromPokeAPI<{
      count: number;
      results: Array<{ name: string; url: string }>;
    }>(`/pokemon?limit=1&offset=0`);
    
    const totalCount = countResponse.count;
    // Fetch all Pokemon list (PokeAPI supports fetching all at once up to the count)
    const response = await this.fetchFromPokeAPI<{
      count: number;
      results: Array<{ name: string; url: string }>;
    }>(`/pokemon?limit=${totalCount}&offset=0`);

    // Extract Pokemon ID from URL (e.g., "https://pokeapi.co/api/v2/pokemon/1/" -> 1)
    const extractIdFromUrl = (url: string): number => {
      const match = new RegExp(/\/pokemon\/(\d+)\//).exec(url);
      return match ? Number.parseInt(match[1] || '0', 10) : 0;
    };

    // Filter results first if search is provided (before fetching details)
    let filteredResults = response.results;
    if (dto.search) {
      const searchLower = dto.search.toLowerCase();
      filteredResults = response.results.filter(
        (result) =>
          result.name.toLowerCase().includes(searchLower) ||
          extractIdFromUrl(result.url).toString().includes(searchLower)
      );
    }

    // Fetch details for filtered results, handling individual failures gracefully
    const pokemonListPromises = filteredResults.map(async (result) => {
      try {
        // Extract ID from URL or use name as fallback
        const pokemonId = extractIdFromUrl(result.url);
        const identifier = pokemonId > 0 ? pokemonId.toString() : result.name;
        
        const detail = await this.fetchFromPokeAPI<any>(`/pokemon/${identifier}`);
        return this.transformToPokemon(detail);
      } catch (error) {
        // If individual Pokemon fetch fails, return null and filter it out later
        console.warn(`Failed to fetch Pokemon ${result.name}:`, error);
        return null;
      }
    });

    // Wait for all fetches and filter out failures
    const pokemonListResults = await Promise.all(pokemonListPromises);
    let pokemonList = pokemonListResults.filter((p): p is Pokemon => p !== null);

    // Apply sorting
    pokemonList.sort((a, b) => {
      if (dto.sortBy === 'name') {
        return dto.sortOrder === 'asc'
          ? a.name.localeCompare(b.name)
          : b.name.localeCompare(a.name);
      } else {
        return dto.sortOrder === 'asc'
          ? a.number - b.number
          : b.number - a.number;
      }
    });

    const total = pokemonList.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = offset;
    const endIndex = startIndex + limit;
    const paginatedList = pokemonList.slice(startIndex, endIndex);

    return {
      data: paginatedList,
      total,
      page: dto.page || 1,
      limit,
      totalPages,
    };
  }

  async getDetail(id: string): Promise<PokemonDetail> {
    try {
      const detail = await this.fetchFromPokeAPI<any>(`/pokemon/${id}`);
      return this.transformToPokemonDetail(detail);
    } catch (error) {
      throw new NotFoundException(`Pokémon with ID ${id} not found: ${error instanceof Error ? error.message : 'Unknown error'}`, error);
    }
  }

  private transformToPokemon(data: any): Pokemon {
    return {
      id: data.id,
      name: data.name,
      number: data.id,
      image: data.sprites?.other?.['official-artwork']?.front_default ||
        data.sprites?.front_default ||
        '',
      types: data.types?.map((t: any) => t.type.name) || [],
      height: data.height,
      weight: data.weight,
    };
  }

  private async transformToPokemonDetail(data: any): Promise<PokemonDetail> {
    const pokemon = this.transformToPokemon(data);

    const abilities: Ability[] = await Promise.all(
      (data.abilities || []).map(async (ability: any) => {
        try {
          // Extract endpoint from full URL or use as-is if already an endpoint
          let abilityEndpoint = ability.ability.url;
          if (abilityEndpoint.startsWith(POKEAPI_BASE_URL)) {
            abilityEndpoint = abilityEndpoint.replace(POKEAPI_BASE_URL, '');
          } else if (!abilityEndpoint.startsWith('/')) {
            // If it's a relative URL without leading slash, add it
            abilityEndpoint = '/' + abilityEndpoint;
          }
          
          const abilityDetail = await this.fetchFromPokeAPI<any>(abilityEndpoint);
          return {
            name: ability.ability.name,
            description:
              abilityDetail.effect_entries?.find(
                (e: any) => e.language.name === 'en'
              )?.effect || 'No description available',
            isHidden: ability.is_hidden,
          };
        } catch (error) {
              // If ability detail fetch fails, return ability with name only
              console.warn(`Failed to fetch Ability ${ability.ability.name}:`, error);
          return null;
        }
      }).filter((ability): ability is Ability => ability !== null)
    );

    const moves: Move[] = (data.moves || [])
      .slice(0, 20)
      .map((move: any) => ({
        name: move.move.name,
        type: '', // Would need additional API call
      }));

    const forms: Form[] = (data.forms || []).map((form: any) => ({
      name: form.name,
      image: pokemon.image,
    }));

    return {
      ...pokemon,
      abilities,
      moves,
      forms,
      stats: {
        hp: data.stats?.find((s: any) => s.stat.name === 'hp')?.base_stat || 0,
        attack:
          data.stats?.find((s: any) => s.stat.name === 'attack')?.base_stat ||
          0,
        defense:
          data.stats?.find((s: any) => s.stat.name === 'defense')?.base_stat ||
          0,
        specialAttack:
          data.stats?.find((s: any) => s.stat.name === 'special-attack')
            ?.base_stat || 0,
        specialDefense:
          data.stats?.find((s: any) => s.stat.name === 'special-defense')
            ?.base_stat || 0,
        speed:
          data.stats?.find((s: any) => s.stat.name === 'speed')?.base_stat || 0,
      },
    };
  }
}

