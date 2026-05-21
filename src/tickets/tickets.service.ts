import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTicketDto } from './dto/create-ticket-dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { CreateReplyDto } from './dto/create-reply.dto';
import { Roles } from '../auth/decorator/roles.decorator';


@Injectable()
export class TicketsService {
    constructor(private prisma: PrismaService) { }
    async getAllTickets() {
        return this.prisma.ticket.findMany({
            where: {},
            include: { createdBy: true },
            orderBy: {
                createdAt: 'desc',
            },
        });

    }
    async createTicket(createTicketDto: CreateTicketDto, userId: string) {
        return this.prisma.ticket.create({
  data: {
    title: createTicketDto.title,
    description: createTicketDto.description,
    category: createTicketDto.category,
    priority: createTicketDto.priority || 'MEDIUM',
    createdById: userId,
    ticketNumber: `TICKET-${Date.now()}`,
  }
})
    }
    async getTicketById(id: string) {
        return this.prisma.ticket.findUnique({
            where: { id },
        });
    }
    async updateTicket(updateTicketDto: UpdateTicketDto, id: string) {
        return this.prisma.ticket.update({
            where: { id },
            data: { ...updateTicketDto },
        });
    }
    async deleteTicket(id: string) {
        return this.prisma.ticket.delete({
            where: { id },
        });
    }

    async findAll(
        status?: string,
        search?: string,
        page: number = 1,
        limit: number = 10,
    ) {
        const skip = (page - 1) * limit;

        const where: any = {};

        if (status) {
            where.status = status;
        }

        if (search) {
            where.OR = [
                {
                    title: {
                        contains: search,
                        mode: 'insensitive',
                    },
                },
                {
                    description: {
                        contains: search,
                        mode: 'insensitive',
                    },
                },
            ];
        }

        return this.prisma.ticket.findMany({
            where,

            skip,
            take: limit,

            orderBy: {
                createdAt: 'desc',
            },
        });
    }
    async getAccessibleTickets(user: any) {

        if (user.role === 'ADMIN') {

            return this.prisma.ticket.findMany({
                include: {
                    createdBy: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },

                    assignedTo: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                },

                orderBy: {
                    createdAt: 'desc',
                },
            });
        }

        if (user.role === 'AGENT') {

            return this.prisma.ticket.findMany({
                where: {
                    assignedToId: user.userId,
                },

                include: {
                    createdBy: {
                        select: {
                            id: true,
                            name: true,
                            email: true,
                        },
                    },
                },

                orderBy: {
                    createdAt: 'desc',
                },
            });
        }
        return this.prisma.ticket.findMany({
            where: {
                createdById: user.userId,
            },

            include: {
                assignedTo: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                    },
                },
            },

            orderBy: {
                createdAt: 'desc',
            },
        });
    }
    async assignTicket(
        ticketId: string,
        agentId: string,
    ) {

        return this.prisma.ticket.update({
            where: {
                id: ticketId,
            },

            data: {
                assignedToId: agentId,
            },

            include: {
                assignedTo: {
                    select: {
                        id: true,
                        name: true,
                        email: true,
                        role: true,
                    },
                },
            },
        });
    }
    async addReply(ticketId: string, userId: string, createReplyDto: CreateReplyDto) {
        return this.prisma.ticketReply.create({
            data: {
                message: createReplyDto.message,
                ticketId,
                userId,
            },
            include: {
                user: {
                    select: {  
                        id: true,
                        name: true,
                        email: true,    
                        role: true,
}
                }
            }
        });
    }
}