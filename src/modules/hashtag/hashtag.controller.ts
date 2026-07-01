import { Controller, Post, Param, ParseIntPipe, Delete } from '@nestjs/common';
import { HashtagService } from './hashtag.service';
import { CreateHashtagDto } from './dto/create-hashtag.dto';
import { Body } from '@nestjs/common';

@Controller('hashtag')
export class HashtagController {
    constructor(private readonly hashtagService: HashtagService) { }
    @Post()
    public async createHastag(@Body() createHashtagDto: CreateHashtagDto) {
        return {
            message: "Hashtag created successfully",
            data: await this.hashtagService.createHashtag(createHashtagDto)
        };
    }

    @Delete(':id')
    public async DeleteHashtag(@Param('id', ParseIntPipe) id: number) {
        return {
            message: "Hashtag deleted successfully",
            data: await this.hashtagService.deleteHashtag(id)
        };
    }

    @Delete('soft-delete/:id')
    public async SoftDeleteHashtag(@Param('id', ParseIntPipe) id: number) {
        return {
            message: "Hashtag soft-deleted successfully",
            data: await this.hashtagService.softDeleteHashtag(id)
        };
    }
}
