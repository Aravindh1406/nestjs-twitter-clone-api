import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './modules/users/users.module';
import { TweetsModule } from './modules/tweets/tweets.module';
import { TypeOrmModule } from '@nestjs/typeorm'
import { ProfileModule } from './modules/profile/profile.module';
import { HashtagModule } from './modules/hashtag/hashtag.module';
import { ConfigModule, ConfigService } from '@nestjs/config'
import { AuthModule } from './modules/auth/auth.module';
import appConfig from './config/appConfig'
import databaseConfig from './config/databaseConfig'
import { envValidationSchema } from './config/env.validation'
import { PaginationModule } from './common/pagination/pagination.module';
import { AuthorizeGuard } from './modules/auth/Guards/authorize.guard';
import authConfig from './modules/auth/config/authConfig';
import { JwtModule } from '@nestjs/jwt';

const ENV = process.env.NODE_ENV

@Module({
  imports: [UsersModule,
    TweetsModule,
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: !ENV ? '.env' : `.env.${ENV}`,
      load: [appConfig, databaseConfig],
      validationSchema: envValidationSchema
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: configService.get<'mysql'>('database.type'),
        host: configService.get<string>('database.host'),
        port: configService.get<number>('database.port'),
        username: configService.get<string>('database.username'),
        password: configService.get<string>('database.password'),
        database: configService.get<string>('database.name'),
        autoLoadEntities: configService.get<boolean>('database.autoLoadEntities'),
        synchronize: configService.get<boolean>('database.synchronize')
      })
    }), ProfileModule, HashtagModule, AuthModule, PaginationModule,
    ConfigModule.forFeature(authConfig),
    JwtModule.registerAsync(authConfig.asProvider())],
  controllers: [AppController],
  providers: [AppService,
    {
      provide: 'APP_GUARD',
      useClass: AuthorizeGuard
    }
  ],
})
export class AppModule { }
