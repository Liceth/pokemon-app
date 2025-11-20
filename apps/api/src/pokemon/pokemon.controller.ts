import { Controller, Get, Query, Param, UseGuards } from '@nestjs/common';
import { PokemonService } from './pokemon.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { GetPokemonListDto } from './dto/get-pokemon-list.dto';
import type { PokemonListResponse, PokemonDetail } from '@pokemon-app/api';

@Controller('pokemon')
@UseGuards(JwtAuthGuard)
export class PokemonController {
  constructor(private readonly pokemonService: PokemonService) {}

  @Get()
  async getPokemonList(
    @Query() query: GetPokemonListDto,
  ): Promise<PokemonListResponse> {
    return this.pokemonService.getList(query);
  }

  @Get(':id')
  async getPokemonDetail(@Param('id') id: string): Promise<PokemonDetail> {
    return this.pokemonService.getDetail(id);
  }
}

