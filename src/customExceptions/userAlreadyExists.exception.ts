import { HttpException, HttpStatus } from '@nestjs/common'

export class UserAlreadyExistsException extends HttpException {
    constructor(message:string, error:string){
        super({
            statusCode: HttpStatus.BAD_REQUEST,
            message,
            error
        }, HttpStatus.BAD_REQUEST)
    }
}