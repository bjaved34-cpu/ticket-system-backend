import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt'
import { BadRequestException } from '@nestjs/common'

@Injectable()
export class UsersService {
    constructor(private prismaService: PrismaService) { }
    async findByEmail(email: string) {
        return this.prismaService.user.findUnique({ where: { email } });
    }
    async createUser(data: any) {
        return this.prismaService.user.create({
            data
        })
    }
    async getAllUsers() {

        return this.prismaService.user.findMany({

            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                isActive: true,
                createdAt: true,
            },

            orderBy: {
                createdAt: 'desc',
            },
        })
    }
    async updateProfile(
        userId: string,
        data: {
            name?: string
            email?: string
        },
    ) {

        return this.prismaService.user.update({
            where: {
                id: userId,
            },

            data: {
                name: data.name,
                email: data.email,
            },

            select: {
                id: true,
                name: true,
                email: true,
                role: true,
            },
        })
    }
    async changePassword(
        userId: string,
        currentPassword: string,
        newPassword: string,
    ) {

        const user = await this.prismaService.user.findUnique({
            where: {
                id: userId,
            },
        })

        if (!user) {
            throw new BadRequestException(
                'User not found',
            )
        }

        const isMatch = await bcrypt.compare(
            currentPassword,
            user.password,
        )

        if (!isMatch) {

            throw new BadRequestException(
                'Current password is incorrect',
            )
        }

        const hashedPassword =
            await bcrypt.hash(newPassword, 10)

        await this.prismaService.user.update({
            where: {
                id: userId,
            },

            data: {
                password: hashedPassword,
            },
        })

        return {
            message: 'Password updated successfully',
        }
    }
}
