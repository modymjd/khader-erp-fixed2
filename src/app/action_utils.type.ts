/**
 * Authentication Type Definitions
 * Platform: app
 */

// ===== Enum Definitions =====
export enum UserRole {
  ADMIN = 'ADMIN',
  SALES_MANAGER = 'SALES_MANAGER',
  INVENTORY_MANAGER = 'INVENTORY_MANAGER',
  HR_MANAGER = 'HR_MANAGER',
  EMPLOYEE = 'EMPLOYEE',
}

// ===== Type Definitions =====
export interface AuthContext {
  userId: string; // Matches UUID string in schema
  account: string;
  email: string;
  role: UserRole;
  fullName: string;
  employeeId?: string | null;
}

/**
 * 401 Unauthorized Error
 */
export class UnauthorizedError extends Error {
  readonly statusCode = 401;
  constructor(message = 'Please log in first') {
    super(message);
    this.name = 'UnauthorizedError';
    Object.setPrototypeOf(this, UnauthorizedError.prototype);
  }
}

/**
 * 403 Forbidden Error
 */
export class ForbiddenError extends Error {
  readonly statusCode = 403;
  constructor(message = 'Access denied, insufficient permissions') {
    super(message);
    this.name = 'ForbiddenError';
    Object.setPrototypeOf(this, ForbiddenError.prototype);
  }
}

// ===== Auth Method Signatures =====

/**
 * Wrapper to enforce authentication
 */
export declare function requireAuth(): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Wrapper to enforce specific roles
 * @param roles Supports enum values, strings, or arrays of them
 */
export declare function requireRole(
  roles: UserRole | UserRole[] | string | string[]
): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Get authentication context for the current request
 */
export declare function getAuthContext(): AuthContext;

/**
 * Get current logged-in user ID
 */
export declare function getUserId(): string;

/**
 * Get current logged-in user role
 */
export declare function getRole(): UserRole;

/**
 * Issue JWT Token
 * @param userId User ID (UUID)
 * @param role User role
 * @param expiresIn Expiration, defaults to 7 days
 */
export declare function signToken(
  userId: string,
  role: string,
  expiresIn?: string
): Promise<string>;

/**
 * Password Hashing
 * @param password Plain text password
 * @returns SHA256 hashed password
 */
export declare function hashPassword(password: string): string;

/**
 * Try to get auth context (does not throw)
 * @returns AuthContext if logged in, otherwise null
 */
export declare function tryGetAuthContext(): AuthContext | null;

/**
 * Standard Result Wrapper
 * Automatically handles try-catch for Server Actions
 * 
 * @example
 * export const deleteSalesOrder = requireRole(UserRole.ADMIN)(
 *   withResult(async (id: string) => {
 *     return await prisma.salesorder.delete({ where: { id } })
 *   })
 * )
 *
 * @example
 * // Note: When creating/updating, use relation connection syntax for Foreign Keys.
 * export const createSalesOrder = withResult(async (input: { customerId: string, orderDate: Date }) => {
 *   const ctx = getAuthContext();
 *   const order = await prisma.salesorder.create({
 *     data: {
 *       orderCode: `ORD-${Date.now()}`,
 *       orderDate: input.orderDate,
 *       customer: { connect: { id: input.customerId } },
 *       createdBy: { connect: { id: ctx.userId } },
 *       status: 'DRAFT'
 *     }
 *   })
 *   return { id: order.id }
 * })
 */
export declare function withResult<TArgs extends any[], TData>(
  fn: (...args: TArgs) => Promise<TData>
): (
  ...args: TArgs
) => Promise<TData>;