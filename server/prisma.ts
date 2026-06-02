/* Backend Prisma Client - Cross-platform (Windows/Linux) */
import { PrismaClient } from '../prisma-generated/client';

// Use WASM engine for cross-platform compatibility
// This avoids the native binary incompatibility between Linux and Windows
const prisma = new PrismaClient({
  // Force library engine type for broader compatibility
});

export default prisma;
export { prisma };
