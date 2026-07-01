import { IsNotEmpty, IsString, MinLength, IsEmail, MaxLength, IsOptional } from 'class-validator';
import { createProfileDto } from '../../profile/dto/create-profile.dto'

export class CreateUserDto {
  @IsNotEmpty({ message: 'Username is required' })
  @IsString({ message: 'Username must be a string' })
  @MinLength(3, { message: 'Username must be at least 3 characters' })
  @MaxLength(100, { message: 'Username must be at most 100 characters' })
  username!: string;

  @IsNotEmpty({ message: 'Email is required' })
  @IsEmail({}, { message: 'Email must be valid' })
  @MaxLength(100, { message: 'Email must be at most 100 characters' })
  email!: string;

  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password must be at least 6 characters' })
  @MaxLength(100, { message: 'Password must be at most 100 characters' })
  password!: string;

  @IsOptional()
  profile?:createProfileDto | null;
}