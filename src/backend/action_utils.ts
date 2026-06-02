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
// 从 action_utils.type 导入 AuthContext + 所有定义的枚举类 并 re-export
import {
  UserRole,
  type AuthContext,
} from './action_utils.type'

export { UserRole }
export type { AuthContext }

// ===== 内部方法 =====

/**
 * 推理过程 (COT):
 * 1. 角色源：AuthContext 中的 UserRole 包含 ADMIN, SALES_MANAGER, INVENTORY_MANAGER, HR_MANAGER。
 * 2. Schema 匹配：Prisma 中的 user_role 枚举包含这些值，且 accountuser 模型使用了该枚举。
 * 3. 目标表：查询 accountuser 表。
 * 4. 字段映射：AuthContext 需要 userId (id), account, email, role, fullName, employeeId。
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
    account: user.account,
    email: user.email,
    role: user.role as unknown as UserRole,
    fullName: user.fullName,
    employeeId: user.employeeId,
  }
}

// ===== 公共 API =====

/**
 * Wrapper that enforces authentication
 */
export function requireAuth() {
  return <TArgs extends any[], TReturn>(
    fn: (...args: TArgs) => Promise<TReturn>
  ) => {
    return async (...args: TArgs): Promise<TReturn> => {
      const ctx = authStorage.getStore() as AuthContext | undefined
      if (!ctx) throw new UnauthorizedError('Please log in first')
      return fn(...args)
    }
  }
}

/**
 * Wrapper that enforces specific roles
 * @param roles Supports enum values, strings, or arrays of them
 */
export function requireRole(
  roles: UserRole | UserRole[] | string | string[]
) {
  return <TArgs extends any[], TReturn>(
    fn: (...args: TArgs) => Promise<TReturn>
  ) => {
    return async (...args: TArgs): Promise<TReturn> => {
      const ctx = authStorage.getStore() as AuthContext | undefined
      if (!ctx) throw new UnauthorizedError('Please log in first')

      const allowedRoles = Array.isArray(roles) ? roles : [roles]
      if (!allowedRoles.map(String).includes(String(ctx.role))) {
        throw new ForbiddenError('Insufficient permissions to perform this operation')
      }

      return fn(...args)
    }
  }
}

/**
 * Get the authentication context for the current request
 */
export function getAuthContext(): AuthContext {
  const ctx = authStorage.getStore() as AuthContext | undefined
  if (!ctx) throw new UnauthorizedError('Please log in first')
  return ctx
}

/**
 * Get the current logged-in user ID
 */
export function getUserId(): string {
  return getAuthContext().userId
}

/**
 * Get the current logged-in user role
 */
export function getRole(): UserRole {
  return getAuthContext().role
}

/**
 * Attempt to get the current authentication context (does not throw)
 */
export function tryGetAuthContext(): AuthContext | null {
  return (authStorage.getStore() as AuthContext) ?? null
}