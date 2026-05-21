import { Body, Controller, Delete, Get, Param, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { TicketsService } from './tickets.service';
import { CreateTicketDto } from './dto/create-ticket-dto';
import { UpdateTicketDto } from './dto/update-ticket.dto';
import { AssignTicketDto } from './dto/assign-ticket.dto';
import { Roles } from '../auth/decorator/roles.decorator';
import { RolesGuard } from '../auth/guards/roles.guard';
import { UserRole } from '../../generated/prisma/client';
import { CreateReplyDto } from './dto/create-reply.dto';

@Controller('tickets')
@UseGuards(JwtAuthGuard)
export class TicketsController {
    constructor(private readonly ticketsService: TicketsService) { }

    @Get()
    findAll(
        @Query('status') status?: string,
        @Query('search') search?: string,
        @Query('page') page: number = 1,
        @Query('limit') limit: number = 10,
    ) {
        return this.ticketsService.findAll(
            status,
            search,
            Number(page) || 1,
            Number(limit) || 10,
        );
    }
    @Post()
    createTicket(@Body() createTicketDto: CreateTicketDto, @Req() req) {
        return this.ticketsService.createTicket(createTicketDto, req.user.userId);
    }
    @Get('my-accessible-tickets')
    @UseGuards(JwtAuthGuard)
    getMyAccessTickets(@Req() req) {
        return this.ticketsService.getAccessibleTickets(req.user);
    }
    @Get(':id')
    getTicketById(@Param('id') id: string) {
        return this.ticketsService.getTicketById(id);
    }

    @Patch(':id')
    updateTicket(@Body() updateTicketDto: UpdateTicketDto, @Param('id') id: string) {
        return this.ticketsService.updateTicket(updateTicketDto, id);
    }
    @Delete(':id')
    deleteTicket(@Param('id') id: string) {
        return this.ticketsService.deleteTicket(id);
    }

    @Patch(':id/assign')
    @Roles(UserRole.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    assignTicket(
        @Param('id') ticketId: string,
        @Body() assignTicketDto: AssignTicketDto,
    ) {

        return this.ticketsService.assignTicket(
            ticketId,
            assignTicketDto.agentId,
        );
    }

    @Post(':ticketId/replies')
    addReply(
        @Param('ticketId') ticketId: string,
        @Req() req,
        @Body() createReplyDto: CreateReplyDto,
    ) {
        return this.ticketsService.addReply(
            ticketId,
            req.user.userId,
            createReplyDto,
         );
    }

}
