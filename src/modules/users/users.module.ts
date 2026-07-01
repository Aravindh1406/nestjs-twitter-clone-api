import { Module, forwardRef } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { User } from './user.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Profile } from '../profile/profile.entity';
import { AuthModule } from '../auth/auth.module';
import { PaginationModule } from '../../common/pagination/pagination.module';
import authConfig from '../../modules/auth/config/authConfig';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
  imports: [PaginationModule, TypeOrmModule.forFeature([User, Profile]),
    forwardRef(() => AuthModule),
    // ConfigModule.forFeature(authConfig),
    // JwtModule.registerAsync(authConfig.asProvider())
  ]
})
export class UsersModule { }
