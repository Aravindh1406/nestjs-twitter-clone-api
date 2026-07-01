import { IsString, IsNotEmpty, IsOptional, IsInt, IsAlpha } from 'class-validator';

export class CreateTweetDto {
  @IsString()
  @IsNotEmpty()
  text!: string;

  @IsString()
  @IsOptional()
  image?: string;

  @IsNotEmpty()
  @IsInt()
  userId!:number;

  @IsInt({each:true})
  @IsOptional()
  hashtags?:number[]
}