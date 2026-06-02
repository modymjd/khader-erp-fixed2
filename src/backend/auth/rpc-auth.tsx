'use client'

import { useRouter } from 'next/navigation'
import { useAdminSession } from '@/tools/BackendSession'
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

/**
 * Auth Configuration & State Management
 * Language: en-US
 * Theme: Modern Dark (Slate/Industrial)
 */

// Login route from input parameters
const LOGIN_ROUTE = '/backendlogin'

// Dialog state management using Zustand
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
 * Retrieves the current token from the Admin Session
 */
export function getToken(): string | null {
  const session = useAdminSession.getState()
  return session.token || null
}

/**
 * Clears the authentication state (Resets the session)
 */
export function clearAuth(): void {
  useAdminSession.getState().reset()
}

/**
 * Handles 401 Unauthorized responses
 * Logic: Clears cache and triggers the global auth dialog
 */
export function handleUnauthorized(): void {
  clearAuth()
  
  // Prevent dialog if user is already on the login page
  if (typeof window !== 'undefined' && window.location.pathname.includes(LOGIN_ROUTE)) {
    return
  }
  
  useAuthDialog.getState().open()
}

/**
 * AuthExpiredDialog Component
 * Positioned fixed at bottom-right per requirements.
 * Styled with Modern Dark Theme variables.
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
      <DialogContent 
        className="fixed bottom-4 right-4 left-auto top-auto translate-x-0 translate-y-0 w-[90vw] max-w-[400px] bg-card text-card-foreground border-border rounded-lg shadow-md animate-in fade-in slide-in-from-bottom-2"
      >
        <DialogHeader className="space-y-2">
          <DialogTitle className="font-display text-xl font-bold tracking-tight text-foreground">
            Session Expired
          </DialogTitle>
          <DialogDescription className="font-body text-sm text-muted-foreground leading-relaxed">
            Your session has timed out. You can sign in with a test account to continue exploring the management features.
          </DialogDescription>
        </DialogHeader>
        
        <DialogFooter className="mt-4 flex flex-row justify-end gap-3">
          <Button 
            variant="outline" 
            onClick={close}
            className="border-border bg-transparent hover:bg-secondary hover:text-secondary-foreground active:scale-95 transition-all"
          >
            Later
          </Button>
          <Button 
            onClick={handleLogin}
            className="bg-primary text-primary-foreground hover:bg-primary/90 active:scale-95 transition-all shadow-sm font-medium px-6"
          >
            Sign In
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}