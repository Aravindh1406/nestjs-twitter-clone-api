import { Module, forwardRef } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UsersModule } from '../users/users.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../users/user.entity';
import { ConfigModule } from '@nestjs/config';
import { HashingProvider } from './provider/hashing.provider';
import { BcryptProvider } from './provider/bcrypt.provider';
import authConfig from './config/authConfig';
import { JwtModule } from '@nestjs/jwt'

@Module({
  providers: [AuthService, {
    provide: HashingProvider,
    useClass: BcryptProvider
  }],
  controllers: [AuthController],
  exports: [AuthService, HashingProvider],
  imports: [TypeOrmModule.forFeature([User]),
  ConfigModule.forFeature(authConfig),
  JwtModule.registerAsync(authConfig.asProvider()),
  forwardRef(() => UsersModule)]
})
export class AuthModule { }
