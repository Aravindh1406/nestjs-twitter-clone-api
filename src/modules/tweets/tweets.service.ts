import { Injectable, NotFoundException } from '@nestjs/common';
import { Tweets } from './tweets.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateTweetDto } from './dto/create-tweet.dto';
import { UsersService } from '../users/users.service'
import { HashtagService } from '../hashtag/hashtag.service';
import { Hashtag } from '../hashtag/hashtag.entity';
import { UpdateTweetDto } from './dto/update-tweet.dto';
import { PaginationQueryDto } from '../../common/pagination/dto/pagination-query.dto';
import { PaginationProvider } from '../../common/pagination/pagination.provider';


@Injectable()
export class TweetsService {
    constructor(
        @InjectRepository(Tweets)
        private readonly tweetRepository: Repository<Tweets>,
        private readonly usersService: UsersService,
        private readonly hashtagService: HashtagService,
        private readonly paginationProvider: PaginationProvider
    ) { }

    public async createTweet(tweetDto: CreateTweetDto) {
        const user = await this.usersService.getUserById(tweetDto.userId);
        if (!user) {
            throw new NotFoundException(`User with given UserId ${tweetDto.userId} Not Found`);
        }

        let hashtags: Hashtag[] = [];
        if (tweetDto.hashtags && tweetDto.hashtags.length > 0) {
            hashtags = await this.hashtagService.getHashtags(tweetDto.hashtags);
        }
        let tweet = await this.tweetRepository.create({
            ...tweetDto,
            user: user,
            hashtags: hashtags
        })
        return await this.tweetRepository.save(tweet);
    }

    public async getTweetsOfUser(userId: number, paginationQueryDto: PaginationQueryDto) {

        // const page = paginationQueryDto.page ?? 1;
        // const limit = paginationQueryDto.limit ?? 10;

        let user = await this.usersService.getUserById(userId);
        if (!user) {
            throw new NotFoundException(`User with given UserId:${userId} Not Found`);
        }

        // const tweets = await this.tweetRepository.find({
        //     where: { user: { id: userId } },
        //     relations: {
        //         user: true,
        //         hashtags: true,
        //     },
        //     skip: (page - 1) * limit,
        //     take: limit
        // })
        // return tweets;
        return await this.paginationProvider.paginateQuery(
            paginationQueryDto,
            this.tweetRepository,
            { user: { id: userId } }
        )
    }

    public async updateTweet(updateTweetDto: UpdateTweetDto) {
        let hashtags = await this.hashtagService.getHashtags(updateTweetDto.hashtags ?? []);

        let tweet = await this.tweetRepository.findOneBy({ id: updateTweetDto.id })
        if (!tweet) {
            throw new NotFoundException('Tweet not found with given id: ' + updateTweetDto.id);
        }
        tweet.text = updateTweetDto.text ?? tweet.text;
        tweet.image = updateTweetDto.image ?? tweet.image;
        tweet.hashtags = hashtags;
        return await this.tweetRepository.save(tweet);
    }

    public async deleteTweet(id: number) {
        const tweet = await this.tweetRepository.findOneBy({ id });
        if (!tweet) {
            throw new NotFoundException('Tweet not found with given id: ' + id);
        }
        await this.tweetRepository.delete(id);
        return {
            deleted: true,
            id
        }
    }

}
