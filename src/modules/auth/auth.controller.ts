import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { RefreshTokenDto } from './dto/refresh-token.dto';
import { AllowAnonymus } from './decorators/allow-anonymus.decorator';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  @AllowAnonymus()
  @Post('login')
  @HttpCode(HttpStatus.OK)
  async login(@Body() loginDto: LoginDto) {
    return {
      message: "Login successful",
      data: await this.authService.login(loginDto)
    };
  }

  @AllowAnonymus()
  @Post('register')
  public async register(@Body() CreateUserDto: CreateUserDto) {
    return {
      message: "User registered successfully",
      data: await this.authService.register(CreateUserDto)
    };
  }

  @AllowAnonymus()
  @Post('refresh-token')
  @HttpCode(HttpStatus.OK)
  async refreshToken(@Body() refreshTokenDto: RefreshTokenDto) {
    return {
      message: "Refresh token generated successfully",
      data: await this.authService.refreshToken(refreshTokenDto)
    };
  }
}
