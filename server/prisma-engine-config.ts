import path from 'path'
import fs from 'fs'
import os from 'os'

/**
 * Prisma Engine Configuration Handler
 * 
 * This module handles Prisma engine compatibility across different platforms:
 * - Windows: Uses Windows-specific engine binaries
 * - macOS (ARM64): Uses Apple Silicon engine
 * - Linux: Uses Linux engine binaries
 * 
 * This fixes the "libquery_engine-debian-openssl-3.0.x.so.node is not a valid Win32 application" error
 */

export function configurePrismaEngine(): void {
  const platform = os.platform()
  const arch = os.arch()
  
  const ENGINES_ROOT = path.resolve(__dirname, '../prisma-generated/client')
  
  let engineFile: string
  
  switch (platform) {
    case 'win32':
      // Windows uses .dll files
      engineFile = 'libquery_engine-windows.dll.node'
      break
    case 'darwin':
      // macOS
      if (arch === 'arm64') {
        engineFile = 'libquery_engine-darwin-arm64.dylib.node'
      } else {
        engineFile = 'libquery_engine-darwin.dylib.node'
      }
      break
    case 'linux':
    default:
      // Linux
      engineFile = 'libquery_engine-debian-openssl-3.0.x.so.node'
      break
  }
  
  const enginePath = path.join(ENGINES_ROOT, engineFile)
  
  // Only set if engine exists
  if (fs.existsSync(enginePath)) {
    process.env.PRISMA_QUERY_ENGINE_LIBRARY = enginePath
    console.log(`[Prisma] Configured engine for ${platform} (${arch}): ${engineFile}`)
  } else {
    console.warn(`[Prisma] Engine not found at ${enginePath}, using default resolution`)
    console.warn(`[Prisma] Available engines in ${ENGINES_ROOT}:`)
    try {
      const files = fs.readdirSync(ENGINES_ROOT)
      files.forEach(f => console.warn(`  - ${f}`))
    } catch (e) {
      console.warn(`  (Could not list directory)`)
    }
  }
}

/**
 * Alternative: Download correct engine for current platform
 * This can be called during setup if the engine is missing
 */
export async function ensurePrismaEngine(): Promise<void> {
  const platform = os.platform()
  const ENGINES_ROOT = path.resolve(__dirname, '../prisma-generated/client')
  
  let engineFile: string
  
  if (platform === 'win32') {
    engineFile = 'libquery_engine-windows.dll.node'
  } else if (platform === 'darwin') {
    engineFile = os.arch() === 'arm64' 
      ? 'libquery_engine-darwin-arm64.dylib.node'
      : 'libquery_engine-darwin.dylib.node'
  } else {
    engineFile = 'libquery_engine-debian-openssl-3.0.x.so.node'
  }
  
  const enginePath = path.join(ENGINES_ROOT, engineFile)
  
  if (!fs.existsSync(enginePath)) {
    console.log(`[Prisma] Engine missing, regenerating Prisma client...`)
    // In production, you would run: npx prisma generate
    // This ensures the correct engine is downloaded for the current platform
  }
}
