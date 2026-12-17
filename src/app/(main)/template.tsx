/** Se remonta en cada navegación: transición suave entre pantallas (sin animación si se reduce el movimiento). */
export default function MainTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-2 flex flex-1 flex-col duration-300 motion-reduce:animate-none">
      {children}
    </div>
  )
}
