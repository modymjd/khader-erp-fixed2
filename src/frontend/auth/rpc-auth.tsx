'use client'

import { useRouter } from 'next/navigation'
import { useUserSession } from '@/tools/FrontendSession'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { create } from 'zustand'
import { cn } from '@/lib/utils'

/**
 * LOGIN_ROUTE: Adapted to /frontendlogin based on parameters
 */
const LOGIN_ROUTE = '/frontendlogin'

// Auth Dialog state management
interface AuthDialogState {
  isOpen: boolean
  open: () => void
  close: () => void
}

export const useAuthDialog = create<AuthDialogState>((set) => ({
  isOpen: false,
  open: () => set({ isOpen: true }),
  close: () => set({ isOpen: false })
}))

/**
 * getToken: Retrieves the current session token
 * Based on FrontendSession definition
 */
export function getToken(): string | null {
  const session = useUserSession.getState()
  return session.token || null
}

/**
 * clearAuth: Resets the session store to initial state
 */
export function clearAuth(): void {
  useUserSession.getState().reset()
}

/**
 * handleUnauthorized: 401 error handler
 * Clears session and triggers the global dialog if not already on the login page
 */
export function handleUnauthorized(): void {
  clearAuth()
  
  // Prevent dialog if user is already on the login route
  if (typeof window !== 'undefined' && window.location.pathname.includes(LOGIN_ROUTE)) {
    return
  }
  
  useAuthDialog.getState().open()
}

/**
 * AuthExpiredDialog Component
 * Styled according to the "Industrial Carbon" theme:
 * - Carbon void backgrounds
 * - Industrial Amber Gold primary actions
 * - Bento metallic borders
 */
export function AuthExpiredDialog() {
  const router = useRouter()
  const { isOpen, close } = useAuthDialog()

  const handleLogin = () => {
    close()
    router.push(LOGIN_ROUTE)
  }

  return (
    <Dialog open={isOpen} onOpenChange={close}>
      {/* 
         Fixed position: bottom-right per instruction.
         Styling: bg-card (#111827), rounded-base (12px), bento-metal style.
      */}
      <DialogContent 
        className={cn(
          "fixed bottom-4 right-4 left-auto top-auto translate-x-0 translate-y-0",
          "w-[calc(100vw-2rem)] sm:max-w-[380px]",
          "bg-card border-border shadow-card-lg rounded-base transition-base",
          "font-body"
        )}
      >
        <DialogHeader>
          <DialogTitle className="text-foreground font-header text-xl tracking-tight">
            Initialize Login Account
          </DialogTitle>
          <DialogDescription className="text-muted-foreground pt-2">
            You can log in with a test account to experience the platform features and industrial telemetry modules.
          </DialogDescription>
        </DialogHeader>
        
        <DialogFooter className="mt-6 flex gap-3">
          <Button 
            variant="outline" 
            onClick={close}
            className="flex-1 border-border bg-transparent hover:bg-muted text-foreground transition-fast rounded-sm"
          >
            Later
          </Button>
          <Button 
            onClick={handleLogin}
            className={cn(
              "flex-1 bg-primary text-primary-foreground hover:opacity-90 active:scale-[0.98]",
              "shadow-glow transition-fast font-semibold rounded-sm"
            )}
          >
            Log In
          </Button>
        </DialogFooter>

        {/* Decorative scanline effect for theme consistency */}
        <div className="telemetry-scanlines-overlay rounded-base pointer-events-none" />
      </DialogContent>
    </Dialog>
  )
}