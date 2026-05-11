import { PrismaClient } from "@prisma/client";
import { PrismaPlanetScale } from "@prisma/adapter-planetscale";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function makePrisma(): PrismaClient {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Add it to .env.local for development."
    );
  }
  const adapter = new PrismaPlanetScale({ url });
  return new PrismaClient({ adapter });
}

/**
 * Lazily initialises PrismaClient so that module evaluation during
 * `next build` (without DATABASE_URL) does not throw.
 */
export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop: string | symbol) {
    if (!globalForPrisma.prisma) {
      globalForPrisma.prisma = makePrisma();
    }
    return Reflect.get(globalForPrisma.prisma, prop);
  },
});
