import { from } from "rxjs";
import {
    IsEmail,
    IsNotEmpty,
    IsEnum,
    IsString,
    MinLength,
} from 'class-validator';
import { UserRole } from '../../../generated/prisma/client';

export class RegisterDto {
    @IsEmail()
    email!: string;

    @IsString()
    @IsNotEmpty()
    name!: string;
    
    @IsNotEmpty()
    @MinLength(6)
    password!: string;

    @IsEnum(UserRole)
    role!: UserRole;
}