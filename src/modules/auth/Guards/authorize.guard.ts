import { CanActivate, ExecutionContext, Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { Observable } from 'rxjs';
import { Request } from 'express';
import { JwtService } from '@nestjs/jwt';
import authConfig from '../config/authConfig';
import { ConfigType } from '@nestjs/config';
import { Reflector } from '@nestjs/core';

@Injectable()
export class AuthorizeGuard implements CanActivate {
    constructor(
        private readonly jwtService: JwtService,

        private readonly reflector: Reflector,

        @Inject(authConfig.KEY)
        private readonly authConfiguration: ConfigType<typeof authConfig>
    ) { }
    async canActivate(context: ExecutionContext): Promise<boolean> {

        const isPublic = this.reflector.getAllAndOverride<boolean>('isPublic', [
            context.getHandler(),
            context.getClass()
        ]);

        if (isPublic) {
            return true;
        }
        
        const request: Request = context.switchToHttp().getRequest();
        const token = request.headers.authorization?.split(' ')[1];

        if (!token) {
            throw new UnauthorizedException();
        }
        // console.log(token);
        // console.log(this.authConfiguration)
        try {
            const payload = await this.jwtService.verifyAsync(token, {
                secret: this.authConfiguration.secret,
                audience: this.authConfiguration.audience,
                issuer: this.authConfiguration.issuer,
                // expiresIn: this.authConfiguration.expirationTime
            })
            // console.log(payload)
            request['user'] = payload;
        }
        catch (error) {
            // console.log(error)
            throw new UnauthorizedException();
        }
        return true;
    }

}