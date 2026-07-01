import { Injectable , Inject } from '@nestjs/common';
import { PaginationQueryDto } from './dto/pagination-query.dto';
import { FindManyOptions, FindOptionsRelations, FindOptionsWhere, ObjectLiteral, Repository } from 'typeorm';
import { REQUEST } from '@nestjs/core';
import { Request } from 'express';

@Injectable()
export class PaginationProvider {
    constructor(
        @Inject(REQUEST) 
        private readonly request: Request){}
    public async paginateQuery<T extends ObjectLiteral>
        (
            paginationQueryDto: PaginationQueryDto,
            repository: Repository<T>,
            where?: FindOptionsWhere<T>,
            relations?: FindOptionsRelations<T>
        ) {

        const page = paginationQueryDto.page ?? 1;
        const limit = paginationQueryDto.limit ?? 10;
        const findOptions: FindManyOptions<T> = {
            skip: (page - 1) * limit,
            take: limit
        }
        if (where) {
            findOptions.where = where;
        }
        if (relations) {
            findOptions.relations = relations;
        }
        const result = await repository.find(findOptions);
        const totalItems = await repository.count(findOptions);
        const totalPages = Math.ceil(totalItems/limit);
        const nextPage=page===totalPages?page:page+1;
        const prevPage=page===1?page:page-1;

        const baseUrl = this.request.protocol + '://' + this.request.headers.host+'/';
        const url=new URL(this.request.url,baseUrl);
        return {
            data:result,
            meta:{
                totalPages,
                page,
                totalItems,
                limit
            },
            links:{
                first:`${url.origin}${url.pathname}?page=1&limit=${limit}`,
                last:`${url.origin}${url.pathname}?page=${totalPages}&limit=${limit}`,
                current:`${url.origin}${url.pathname}?page=${page}&limit=${limit}`,
                next:`${url.origin}${url.pathname}?page=${nextPage}&limit=${limit}`,
                prev:`${url.origin}${url.pathname}?page=${prevPage}&limit=${limit}`,
            }
        }

    }
}
