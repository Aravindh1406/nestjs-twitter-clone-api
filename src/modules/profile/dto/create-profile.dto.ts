import {IsString, IsOptional, IsDate, MaxLength, MinLength} from 'class-validator';

export class createProfileDto {
  @IsString({ message: 'First name must be a string' })
  @MinLength(3, { message: 'First name must be at least 3 characters' })
  @MaxLength(100, { message: 'First name must be at most 100 characters' })
  @IsOptional()
  firstname?: string;

  @IsString({ message: 'Last name must be a string' })
  @MinLength(3, { message: 'Last name must be at least 3 characters' })
  @MaxLength(100, { message: 'Last name must be at most 100 characters' })
  @IsOptional()
  lastname?: string;

  @IsString({ message: 'Gender must be a string' })
  @IsOptional()
  gender?: string;   

  @IsDate()
  @IsOptional()
  dateOfBirth?:Date;

  @IsString()
  @IsOptional()
  bio?:string;

  @IsString()
  @IsOptional()
  profileImage?:string;

}