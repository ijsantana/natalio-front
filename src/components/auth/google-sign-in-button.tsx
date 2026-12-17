'use client'

import { useState, type Dispatch } from 'react'
import { Button } from '@/components/ui/button'
import { establishSessionWithGoogle } from '@/lib/google-auth'

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="size-5" aria-hidden>
      <path
        fill="#EA4335"
        d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"
      />
      <path
        fill="#4285F4"
        d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z"
      />
      <path
        fill="#FBBC05"
        d="M10.5 28.7A14.5 14.5 0 0 1 9.5 24c0-1.6.3-3.2.8-4.7l-7.9-6.1A24 24 0 0 0 0 24c0 3.9.9 7.5 2.6 10.8l7.9-6.1z"
      />
      <path
        fill="#34A853"
        d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"
      />
    </svg>
  )
}

interface GoogleSignInButtonProps {
  onSuccess: () => void
  onError: Dispatch<string>
}

export function GoogleSignInButton({ onSuccess, onError }: GoogleSignInButtonProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleClick = async () => {
    setIsLoading(true)
    try {
      const result = await establishSessionWithGoogle()
      if (result.ok) {
        onSuccess()
      } else {
        onError(result.message)
      }
    } catch (error) {
      // Firebase deja el motivo en `error.code` (p. ej. auth/unauthorized-domain).
      const code = (error as { code?: unknown } | null)?.code
      onError(
        typeof code === 'string'
          ? `No se pudo iniciar sesión con Google (${code}).`
          : 'No se pudo iniciar sesión con Google.',
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      size="lg"
      disabled={isLoading}
      onClick={() => void handleClick()}
      className="w-full gap-3"
    >
      <GoogleIcon />
      {isLoading ? 'Conectando...' : 'Entrar con Google'}
    </Button>
  )
}
