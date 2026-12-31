'use client'

import { MessageCircle } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'
import { CalendarSection } from '@/components/calendar/calendar-section'
import { ChatPanel } from '@/components/chat/chat-panel'
import { GalleryCarousel } from '@/components/gallery/gallery-carousel'
import { PublicationsSection } from '@/components/publications/publications-section'
import { CandleGameDialog } from '@/components/space/candle-game-dialog'
import { HandwrittenMessage } from '@/components/space/handwritten-message'
import { LetterDialog } from '@/components/space/letter-dialog'
import { QuizSection } from '@/components/space/quiz-section'
import { SpaceIndex } from '@/components/space/space-index'
import { SurveyDialog } from '@/components/survey/survey-dialog'
import { TripsSection } from '@/components/trips/trips-section'
import { Button } from '@/components/ui/button'
import {
  GAME_INTRO_MESSAGE,
  CALENDAR_INTRO_MESSAGE,
  CALENDAR_TITLE,
  CANDLE_GAME_BUTTON_LABEL,
  CANDLE_GAME_MAX_SCORE_LABEL,
  GALLERY_TITLE,
  GAMES_TITLE,
  INITIAL_MESSAGE,
  LETTER_BUTTON_LABEL,
  PUBLICATION_INTRO_MESSAGE,
  PUBLICATIONS_TITLE,
  SURVEY_INTRO_MESSAGE,
  SURVEY_OUTRO_MESSAGE,
  TRIVIA_BUTTON_LABEL,
} from '@/constants/messages'
import { MEN_TEST } from '@/constants/men-test'
import { NATALI_TEST } from '@/constants/natali-test'
import { SPACE_SECTION_IDS } from '@/constants/space-index'
import { useMaxCandleScore } from '@/hooks/candle-scores/use-max-candle-score'
import { useOtherInChat } from '@/hooks/chat/use-other-in-chat'
import { TRIVIA_PATH } from '@/lib/flow/flow-stages'
import { useRecordSpaceVisit } from '@/hooks/visits/use-record-space-visit'

/**
 * Pantalla final: bienvenida, carta en modal, galería, publicaciones, calendario, encuesta y chat.
 */
export function SpaceScreen() {
  useRecordSpaceVisit()
  const [chatOpen, setChatOpen] = useState(false)
  const [surveyOpen, setSurveyOpen] = useState(false)
  const [letterOpen, setLetterOpen] = useState(false)
  const [candleGameOpen, setCandleGameOpen] = useState(false)
  const maxScoreQuery = useMaxCandleScore()
  const maxScore = maxScoreQuery.data?.maxScore ?? 0
  const otherInChat = useOtherInChat().data?.otherInChat === true

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-6 p-4 sm:p-6">
      <SpaceIndex />

      <section
        id={SPACE_SECTION_IDS.home}
        data-slot="initial-message"
        aria-label="Bienvenida"
        className="flex flex-col items-center gap-4"
      >
        <HandwrittenMessage text={INITIAL_MESSAGE} />
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button type="button" onClick={() => setLetterOpen(true)}>
            {LETTER_BUTTON_LABEL}
          </Button>
          <Button type="button" variant="outline" asChild>
            <Link href={TRIVIA_PATH}>{TRIVIA_BUTTON_LABEL}</Link>
          </Button>
        </div>
      </section>

      {/* Separador entre las publicaciones y el texto del calendario. */}
      <hr data-slot="gallery-divider" className="border-border my-6 w-full" />

      <section
        id={SPACE_SECTION_IDS.games}
        data-slot="games"
        aria-label={GAMES_TITLE}
        className="flex flex-col items-center gap-4"
      >
        <h2 className="font-handwritten text-center text-3xl text-balance sm:text-4xl">
          {GAMES_TITLE}
        </h2>
        <p className="font-handwritten text-center text-2xl text-balance">{GAME_INTRO_MESSAGE}</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Button type="button" variant="secondary" onClick={() => setCandleGameOpen(true)}>
            {CANDLE_GAME_BUTTON_LABEL}
          </Button>
        </div>
        <p data-slot="candle-game-max-score" className="text-muted-foreground text-center text-sm">
          {CANDLE_GAME_MAX_SCORE_LABEL}: {maxScore}
        </p>
      </section>

      <hr data-slot="gallery-divider" className="border-border my-6 w-full" />

      <QuizSection quiz={MEN_TEST} />

      {/* Separador entre las publicaciones y el texto del calendario. */}
      <hr data-slot="gallery-divider" className="border-border my-6 w-full" />

      <QuizSection quiz={NATALI_TEST} />

      {/* Separador entre las publicaciones y el texto del calendario. */}
      <hr data-slot="gallery-divider" className="border-border my-6 w-full" />

      <div id={SPACE_SECTION_IDS.gallery} className="flex flex-col gap-6">
        <h2 className="font-handwritten text-center text-3xl text-balance sm:text-4xl">
          {GALLERY_TITLE}
        </h2>
        <GalleryCarousel />
      </div>

      {/* Separador entre la galería y el intro de publicaciones. */}
      <hr data-slot="gallery-divider" className="border-border my-6 w-full" />

      <section
        id={SPACE_SECTION_IDS.publications}
        data-slot="publication-intro"
        aria-label="Texto de publicaciones"
        className="flex flex-col items-center gap-4"
      >
        <h2 className="font-handwritten text-center text-3xl text-balance sm:text-4xl">
          {PUBLICATIONS_TITLE}
        </h2>
        <p className="font-handwritten text-center text-2xl text-balance">
          {PUBLICATION_INTRO_MESSAGE}
        </p>
      </section>

      <PublicationsSection />

      {/* Separador entre las publicaciones y el texto del calendario. */}
      <hr data-slot="gallery-divider" className="border-border my-6 w-full" />

      <div id={SPACE_SECTION_IDS.trips}>
        <TripsSection />
      </div>

      {/* Separador entre las fotos y el texto del calendario. */}
      <hr data-slot="gallery-divider" className="border-border my-6 w-full" />

      <section
        id={SPACE_SECTION_IDS.calendar}
        data-slot="calendar-intro"
        aria-label="Texto del calendario"
        className="flex flex-col items-center gap-4"
      >
        <h2 className="font-handwritten text-center text-3xl text-balance sm:text-4xl">
          {CALENDAR_TITLE}
        </h2>
        <p className="font-handwritten text-center text-2xl text-balance">
          {CALENDAR_INTRO_MESSAGE}
        </p>
      </section>

      <CalendarSection />

      <hr data-slot="gallery-divider" className="border-border my-6 w-full" />

      <section
        id={SPACE_SECTION_IDS.survey}
        data-slot="survey-section"
        className="flex flex-col items-center gap-4 pt-2 pb-16"
      >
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
        aria-label={otherInChat ? 'Chat. La otra persona está en el chat' : 'Chat'}
        onClick={() => setChatOpen(true)}
        className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 size-12 overflow-visible rounded-full shadow-lg"
      >
        <MessageCircle className="size-6" />
        {otherInChat && (
          <span
            data-slot="chat-presence"
            aria-hidden="true"
            className="ring-background absolute top-0 right-0 size-3.5 rounded-full bg-green-600 ring-2"
          />
        )}
      </Button>

      <ChatPanel open={chatOpen} onOpenChange={setChatOpen} />
      <SurveyDialog open={surveyOpen} onOpenChange={setSurveyOpen} />
      <LetterDialog open={letterOpen} onOpenChange={setLetterOpen} />
      <CandleGameDialog open={candleGameOpen} onOpenChange={setCandleGameOpen} />
    </main>
  )
}
