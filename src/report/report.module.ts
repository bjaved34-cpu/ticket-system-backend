import { Module } from '@nestjs/common'
import { ReportsController } from './report.controller'
import { ReportsService } from './report.service'
import { PrismaModule } from '../prisma/prisma.module'

@Module({
  imports: [PrismaModule],
  controllers: [ReportsController],
  providers: [ReportsService],
})
export class ReportsModule {}