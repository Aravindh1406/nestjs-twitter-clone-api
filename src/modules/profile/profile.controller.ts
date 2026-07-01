import { Controller , Get, Query} from '@nestjs/common';
import { ProfileService } from './profile.service'
import { PaginationQueryDto } from '../../common/pagination/dto/pagination-query.dto';

@Controller('profile')
export class ProfileController {
    constructor(private readonly profileService:ProfileService){}
    @Get()
    public async getProfiles(@Query()paginationQueryDto: PaginationQueryDto){
       return {
         message: "Profiles retrieved successfully",
         data: await this.profileService.getAllProfiles(paginationQueryDto)
       };
    }
}
