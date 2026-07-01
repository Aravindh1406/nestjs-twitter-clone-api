import { Inject, Injectable, forwardRef, BadRequestException, NotFoundException } from '@nestjs/common';
import { UsersService } from '../users/users.service'
import { User } from '../users/user.entity';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm'
import authConfig from './config/authConfig';
import { ConfigType } from '@nestjs/config';
import { CreateUserDto } from '../users/dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { HashingProvider } from './provider/hashing.provider';
import { JwtService } from '@nestjs/jwt';
import { RefreshTokenDto } from './dto/refresh-token.dto';

@Injectable()
export class AuthService {
    constructor(
        @Inject(forwardRef(() => UsersService))
        private usersService: UsersService,

        @Inject(authConfig.KEY)
        private readonly authConfiguration: ConfigType<typeof authConfig>,

        @InjectRepository(User)
        private readonly userRepository: Repository<User>,

        private readonly hashingProvider: HashingProvider,

        private readonly jwtService: JwtService) { }

    public async login(loginDto: LoginDto) {
        const user = await this.userRepository.findOneBy({ email: loginDto.email });
        // console.log(this.authConfiguration.SharedsecretKey)
        if (!user) {
            throw new BadRequestException('Invalid email or password');
        }

        const validPassword: boolean = await this.hashingProvider.comparePassword(loginDto.password, user.password);
        if (!validPassword) {
            throw new BadRequestException('Invalid email or password');
        }

        // const token = await this.jwtService.signAsync(
        //     {
        //         sub: user.id,
        //         email: user.email
        //     },
        //     {
        //         secret: this.authConfiguration.secret,
        //         expiresIn: this.authConfiguration.expirationTime,
        //         audience: this.authConfiguration.audience,
        //         issuer: this.authConfiguration.issuer
        //     })

        // const refreshToken = await this.jwtService.signAsync(
        //     {
        //         sub: user.id
        //     },
        //     {
        //         secret: this.authConfiguration.secret,
        //         expiresIn: this.authConfiguration.refreshTokenExpirationTime,
        //         audience: this.authConfiguration.audience,
        //         issuer: this.authConfiguration.issuer
        //     })
        // return { token, refreshToken };
        return await this.generateToken(user);
    }

    public async register(createUserDto: CreateUserDto) {
        return await this.usersService.createUser(createUserDto);
    }

    private async signToken<T>(userId: number, expiresIn: number, payLoad?: T) {
        return await this.jwtService.signAsync(
            {
                sub: userId,
                ...payLoad
            },
            {
                secret: this.authConfiguration.secret,
                expiresIn,
                audience: this.authConfiguration.audience,
                issuer: this.authConfiguration.issuer
            }
        );
    }

    private async generateToken(user: User) {
        const token = await this.signToken(user.id, this.authConfiguration.expirationTime, { email: user.email });
        const refreshToken = await this.signToken(user.id, this.authConfiguration.refreshTokenExpirationTime);
        return { accessToken: token, refreshToken };
    }

    public async refreshToken(refreshTokenDto: RefreshTokenDto) {
        try {
            const { sub } = await this.jwtService.verifyAsync(refreshTokenDto.refreshToken, {
                secret: this.authConfiguration.secret,
                audience: this.authConfiguration.audience,
                issuer: this.authConfiguration.issuer
            });

            const user = await this.usersService.getUserById(sub);
            if (!user) {
                throw new NotFoundException('User not found');
            }

            return await this.generateToken(user);
        }
        catch (error) {
            throw new BadRequestException('Invalid refresh token');
        }
    }
}
