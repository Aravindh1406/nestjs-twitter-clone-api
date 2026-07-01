import { Controller, Post, Body, Get, Param, ParseIntPipe, Patch, Delete, Query } from '@nestjs/common';
import { TweetsService } from './tweets.service';
import { CreateTweetDto } from './dto/create-tweet.dto';
import { UpdateTweetDto } from './dto/update-tweet.dto';
// import { PaginationQueryDto } from '../common/pagination/dto/pagination-query.dto';
import { GetTweetDto } from './dto/get-tweet.dto'

@Controller('tweets')
export class TweetsController {
    constructor(private readonly tweetsService: TweetsService) { }

    @Post()
    public async createTweet(@Body() createTweetDto: CreateTweetDto) {
        return {
            message: "Tweet created successfully",
            data: await this.tweetsService.createTweet(createTweetDto)
        };
    }

    @Get(':userId')
    public async getTweetsByUserId(
        @Param('userId', ParseIntPipe) userId: number,
        @Query() GetTweetDto: GetTweetDto
    ) {
        return {
            message: "Tweets retrieved successfully",
            data: await this.tweetsService.getTweetsOfUser(userId, GetTweetDto)
        };
    }

    @Patch()
    public async updateTweet(@Body() updateTweetDto: UpdateTweetDto) {
        return {
            message: "Tweet updated successfully",
            data: await this.tweetsService.updateTweet(updateTweetDto)
        };
    }

    @Delete(':id')
    public async DeleteTweet(@Param('id', ParseIntPipe) id: number) {
        return {
            message: "Tweet deleted successfully",
            data: await this.tweetsService.deleteTweet(id)
        };
    }
}
