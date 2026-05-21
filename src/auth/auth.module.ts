import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';

import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

import { PrismaModule } from "../prisma/prisma.module";
import { UsersModule } from '../users/users.module';
import { JwtStrategy } from './strategy/jwt.strategy';

@Module({
  imports: [
    PrismaModule,
    UsersModule,

    JwtModule.register({
      secret: 'MySuperSecretKey', // In production, use environment variables to store secrets
      signOptions: {
        expiresIn: '1h',
      },
    }),
  ],

  controllers: [AuthController],
  providers: [AuthService , JwtStrategy],
})
export class AuthModule {}