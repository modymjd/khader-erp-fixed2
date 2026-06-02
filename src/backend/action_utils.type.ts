/**
 * Authentication type definitions
 * Platform: backend
 */

// ===== Enum Definitions =====
export enum UserRole {
  ADMIN = 'ADMIN',
  SALES_MANAGER = 'SALES_MANAGER',
  INVENTORY_MANAGER = 'INVENTORY_MANAGER',
  HR_MANAGER = 'HR_MANAGER'
}

// ===== Type Definitions =====
export interface AuthContext {
  userId: string
  account: string
  email: string
  role: UserRole
  fullName: string
  employeeId: string | null
}

/**
 * 401 Unauthorized Error
 */
export class UnauthorizedError extends Error {
  readonly statusCode = 401
  constructor(message = 'Please log in first') {
    super(message)
    this.name = 'UnauthorizedError'
    Object.setPrototypeOf(this, UnauthorizedError.prototype)
  }
}

/**
 * 403 Forbidden Error
 */
export class ForbiddenError extends Error {
  readonly statusCode = 403
  constructor(message = 'Insufficient permissions to perform this operation') {
    super(message)
    this.name = 'ForbiddenError'
    Object.setPrototypeOf(this, ForbiddenError.prototype)
  }
}

// ===== Auth Method Signatures =====

/**
 * Wrapper that enforces authentication
 */
export declare function requireAuth(): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Wrapper that enforces specific roles
 * @param roles Supports enum values, strings, or arrays of them
 */
export declare function requireRole(
  roles: UserRole | UserRole[] | string | string[]
): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Get the authentication context for the current request
 */
export declare function getAuthContext(): AuthContext

/**
 * Get the current logged-in user ID
 */
export declare function getUserId(): string

/**
 * Get the current logged-in user role
 */
export declare function getRole(): UserRole

/**
 * Sign a JWT Token
 * @param userId User ID
 * @param role User role
 * @param expiresIn Expiration time, defaults to 7 days
 */
export declare function signToken(
  userId: string,
  role: string,
  expiresIn?: string
): Promise<string>

/**
 * Password Hashing
 * @param password Plain text password
 * @returns SHA256 hashed password
 */
export declare function hashPassword(password: string): string

/**
 * Attempt to get the current authentication context (does not throw)
 * @returns AuthContext if logged in, otherwise null
 */
export declare function tryGetAuthContext(): AuthContext | null

/**
 * Standard Response Wrapper
 * Automatically handles try-catch and formatting
 * 
 * @example
 * // Deleting a material purchase (Admin or Inventory Manager)
 * export const deletePurchase = requireRole([UserRole.ADMIN, UserRole.INVENTORY_MANAGER])(
 *   withResult(async (purchaseId: string) => {
 *     await prisma.materialpurchase.delete({ where: { id: purchaseId } })
 *   })
 * )
 *
 * @example
 * // Creating a Sales Order with relational syntax
 * export const createSalesOrder = requireRole(UserRole.SALES_MANAGER)(
 *   withResult(async (input: { customerId: string, orderDate: Date, items: any[] }) => {
 *     const user = getAuthContext();
 *     const order = await prisma.salesorder.create({
 *       data: {
 *         orderCode: `SO-${Date.now()}`,
 *         orderDate: input.orderDate,
 *         customer: { connect: { id: input.customerId } },
 *         createdBy: { connect: { id: user.userId } },
 *         // Nested relation example for items
 *         items: {
 *           create: input.items.map(item => ({
 *             product: { connect: { id: item.productId } },
 *             quantity: item.quantity,
 *             unitPrice: item.unitPrice,
 *             lineTotal: item.quantity * item.unitPrice
 *           }))
 *         }
 *       }
 *     })
 *     return { id: order.id }
 *   })
 * )
 */
export declare function withResult<TArgs extends any[], TData>(
  fn: (...args: TArgs) => Promise<TData>
): (
  ...args: TArgs
) => Promise<TData>