import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function makePrisma(): PrismaClient {
  const directUrl = process.env.DATABASE_URL;

  if (directUrl) {
    const adapter = new PrismaPg(directUrl);
    return new PrismaClient({ adapter });
  }

  const accelerateUrl = process.env.ACCELERATE_URL;
  if (accelerateUrl) {
    return new PrismaClient({ accelerateUrl });
  }

  throw new Error(
    "Neither DATABASE_URL nor ACCELERATE_URL is set. Add them to .env.local"
  );
}

/**
 * Lazily initialises PrismaClient so that module evaluation during
 * `next build` (without env vars) does not throw.
 */
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop: string | symbol) {
    if (!globalForPrisma.prisma) {
      globalForPrisma.prisma = makePrisma();
    }
    return Reflect.get(globalForPrisma.prisma, prop);
  },
});
