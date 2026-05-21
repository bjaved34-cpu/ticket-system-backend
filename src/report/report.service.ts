import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma/prisma.service'

@Injectable()
export class ReportsService {

  constructor(private prisma: PrismaService) {}

  async getDashboardStats() {

    const totalTickets =
      await this.prisma.ticket.count()

    const openTickets =
      await this.prisma.ticket.count({
        where: {
          status: 'OPEN',
        },
      })

    const closedTickets =
      await this.prisma.ticket.count({
        where: {
          status: 'CLOSED',
        },
      })

    const inProgressTickets =
      await this.prisma.ticket.count({
        where: {
          status: 'IN_PROGRESS',
        },
      })

    const urgentTickets =
      await this.prisma.ticket.count({
        where: {
          priority: 'URGENT',
        },
      })

    return {
      totalTickets,
      openTickets,
      closedTickets,
      inProgressTickets,
      urgentTickets,
    }
  }
}