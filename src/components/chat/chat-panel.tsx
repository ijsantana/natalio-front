'use client'

import { Loader2, Send, X } from 'lucide-react'
import { useEffect, useRef, useState, type Dispatch } from 'react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { CHAT_MESSAGE_MAX_LENGTH } from '@/constants/chat'
import { useChatPresenceHeartbeat } from '@/hooks/chat/use-chat-presence-heartbeat'
import { useSheetLayout } from '@/hooks/chat/use-sheet-layout'
import { useMessages } from '@/hooks/messages/use-messages'
import { useSendMessage } from '@/hooks/messages/use-send-message'
import { useCurrentUser } from '@/hooks/users/use-current-user'
import { useRecordChatOpen } from '@/hooks/visits/use-record-chat-open'
import { extractErrorMessage } from '@/lib/api/fetchApi'
import { formatMessageTime } from '@/lib/chat/chat-utils'
import { cn } from '@/lib/utils'
import type { ChatMessage } from '@/types/message.types'

/** Si el usuario está a menos de esto del fondo, los mensajes nuevos lo siguen. */
const STICK_TO_BOTTOM_PX = 80

function MessageBubble({ message, own }: { message: ChatMessage; own: boolean }) {
  return (
    <li
      data-slot="chat-message"
      data-own={own}
      className={cn(
        'flex max-w-[85%] flex-col gap-0.5',
        own ? 'items-end self-end' : 'items-start',
      )}
    >
      {!own && <span className="text-muted-foreground px-1 text-xs">{message.userName}</span>}
      <p
        className={cn(
          'rounded-2xl px-3 py-2 text-sm break-words whitespace-pre-wrap',
          own ? 'bg-primary text-primary-foreground rounded-br-sm' : 'bg-muted rounded-bl-sm',
          message.pending && 'opacity-60',
        )}
      >
        {message.message}
      </p>
      <time dateTime={message.date} className="text-muted-foreground px-1 text-[11px]">
        {message.pending ? 'Enviando…' : formatMessageTime(message.date)}
      </time>
    </li>
  )
}

/** Panel de chat: bottom sheet en mobile (sigue al teclado) y popover abajo a la derecha en ≥sm. */
export function ChatPanel({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: Dispatch<boolean>
}) {
  const { user } = useCurrentUser()
  const { data: messages, isLoading, error } = useMessages(open)
  useRecordChatOpen(open)
  useChatPresenceHeartbeat(open)
  const send = useSendMessage()
  const layout = useSheetLayout(open)

  const [draft, setDraft] = useState('')
  const listRef = useRef<HTMLUListElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const nearBottomRef = useRef(true)

  const lastMessage = messages?.at(-1)
  const lastKey = lastMessage ? `${messages?.length}:${lastMessage.id}` : ''

  const scrollToEnd = () => {
    const list = listRef.current
    if (!list) return
    list.scrollTop = list.scrollHeight
  }

  // Al abrir: siempre arranca al final (últimos mensajes visibles).
  useEffect(() => {
    if (!open) return
    nearBottomRef.current = true
    // Doble rAF: espera a que el Dialog y la lista midan bien la altura.
    const id = requestAnimationFrame(() => {
      requestAnimationFrame(scrollToEnd)
    })
    return () => cancelAnimationFrame(id)
  }, [open])

  // Sigue al último mensaje si estaba al fondo o si el último lo escribí yo.
  useEffect(() => {
    if (!open) return
    const mine = lastMessage?.userId != null && lastMessage.userId === user?.id
    if (nearBottomRef.current || mine) {
      // Tras cargar / pintar mensajes la altura crece: scrollear en el siguiente frame.
      const id = requestAnimationFrame(scrollToEnd)
      return () => cancelAnimationFrame(id)
    }
  }, [lastKey, lastMessage?.userId, user?.id, open])

  const handleScroll = () => {
    const list = listRef.current
    if (!list) return
    nearBottomRef.current =
      list.scrollHeight - list.scrollTop - list.clientHeight < STICK_TO_BOTTOM_PX
  }

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    const text = draft.trim()
    if (text === '') return
    setDraft('')
    nearBottomRef.current = true
    send.mutate(text, {
      // Si falla, el mensaje optimista se quita y devolvemos el texto al input.
      onError: () => setDraft((current) => (current === '' ? text : current)),
    })
  }

  const style = layout
    ? ({
        '--sheet-bottom': `${layout.bottom}px`,
        '--sheet-height': `${layout.height}px`,
      } as React.CSSProperties)
    : undefined

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-slot="chat-panel"
        aria-describedby={undefined}
        style={style}
        onOpenAutoFocus={(event) => {
          // Foco directo al input para poder escribir sin un toque extra.
          event.preventDefault()
          inputRef.current?.focus()
        }}
        className={cn(
          'top-auto right-0 left-0 flex w-full max-w-none translate-x-0 translate-y-0 flex-col gap-0 rounded-b-none p-0',
          'bottom-(--sheet-bottom,0px) h-(--sheet-height,min(80dvh,40rem))',
          'sm:right-4 sm:bottom-20 sm:left-auto sm:h-[32rem] sm:max-w-sm sm:rounded-lg',
        )}
      >
        <DialogHeader className="flex-row items-center justify-between border-b px-4 py-2">
          <DialogTitle>Chat</DialogTitle>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Cerrar chat"
            onClick={() => onOpenChange(false)}
          >
            <X />
          </Button>
        </DialogHeader>

        <ul
          ref={listRef}
          role="log"
          aria-live="polite"
          aria-label="Mensajes"
          onScroll={handleScroll}
          data-slot="chat-list"
          className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain p-4"
        >
          {isLoading && <li className="text-muted-foreground text-sm">Cargando…</li>}
          {error !== null && (
            <li role="alert" className="text-destructive text-sm">
              {extractErrorMessage(error)}
            </li>
          )}
          {messages?.length === 0 && (
            <li className="text-muted-foreground text-center text-sm">
              Todavía no hay mensajes. ¡Escribí el primero!
            </li>
          )}
          {messages?.map((message) => (
            <MessageBubble
              key={message.id}
              message={message}
              own={message.userId !== null && message.userId === user?.id}
            />
          ))}
        </ul>

        {send.error && (
          <p role="alert" className="text-destructive px-4 pb-1 text-xs">
            No se pudo enviar: {extractErrorMessage(send.error)}
          </p>
        )}
        <form
          onSubmit={handleSubmit}
          className="flex items-center gap-2 border-t p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]"
        >
          <input
            ref={inputRef}
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            maxLength={CHAT_MESSAGE_MAX_LENGTH}
            placeholder="Escribí un mensaje"
            aria-label="Mensaje"
            autoComplete="off"
            enterKeyHint="send"
            className="border-input bg-background focus-visible:ring-ring/50 h-11 min-w-0 flex-1 rounded-md border px-3 text-base outline-none focus-visible:ring-[3px]"
          />
          <Button type="submit" size="icon" aria-label="Enviar" disabled={draft.trim() === ''}>
            {send.isPending ? <Loader2 className="animate-spin" /> : <Send />}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
