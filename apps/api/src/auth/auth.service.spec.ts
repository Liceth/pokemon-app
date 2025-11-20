import { Test, TestingModule } from '@nestjs/testing';
import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import type { AuthResponse, User } from '@pokemon-app/api';

describe('AuthService', () => {
  let service: AuthService;
  let jwtService: JwtService;

  const mockJwtService = {
    sign: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AuthService,
        {
          provide: JwtService,
          useValue: mockJwtService,
        },
      ],
    }).compile();

    service = module.get<AuthService>(AuthService);
    jwtService = module.get<JwtService>(JwtService);

    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should return access token and user for valid credentials', async () => {
      const loginDto: LoginDto = {
        username: 'admin',
        password: 'admin',
      };

      const mockToken = 'mock-jwt-token';
      mockJwtService.sign.mockReturnValue(mockToken);

      const result: AuthResponse = await service.login(loginDto);

      expect(result).toEqual({
        access_token: mockToken,
        user: {
          username: 'admin',
          id: '1',
        },
      });

      expect(jwtService.sign).toHaveBeenCalledWith({
        username: 'admin',
        sub: '1',
      });
    });

    it('should throw UnauthorizedException for invalid username', async () => {
      const loginDto: LoginDto = {
        username: 'invalid',
        password: 'admin',
      };

      await expect(service.login(loginDto)).rejects.toThrow(
        UnauthorizedException
      );
      await expect(service.login(loginDto)).rejects.toThrow(
        'Invalid credentials'
      );

      expect(jwtService.sign).not.toHaveBeenCalled();
    });

    it('should throw UnauthorizedException for invalid password', async () => {
      const loginDto: LoginDto = {
        username: 'admin',
        password: 'invalid',
      };

      await expect(service.login(loginDto)).rejects.toThrow(
        UnauthorizedException
      );
      await expect(service.login(loginDto)).rejects.toThrow(
        'Invalid credentials'
      );

      expect(jwtService.sign).not.toHaveBeenCalled();
    });

    it('should throw UnauthorizedException for both invalid username and password', async () => {
      const loginDto: LoginDto = {
        username: 'invalid',
        password: 'invalid',
      };

      await expect(service.login(loginDto)).rejects.toThrow(
        UnauthorizedException
      );
      await expect(service.login(loginDto)).rejects.toThrow(
        'Invalid credentials'
      );

      expect(jwtService.sign).not.toHaveBeenCalled();
    });

    it('should throw UnauthorizedException for empty username', async () => {
      const loginDto: LoginDto = {
        username: '',
        password: 'admin',
      };

      await expect(service.login(loginDto)).rejects.toThrow(
        UnauthorizedException
      );

      expect(jwtService.sign).not.toHaveBeenCalled();
    });

    it('should throw UnauthorizedException for empty password', async () => {
      const loginDto: LoginDto = {
        username: 'admin',
        password: '',
      };

      await expect(service.login(loginDto)).rejects.toThrow(
        UnauthorizedException
      );

      expect(jwtService.sign).not.toHaveBeenCalled();
    });
  });

  describe('validateUser', () => {
    it('should return user for valid admin username', async () => {
      const result: User | null = await service.validateUser('admin');

      expect(result).toEqual({
        username: 'admin',
        id: '1',
      });
    });

    it('should return null for invalid username', async () => {
      const result: User | null = await service.validateUser('invalid');

      expect(result).toBeNull();
    });

    it('should return null for empty username', async () => {
      const result: User | null = await service.validateUser('');

      expect(result).toBeNull();
    });
  });
});

