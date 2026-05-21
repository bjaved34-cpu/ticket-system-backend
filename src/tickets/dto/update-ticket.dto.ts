import {
  IsEnum,
  IsOptional,
  IsString,
  MinLength,
} from 'class-validator';

import {
  TicketPriority,
  TicketStatus,
} from '../../../generated/prisma/client';

export class UpdateTicketDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  title?: string;

  @IsOptional()
  @IsString()
  @MinLength(5)
  description?: string;

  @IsOptional()
  @IsEnum(TicketPriority)
  priority?: TicketPriority;

  @IsOptional()
  @IsEnum(TicketStatus)
  status?: TicketStatus;
}