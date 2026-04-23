import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { InjectRedis } from '@nestjs-modules/ioredis';
import { Redis } from 'ioredis';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    @InjectRedis() private redis: Redis,
  ) {}

  async hashPassword(password: string): Promise<string> {
    const salt = await bcrypt.genSalt();
    return bcrypt.hash(password, salt);
  }

  async validatePassword(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }

  generateToken(userId: string, role: string): string {
    return this.jwtService.sign({
      sub: userId,
      role,
    });
  }

  async blacklistToken(token: string, expiresIn: number): Promise<void> {
    // Store token in Redis with TTL
    const decoded = this.jwtService.decode(token);
    const key = `blacklist:${decoded.sub}:${token}`;
    await this.redis.setex(key, expiresIn, '1');
  }

  async isTokenBlacklisted(userId: string, token: string): Promise<boolean> {
    const key = `blacklist:${userId}:${token}`;
    return (await this.redis.exists(key)) === 1;
  }

  verifyToken(token: string) {
    try {
      return this.jwtService.verify(token);
    } catch (error) {
      return null;
    }
  }
}
