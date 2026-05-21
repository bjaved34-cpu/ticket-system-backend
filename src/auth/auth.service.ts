import { BadRequestException, Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt/dist/jwt.service';


@Injectable()
export class AuthService {
    constructor(private usersService: UsersService, private PrismaService: PrismaService, private jwtService: JwtService,) { }

    async registerUser(registerDTO: RegisterDto) {
        const existingUser = await this.usersService.findByEmail(registerDTO.email);
        if (existingUser) {
            throw new BadRequestException('User with this email already exists');
        }
        const hashPassword = await bcrypt.hash(registerDTO.password, 10);
        const user = await this.usersService.createUser({
            email: registerDTO.email,
            name: registerDTO.name,
            password: hashPassword,
            role: registerDTO.role
        })
        return {
            message: "user register Successfully",
            user,
        }
    }
    async loginUser(loginDTO: LoginDto) {

  const user = await this.usersService.findByEmail(loginDTO.email);

  if (!user) {
    throw new BadRequestException('Invalid email or password');
  }

  const isMatch = await bcrypt.compare(
    loginDTO.password,
    user.password,
  );

  if (!isMatch) {
    throw new BadRequestException('Invalid email or password');
  }

  const token = await this.jwtService.signAsync({
    sub: user.id,
    email: user.email,
    role: user.role,
  });

  return {
    access_token: token,
     user: {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
  },
  };
}
}
