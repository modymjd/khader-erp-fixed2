/**
 * Authentication Type Definitions
 * Platform: frontend
 */

// ===== Enum Definitions =====

/**
 * User roles permitted for the frontend platform.
 * Based on platform_user_role: EMPLOYEE
 */
export enum UserRole {
  EMPLOYEE = 'EMPLOYEE',
}

// ===== Type Definitions =====

export interface AuthContext {
  /**
   * Primary key from accountuser table (UUID)
   */
  userId: string
  /**
   * User's account name
   */
  username: string
  /**
   * User's email address
   */
  email: string
  /**
   * Assigned role
   */
  role: UserRole
  /**
   * Display name of the user
   */
  fullName: string
  /**
   * Linked employee record ID if applicable
   */
  employeeId?: string | null
}

/**
 * 401 Unauthorized Error
 */
export class UnauthorizedError extends Error {
  readonly statusCode = 401
  constructor(message = 'Please log in first.') {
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
  constructor(message = 'Permission denied. You do not have sufficient privileges to perform this action.') {
    super(message)
    this.name = 'ForbiddenError'
    Object.setPrototypeOf(this, ForbiddenError.prototype)
  }
}

// ===== Authorization Method Signatures =====

/**
 * Wrapper to enforce authentication.
 * Throws UnauthorizedError if the user is not logged in.
 */
export declare function requireAuth(): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Wrapper to enforce specific roles.
 * @param roles Supported enum values or strings, e.g., UserRole.EMPLOYEE or 'EMPLOYEE'
 */
export declare function requireRole(
  roles: UserRole | UserRole[] | string | string[]
): <TArgs extends any[], TReturn>(
  fn: (...args: TArgs) => Promise<TReturn>
) => (...args: TArgs) => Promise<TReturn>;

/**
 * Retrieves the authentication context for the current request.
 * Throws UnauthorizedError if not found.
 */
export declare function getAuthContext(): AuthContext

/**
 * Retrieves the current logged-in user's ID.
 */
export declare function getUserId(): string

/**
 * Retrieves the current logged-in user's role.
 */
export declare function getRole(): UserRole

/**
 * Issues a JWT Token.
 * @param userId User UUID
 * @param role User role string
 * @param expiresIn Expiration time, defaults to '7d'
 */
export declare function signToken(
  userId: string,
  role: string,
  expiresIn?: string
): Promise<string>

/**
 * Password hashing.
 * @param password Plain text password
 * @returns Hashed password string
 */
export declare function hashPassword(password: string): string

/**
 * Attempts to retrieve the current auth context without throwing an error.
 * @returns AuthContext if logged in, otherwise null.
 */
export declare function tryGetAuthContext(): AuthContext | null

/**
 * Standard Result Wrapper.
 * Automatically handles try-catch and formats responses.
 * 
 * @example
 * // Record personal attendance
 * export const clockIn = requireRole(UserRole.EMPLOYEE)(
 *   withResult(async (locationData: string) => {
 *     const ctx = getAuthContext();
 *     const record = await prisma.attendance.create({
 *       data: {
 *         employee: { connect: { id: ctx.employeeId! } },
 *         attendanceDate: new Date(),
 *         checkInAt: new Date(),
 *         status: 'PRESENT',
 *         method: 'SELF_SERVICE',
 *         notes: `Clocked in via frontend: ${locationData}`
 *       }
 *     })
 *     return record;
 *   })
 * )
 *
 * @example
 * // Note: For create/update, use relation syntax `xxx: { connect: { id } }` 
 * // for Foreign Keys defined with @relation in Schema.
 * export const createSalesOrder = withResult(async (input: { customerId: string, items: any[] }) => {
 *   const ctx = getAuthContext();
 *   const order = await prisma.salesorder.create({
 *     data: {
 *       orderCode: `SO-${Date.now()}`,
 *       orderDate: new Date(),
 *       customer: { connect: { id: input.customerId } },
 *       createdBy: { connect: { id: ctx.userId } },
 *       status: 'DRAFT'
 *     }
 *   })
 *   return { orderId: order.id }
 * })
 */
export declare function withResult<TArgs extends any[], TData>(
  fn: (...args: TArgs) => Promise<TData>
): (
  ...args: TArgs
) => Promise<TData>