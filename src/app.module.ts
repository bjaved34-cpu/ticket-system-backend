import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { TicketsModule } from './tickets/tickets.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ReportsModule } from './report/report.module';

@Module({
  imports: [PrismaModule, TicketsModule, AuthModule, UsersModule, ReportsModule],
  controllers: [AppController],
  providers: [AppService , PrismaModule , TicketsModule],
})
export class AppModule {}
