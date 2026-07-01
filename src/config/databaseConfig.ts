import { registerAs } from '@nestjs/config';

const databaseConfig = registerAs('database', () => ({
    type: process.env.DB_TYPE,
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    name: process.env.DB_NAME,
    synchronise: process.env.DB_SYNC === 'true' ? true : false,
    autoLoadEntities: process.env.AUTO_LOAD === 'true' ? true : false
}))

export default databaseConfig;