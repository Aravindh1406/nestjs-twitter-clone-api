import { IntersectionType } from "@nestjs/mapped-types";
import { IsDate, IsOptional } from "class-validator";
import { PaginationQueryDto } from "../../../common/pagination/dto/pagination-query.dto";

class GetTweetBaseDto {
    @IsOptional()
    @IsDate()
    startDate?: Date;

    @IsOptional()
    @IsDate()
    endDate?: Date;
}

export class GetTweetDto extends IntersectionType(
    GetTweetBaseDto,
    PaginationQueryDto
){}