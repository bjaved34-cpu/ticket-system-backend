import { Injectable, OnModuleInit } from "@nestjs/common";
import { PrismaClient } from "../../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

@Injectable()
export class PrismaService extends PrismaClient implements OnModuleInit {
  constructor() {
    // Ensure the connection string exists before initializing
    const connectionString = process.env.DATABASE_URL;
    
    if (!connectionString) {
      throw new Error("DATABASE_URL environment variable is missing!");
    }

    // Initialize the Prisma PostgreSQL adapter directly
    const adapter = new PrismaPg({ connectionString });
    
    super({ adapter });
  }

  // 👈 Connect to the database when the NestJS application starts
  async onModuleInit() {
    await this.$connect();
  }
}
