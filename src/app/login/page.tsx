'use client'

import { useState } from 'react'
import { GoogleSignInButton } from '@/components/auth/google-sign-in-button'
import { useRecordLoginPageVisit } from '@/hooks/visits/use-record-login-page-visit'
import { clearReachedStage } from '@/lib/flow/flow-storage'

export default function LoginPage() {
  useRecordLoginPageVisit()
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  return (
    <main className="flex min-h-dvh items-center justify-center p-6">
      <div className="flex w-full max-w-sm flex-col items-stretch gap-4 text-center">
        {/*     <h1 className="text-xl font-semibold">Solo se admite el acceso a Natalia Varela</h1> */}
        <h1 className="text-xl font-semibold">null</h1>
        <p className="text-muted-foreground text-sm">Ingresá con tu cuenta de Google</p>

        <GoogleSignInButton
          onError={setErrorMessage}
          onSuccess={() => {
            setErrorMessage(null)
            // Cada inicio de sesión rehace el flujo desde la primera pantalla.
            clearReachedStage()
            globalThis.location.assign('/')
          }}
        />

        {errorMessage && (
          <p role="alert" className="bg-destructive/10 text-destructive rounded-md p-3 text-sm">
            {errorMessage}
          </p>
        )}
      </div>
    </main>
  )
}
