import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import type { AuthResponse, User } from '@pokemon-app/api';

@Injectable()
export class AuthService {
  constructor(private jwtService: JwtService) {}

  async login(loginDto: LoginDto): Promise<AuthResponse> {
    // Hardcoded credentials for demo (admin/admin)
    if (loginDto.username !== 'admin' || loginDto.password !== 'admin') {
      throw new UnauthorizedException('Invalid credentials');
    }

    const payload = { username: loginDto.username, sub: '1' };
    const user: User = { username: loginDto.username, id: '1' };

    return {
      access_token: this.jwtService.sign(payload),
      user,
    };
  }

  async validateUser(username: string): Promise<User> {
    // In a real world application, validate against database
    if (username === 'admin') {
      return { username, id: '1' };
    }
    return null;
  }
}

