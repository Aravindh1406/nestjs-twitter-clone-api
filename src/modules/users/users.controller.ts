import { Body, Controller, Post, Get, Delete, Param, ParseIntPipe, Query, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { PaginationQueryDto } from '../../common/pagination/dto/pagination-query.dto';
import { AuthorizeGuard } from '../auth/Guards/authorize.guard';

@Controller('users')
export class UsersController {
    constructor(
        private userService: UsersService
    ) { }

    @Get()
    public async getAllUsers(@Query() paginationQueryDto: PaginationQueryDto) {
        return {
            message: "Users retrieved successfully",
            data: await this.userService.getAllUsers(paginationQueryDto)
        };
    }

    // @Post()
    // public async createUser(@Body() userDto:CreateUserDto){
    //     return await this.userService.createUser(userDto)
    // }

    @Delete(':id')
    public async deleteUser(@Param('id', ParseIntPipe) id: number) {
        return {
            message: "User deleted successfully",
            data: await this.userService.deleteUser(id)
        };
    }
}
