import { Injectable, NotFoundException } from '@nestjs/common';
import { Hashtag } from './hashtag.entity';
import { In, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateHashtagDto } from './dto/create-hashtag.dto';

@Injectable()
export class HashtagService {
    constructor(
        @InjectRepository(Hashtag)
        private readonly hashtagRepository: Repository<Hashtag>) { }

    public async createHashtag(createHashtagDto: CreateHashtagDto) {
        let hashtag = await this.hashtagRepository.create(createHashtagDto);
        return await this.hashtagRepository.save(hashtag);
    }

    public async getHashtags(hashtags: number[]) {
        return await this.hashtagRepository.find({
            where: { id: In(hashtags) }
        })
    }

    public async deleteHashtag(id: number) {
        const hashtag = await this.hashtagRepository.findOneBy({ id })
        if (!hashtag) {
            throw new NotFoundException(`Hashtag with id ${id} not found`);
        }
        await this.hashtagRepository.delete(id);
        return {
            deleted: true,
            id
        }
    }

    public async softDeleteHashtag(id: number) {
        const hashtag = await this.hashtagRepository.findOneBy({ id })
        if (!hashtag) {
            throw new NotFoundException(`Hashtag with id ${id} not found`);
        }
        await this.hashtagRepository.softDelete(id);
        return {
            deleted: true,
            id
        }
    }
}
