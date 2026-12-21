import type { Metadata, Viewport } from 'next'
import { Caveat, Geist, Geist_Mono, Pacifico } from 'next/font/google'
import './globals.css'
import { APP_TITLE } from '@/constants/messages'
import { SessionIdleGuard } from '@/components/auth/session-idle-guard'
import { SiteHeader } from '@/components/layout/site-header'
import { QueryProvider } from '@/providers/query-client'
import { AuthSessionProvider } from '@/providers/session-provider'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

/** Tipografía del título del header (Natalio-App). */
const titleFont = Pacifico({
  variable: '--font-title',
  subsets: ['latin'],
  weight: '400',
})

/** Tipografía de los mensajes largos (cursiva, estilo escrito a mano): pantalla de inicio y espacio compartido. */
const messageFont = Caveat({
  variable: '--font-message',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: APP_TITLE,
  description: APP_TITLE,
}

export const viewport: Viewport = {
  /** Barra del navegador móvil acorde al fondo oscuro. */
  themeColor: '#1a1416',
  colorScheme: 'dark',
  width: 'device-width',
  initialScale: 1,
  /** Usa toda la pantalla (notch) y respeta las safe areas con env(safe-area-inset-*). */
  viewportFit: 'cover',
  /** El teclado virtual reduce el viewport en vez de tapar el contenido (input del chat). */
  interactiveWidget: 'resizes-content',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${titleFont.variable} ${messageFont.variable} flex min-h-dvh flex-col antialiased`}
      >
        <AuthSessionProvider>
          <SessionIdleGuard />
          <QueryProvider>
            <SiteHeader />
            {children}
          </QueryProvider>
        </AuthSessionProvider>
      </body>
    </html>
  )
}
