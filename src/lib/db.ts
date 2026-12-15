import "server-only";
import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

/**
 * UI demo on Vercel: the site ships with a seeded SQLite file (prisma/demo.db).
 * Vercel's file system is read-only except /tmp, so the file is copied there on
 * first use. Visitors can browse, enquire and sign in, but anything they submit
 * is temporary: it resets whenever Vercel starts a fresh server instance.
 * For a real launch, switch Prisma to a hosted Postgres database instead.
 */
function demoDatabaseUrl() {
  if (!process.env.VERCEL) return undefined;
  const target = "/tmp/uni-sports-demo.db";
  if (!fs.existsSync(target)) {
    fs.copyFileSync(path.join(process.cwd(), "prisma", "demo.db"), target);
  }
  return `file:${target}`;
}

function createClient() {
  const url = demoDatabaseUrl();
  return url ? new PrismaClient({ datasourceUrl: url }) : new PrismaClient();
}

export const db = globalForPrisma.prisma ?? createClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
