import { PrismaClient } from '@prisma/client';

let cachedPrisma: PrismaClient;

export function getPrismaClient(): PrismaClient {
  if (!cachedPrisma) {
    cachedPrisma = new PrismaClient();
  }
  return cachedPrisma;
}

export const prisma = getPrismaClient();
