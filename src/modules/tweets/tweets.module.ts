import { Module } from '@nestjs/common';
import { TweetsService } from './tweets.service';
import { TweetsController } from './tweets.controller';
import { TypeOrmModule } from '@nestjs/typeorm'
import { Tweets } from '../tweets/tweets.entity';
import { UsersModule } from '../users/users.module';
import { HashtagModule } from '../hashtag/hashtag.module';
import { PaginationModule } from '../../common/pagination/pagination.module';
@Module({
  providers: [TweetsService],
  controllers: [TweetsController],
  imports: [UsersModule, HashtagModule, PaginationModule, TypeOrmModule.forFeature([Tweets])]
})
export class TweetsModule {}
