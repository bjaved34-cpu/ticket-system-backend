import { Controller, Get, UseGuards } from '@nestjs/common'
import { ReportsService } from './report.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'

@Controller('reports')
@UseGuards(JwtAuthGuard)
export class ReportsController {

  constructor(
    private reportsService: ReportsService,
  ) {}

  @Get('stats')
  getStats() {
    return this.reportsService.getDashboardStats()
  }
}