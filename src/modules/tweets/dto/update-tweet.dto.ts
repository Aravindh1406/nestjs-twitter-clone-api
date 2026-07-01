import { PartialType } from '@nestjs/mapped-types';
import { CreateTweetDto } from './create-tweet.dto';
import { IsNotEmpty, IsNumber } from 'class-validator';

export class UpdateTweetDto extends PartialType(CreateTweetDto) {
    @IsNumber()
    @IsNotEmpty()
    id!:number;
}