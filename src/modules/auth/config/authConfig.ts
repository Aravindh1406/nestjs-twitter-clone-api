import { registerAs } from '@nestjs/config';
const authConfig = registerAs('auth',()=>({
   secret:process.env.JWT_TOKEN_SECRET_KEY,
   expirationTime:parseInt(process.env.JWT_TOKEN_EXPIRATION_TIME ?? '3600', 10),
   refreshTokenExpirationTime:parseInt(process.env.REFRESH_TOKEN_EXPIRATION_TIME ?? '86400', 10),
   audience:process.env.JWT_TOKEN_AUDIENCE,
   issuer:process.env.JWT_TOKEN_ISSUER
}))

export default authConfig;