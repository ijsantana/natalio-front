'use client'

import { MessageCircle } from 'lucide-react'
import { useState } from 'react'
import { CalendarSection } from '@/components/calendar/calendar-section'
import { ChatPanel } from '@/components/chat/chat-panel'
import { GalleryCarousel } from '@/components/gallery/gallery-carousel'
import { SurveyDialog } from '@/components/survey/survey-dialog'
import { Button } from '@/components/ui/button'
import {
  CALENDAR_INTRO_MESSAGE,
  FINAL_MESSAGE,
  SURVEY_INTRO_MESSAGE,
  SURVEY_OUTRO_MESSAGE,
} from '@/constants/messages'
import { useRecordSpaceVisit } from '@/hooks/visits/use-record-space-visit'

/**
 * Pantalla final: mensaje, galería, texto, calendario de planes, encuesta de satisfacción y chat.
 */
export function SpaceScreen() {
  useRecordSpaceVisit()
  const [chatOpen, setChatOpen] = useState(false)
  const [surveyOpen, setSurveyOpen] = useState(false)

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 p-4 sm:p-6">
      <section data-slot="final-message" aria-label="Mensaje final">
        <div className="font-handwritten mx-auto flex w-full max-w-[33rem] flex-col gap-4 text-justify text-2xl leading-snug hyphens-auto">
          {FINAL_MESSAGE.split('\n\n').map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <GalleryCarousel />

      {/* Separador entre las fotos y el texto del calendario. */}
      <hr data-slot="gallery-divider" className="border-border my-6 w-full" />

      <section data-slot="calendar-intro" aria-label="Texto del calendario">
        <p className="font-handwritten text-center text-2xl text-balance">
          {CALENDAR_INTRO_MESSAGE}
        </p>
      </section>

      <CalendarSection />

      {/* Separador entre las fotos y el texto del calendario. */}
      <hr data-slot="gallery-divider" className="border-border my-6 w-full" />

      <section data-slot="survey-section" className="flex flex-col items-center gap-4 pt-2 pb-16">
        <p className="font-handwritten text-center text-2xl text-balance">{SURVEY_INTRO_MESSAGE}</p>
        <Button type="button" variant="destructive" onClick={() => setSurveyOpen(true)}>
          Encuesta de satisfacción
        </Button>
        <p className="text-muted-foreground font-handwritten text-center text-2xl text-balance whitespace-pre-line">
          {SURVEY_OUTRO_MESSAGE}
        </p>
      </section>

      {/* Ícono de chat fijo (abajo a la derecha); el reproductor ocupa la esquina opuesta. */}
      <Button
        data-slot="chat-icon"
        type="button"
        size="icon"
        aria-label="Chat"
        onClick={() => setChatOpen(true)}
        className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 size-12 rounded-full shadow-lg"
      >
        <MessageCircle className="size-6" />
      </Button>

      <ChatPanel open={chatOpen} onOpenChange={setChatOpen} />
      <SurveyDialog open={surveyOpen} onOpenChange={setSurveyOpen} />
    </main>
  )
}
