import {
  Controller,
  Get,
  UseGuards,
    Req,
    Body,
    Patch,
} from '@nestjs/common'

import { UsersService } from './users.service'
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard'
import { RolesGuard } from '../auth/guards/roles.guard'
import { Roles } from '../auth/decorator/roles.decorator'
import { UserRole } from '../../generated/prisma/client'
import { ChangePasswordDto } from './dto/change-password.dto'

@Controller('users')
export class UsersController {

  constructor(
    private readonly usersService: UsersService
  ) {}

  @Get()
  @Roles(UserRole.ADMIN)
  @UseGuards(JwtAuthGuard, RolesGuard)
  getAllUsers() {
    return this.usersService.getAllUsers()
  }
  @Patch('profile')
@UseGuards(JwtAuthGuard)
updateProfile(
  @Req() req,
  @Body() body,
) {
  return this.usersService.updateProfile(
    req.user.userId,
    body,
  )
}
@Patch('change-password')
@UseGuards(JwtAuthGuard)
changePassword(
  @Req() req,
  @Body() body: ChangePasswordDto,
) {

  return this.usersService.changePassword(
    req.user.userId,
    body.currentPassword,
    body.newPassword,
  )
}
}