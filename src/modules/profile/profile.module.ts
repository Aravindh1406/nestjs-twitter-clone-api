import { Module } from '@nestjs/common';
import { ProfileController } from './profile.controller';
import { ProfileService } from './profile.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Profile } from './profile.entity';
import { PaginationProvider } from '../../common/pagination/pagination.provider';


@Module({
  controllers: [ProfileController],
  providers: [ProfileService, PaginationProvider],
  imports: [TypeOrmModule.forFeature([Profile])]
})
export class ProfileModule { }
