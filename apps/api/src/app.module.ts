import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { PokemonModule } from './pokemon/pokemon.module';

@Module({
  imports: [AuthModule, PokemonModule],
})
export class AppModule {}

