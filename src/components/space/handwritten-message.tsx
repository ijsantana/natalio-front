/** Bloques de texto manuscrito (párrafos separados por línea en blanco). */
export function HandwrittenMessage({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div
      className={`font-handwritten mx-auto flex w-full max-w-[33rem] flex-col gap-4 text-justify text-2xl leading-snug hyphens-auto ${className}`}
    >
      {text.split('\n\n').map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </div>
  )
}
