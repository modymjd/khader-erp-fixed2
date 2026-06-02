import prisma from '@/tools/prisma'
// 导入导出 Part 1: 
// ===== 【必须】从 BaseActionFun 导入并 re-export，照抄不要改 =====
import {
  UnauthorizedError,
  ForbiddenError,
  authStorage,
  parseTokenBase,
  runWithAuth,
  signToken,
  hashPassword,
  withResult,
} from '@/@base/BaseActionFun'

export {
  UnauthorizedError,
  ForbiddenError,
  runWithAuth,
  authStorage,
  signToken,
  hashPassword,
  withResult,
}
// ===== 【必须】导入导出结束 =====

// 导入导出 Part 2: 
// 从action_utils.type导入 AuthContext + 所有定义的枚举类 并re-export
import {
  UserRole,
  type AuthContext,
} from './action_utils.type'

export { UserRole }
export type { AuthContext }
// 导入导出 Part 2 end

// ===== 内部方法 =====

/**
 * Parses the JWT token and retrieves the full user context from the database.
 * 
 * COT Reasoning for Table Selection:
 * 1. UserRole in auth_context_types includes 'EMPLOYEE'.
 * 2. In Prisma schema, 'accountuser' has a 'role' field using the 'user_role' enum which contains 'EMPLOYEE'.
 * 3. Therefore, we query the 'accountuser' table.
 */
export async function parseToken(token: string): Promise<AuthContext | null> {
  const payload = await parseTokenBase(token)
  if (!payload) return null
  
  const user = await prisma.accountuser.findUnique({
    where: { id: payload.userId },
    select: {
      id: true,
      account: true,
      email: true,
      role: true,
      fullName: true,
      employeeId: true,
    },
  })

  if (!user) return null

  return {
    userId: user.id,
    username: user.account,
    email: user.email,
    role: user.role as unknown as UserRole,
    fullName: user.fullName,
    employeeId: user.employeeId,
  }
}

// ===== 公共 API =====

/**
 * Wrapper to enforce authentication.
 * Throws UnauthorizedError if the user is not logged in.
 */
export function requireAuth() {
  return <TArgs extends any[], TReturn>(
    fn: (...args: TArgs) => Promise<TReturn>
  ) => {
    return async (...args: TArgs): Promise<TReturn> => {
      const ctx = authStorage.getStore()
      if (!ctx) throw new UnauthorizedError('Please log in first.')
      return fn(...args)
    }
  }
}

/**
 * Wrapper to enforce specific roles.
 */
export function requireRole(
  roles: UserRole | UserRole[] | string | string[]
) {
  return <TArgs extends any[], TReturn>(
    fn: (...args: TArgs) => Promise<TReturn>
  ) => {
    return async (...args: TArgs): Promise<TReturn> => {
      const ctx = authStorage.getStore()
      if (!ctx) throw new UnauthorizedError('Please log in first.')

      const allowedRoles = Array.isArray(roles) ? roles : [roles]
      const currentRole = String(ctx.role)
      
      if (!allowedRoles.map(String).includes(currentRole)) {
        throw new ForbiddenError('Permission denied. You do not have sufficient privileges to perform this action.')
      }

      return fn(...args)
    }
  }
}

/**
 * Retrieves the authentication context for the current request.
 */
export function getAuthContext(): AuthContext {
  const ctx = authStorage.getStore()
  if (!ctx) throw new UnauthorizedError('Please log in first.')
  return ctx
}

/**
 * Retrieves the current logged-in user's ID.
 */
export function getUserId(): string {
  return getAuthContext().userId
}

/**
 * Retrieves the current logged-in user's role.
 */
export function getRole(): UserRole {
  return getAuthContext().role
}

/**
 * Attempts to retrieve the current auth context without throwing an error.
 */
export function tryGetAuthContext(): AuthContext | null {
  return authStorage.getStore() ?? null
}