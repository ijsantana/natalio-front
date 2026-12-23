'use client'

import { useEffect, useRef, useState, type Dispatch } from 'react'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  CANDLE_GAME_DIALOG_TITLE,
  CANDLE_GAME_PLAY_AGAIN_LABEL,
  CANDLE_GAME_SCORE_LABEL,
  CANDLE_GAME_TIME_LABEL,
} from '@/constants/messages'
import { useSubmitCandleScore } from '@/hooks/candle-scores/use-submit-candle-score'
import { extractErrorMessage } from '@/lib/api/fetchApi'
import {
  remainingMs,
  snuffCandle,
  startCandleGame,
  tickCandleGame,
  type CandleGameState,
} from '@/lib/candle-game/candle-game'
import { cn } from '@/lib/utils'

const TICK_MS = 50

/** Modal del juego de velas: 6 velas, apagador fijo y ronda de 30 s. */
export function CandleGameDialog({
  open,
  onOpenChange,
}: {
  open: boolean
  onOpenChange: Dispatch<boolean>
}) {
  const submit = useSubmitCandleScore()
  const [game, setGame] = useState<CandleGameState>(() => startCandleGame(Date.now()))
  const [now, setNow] = useState(() => Date.now())
  const savedRef = useRef(false)

  useEffect(() => {
    if (!open) return
    const started = Date.now()
    setGame(startCandleGame(started))
    setNow(started)
    savedRef.current = false
    submit.reset()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- solo al abrir
  }, [open])

  useEffect(() => {
    if (!open || game.finished) return
    const id = window.setInterval(() => {
      const t = Date.now()
      setNow(t)
      setGame((current) => tickCandleGame(current, t))
    }, TICK_MS)
    return () => window.clearInterval(id)
  }, [open, game.finished])

  useEffect(() => {
    if (!open || !game.finished || savedRef.current) return
    savedRef.current = true
    submit.mutate({ score: game.score })
  }, [open, game.finished, game.score, submit])

  const secondsLeft = Math.ceil(remainingMs(game, now) / 1000)

  const playAgain = () => {
    const started = Date.now()
    setGame(startCandleGame(started))
    setNow(started)
    savedRef.current = false
    submit.reset()
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-describedby={undefined}
        data-slot="candle-game-dialog"
        className="flex max-h-[92dvh] w-full max-w-[calc(100%-1rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl"
      >
        <DialogHeader className="border-b px-4 py-3">
          <DialogTitle>{CANDLE_GAME_DIALOG_TITLE}</DialogTitle>
        </DialogHeader>

        <div
          className="relative min-h-0 flex-1 overflow-y-auto bg-cover bg-center"
          style={{ backgroundImage: "url('/fondo.JPEG')" }}
        >
          <div className="flex items-center justify-between gap-3 px-3 pt-3 text-sm font-medium text-white drop-shadow sm:px-4 sm:text-base">
            <p>
              {CANDLE_GAME_TIME_LABEL}: {game.finished ? 0 : secondsLeft}s
            </p>
            <p>
              {CANDLE_GAME_SCORE_LABEL}: {game.score}
            </p>
          </div>

          <div className="relative grid grid-cols-3 gap-2 px-3 pt-2 pb-24 sm:gap-4 sm:px-6 sm:pb-28">
            {game.candles.map((candle, index) => {
              const lit = candle.phase === 'lit'
              return (
                <button
                  key={index}
                  type="button"
                  disabled={game.finished || !lit}
                  aria-label={lit ? `Apagar vela ${index + 1}` : `Vela ${index + 1} apagada`}
                  onClick={() => {
                    const t = Date.now()
                    setNow(t)
                    setGame((current) => snuffCandle(current, index, t))
                  }}
                  className={cn(
                    'touch-manipulation rounded-md p-1 select-none focus-visible:ring-2 focus-visible:ring-white/80 focus-visible:outline-none',
                    lit && !game.finished ? 'cursor-pointer' : 'cursor-default',
                  )}
                >
                  {/* Recorte del PNG: el archivo tiene mucho margen transparente. */}
                  <span className="relative mx-auto block aspect-[479/991] h-24 overflow-hidden sm:h-36">
                    {/* eslint-disable-next-line @next/next/no-img-element -- assets estáticos de /public */}
                    <img
                      src={lit ? '/vela-encendida.PNG' : '/vela-apagada.PNG'}
                      alt=""
                      draggable={false}
                      className="absolute top-[-8.9%] left-[-40.1%] h-auto w-[180.4%] max-w-none"
                    />
                  </span>
                </button>
              )
            })}
            <span className="pointer-events-none absolute right-2 bottom-2 block aspect-[770/647] h-20 overflow-hidden sm:right-4 sm:bottom-3 sm:h-28">
              {/* eslint-disable-next-line @next/next/no-img-element -- assets estáticos de /public */}
              <img
                src="/apagador-de-vela.PNG"
                alt="Apagador de velas"
                draggable={false}
                className="absolute top-[-27.8%] left-[-17.3%] h-auto w-[133%] max-w-none"
              />
            </span>
          </div>

          {game.finished ? (
            <div className="absolute inset-x-0 bottom-0 bg-black/55 px-4 py-3 text-center text-white">
              <p className="text-lg font-semibold">
                {CANDLE_GAME_SCORE_LABEL}: {game.score}
              </p>
              {submit.isError ? (
                <p className="mt-1 text-sm text-red-200">{extractErrorMessage(submit.error)}</p>
              ) : null}
            </div>
          ) : null}
        </div>

        <DialogFooter className="border-t px-4 py-3">
          {game.finished ? (
            <Button type="button" onClick={playAgain}>
              {CANDLE_GAME_PLAY_AGAIN_LABEL}
            </Button>
          ) : null}
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
            Cerrar
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
