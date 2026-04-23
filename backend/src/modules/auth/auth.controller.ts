import { Controller, Post, Body, UseGuards, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt.guard';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('sign-up')
  async signUp(@Body() signUpDto: any) {
    // Implementation will be added
    return { message: 'Sign up endpoint' };
  }

  @Post('sign-in')
  async signIn(@Body() signInDto: any) {
    // Implementation will be added
    return { message: 'Sign in endpoint' };
  }

  @Post('sign-out')
  @UseGuards(JwtAuthGuard)
  @HttpCode(HttpStatus.OK)
  async signOut(@Req() request: any) {
    // Implementation will be added
    return { message: 'Signed out' };
  }
}
