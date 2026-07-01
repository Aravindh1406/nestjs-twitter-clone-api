import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm'
import { Profile } from './profile.entity';
import { InjectRepository } from '@nestjs/typeorm'
import { PaginationQueryDto } from '../../common/pagination/dto/pagination-query.dto';
import { PaginationProvider } from '../../common/pagination/pagination.provider';

@Injectable()
export class ProfileService {
    constructor(
        @InjectRepository(Profile)
        private readonly profileRepository: Repository<Profile>,
        private readonly paginationProvider: PaginationProvider

    ) { }

    public async getAllProfiles(paginationQueryDto: PaginationQueryDto) {
        return this.paginationProvider.paginateQuery(
            paginationQueryDto,
            this.profileRepository,
            undefined,
            { user: true },
        );;
    }
}
