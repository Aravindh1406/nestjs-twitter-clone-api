import { Injectable, RequestTimeoutException, BadRequestException, NotFoundException, Inject, forwardRef } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './user.entity';
// import { Profile } from '../profile/profile.entity'
import { InjectRepository } from '@nestjs/typeorm';
import { CreateUserDto } from './dto/create-user.dto'
import { ConfigService } from '@nestjs/config'
import { UserAlreadyExistsException } from '../../customExceptions/userAlreadyExists.exception';
import { PaginationQueryDto } from '../../common/pagination/dto/pagination-query.dto';
import { PaginationProvider } from '../../common/pagination/pagination.provider';
import { HashingProvider } from '../../modules/auth/provider/hashing.provider';

@Injectable()
export class UsersService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private readonly configService: ConfigService,
        private readonly paginationProvider: PaginationProvider,

        @Inject(forwardRef(() => HashingProvider))
        private readonly hashingProvider: HashingProvider
    ) { }

    public async getAllUsers(paginationQueryDto: PaginationQueryDto) {
        // const environment = await this.configService.get<string>('ENV_MODE')
        // console.log(environment)
        return await this.paginationProvider.paginateQuery(
            paginationQueryDto,
            this.userRepository,
            undefined,
            { profile: true }
        );
    }

    public async createUser(userDto: CreateUserDto) {

        const existingUserWithEmail = await this.userRepository.findOne({ where: { email: userDto.email } });
        if (existingUserWithEmail) {
            throw new UserAlreadyExistsException('User with given email already exists', 'USER_ALREADY_EXISTS');
        }

        const existingUserWithUsername = await this.userRepository.findOne({ where: { username: userDto.username } });
        if (existingUserWithUsername) {
            throw new UserAlreadyExistsException('User with given username already exists', 'USER_ALREADY_EXISTS');
        }

        userDto.profile = userDto.profile ?? {};

        let newUser = await this.userRepository.create({
            ...userDto,
            password: await this.hashingProvider.hashPassword(userDto.password)
        });
        newUser = await this.userRepository.save(newUser);
        return newUser;
    }

    public async deleteUser(id: number) {

        const user = await this.userRepository.findOneBy({ id })
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
        await this.userRepository.delete(id);

        return { deleted: true }
    }

    public async getUserById(id: number) {
        const user = await this.userRepository.findOneBy({ id })
        if (!user) {
            throw new NotFoundException(`User with id ${id} not found`);
        }
        return user;
    }
}
