import { Body, Controller, Post , Get , UseGuards} from '@nestjs/common';
import { AuthService } from './auth.service';
import { register } from 'module';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { RolesGuard } from './guards/roles.guard';
import { Roles } from '../auth/decorator/roles.decorator';
import { UserRole } from '../../generated/prisma/client';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }
    @Post('register')
    registerUser(@Body() registerDTO: RegisterDto) {
        return this.authService.registerUser(registerDTO);
    }
    @Post('login')
    loginUser(@Body() loginDTO: LoginDto) {
        return this.authService.loginUser(loginDTO);
    }
    @Get('profile')
    @UseGuards(JwtAuthGuard)
    getProfile() {
        return {
            message: 'Protected route',
        };
    }
    @Get('admin')
    @Roles(UserRole.ADMIN)
    @UseGuards(JwtAuthGuard, RolesGuard)
    getAdminRoute() {
        return {
            message: 'Welcome Admin',
        };
    }
    
}