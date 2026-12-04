import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Foto from './Foto'

export default function Lightbox({ fotos, inicial, aoFechar }) {
  const [palco, embla] = useEmblaCarousel({ loop: true, startIndex: inicial })
  const [i, setI] = useState(inicial)
  const dialogo = useRef(null)

  // useLayoutEffect: o diálogo precisa estar visível antes de o carrossel medir o tamanho.
  useLayoutEffect(() => {
    const el = dialogo.current
    if (!el.open) el.showModal() // prende o foco e fecha com Esc
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  useEffect(() => {
    if (!embla) return
    const escolher = () => setI(embla.selectedScrollSnap())
    embla.on('select', escolher)
    return () => { embla.off('select', escolher) }
  }, [embla])

  return (
    <dialog
      ref={dialogo}
      className="lightbox"
      aria-label="Foto ampliada"
      onClose={aoFechar}
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') embla.scrollPrev()
        if (e.key === 'ArrowRight') embla.scrollNext()
      }}
    >
      <button type="button" className="fechar" onClick={aoFechar} aria-label="Fechar">×</button>
      <div className="lightbox-janela" ref={palco}>
        <div className="lightbox-trilho">
          {fotos.map((f) => (
            <div key={f.arquivo} onClick={(e) => e.target === e.currentTarget && aoFechar()}>
              <Foto arquivo={f.arquivo} alt={f.alt} />
            </div>
          ))}
        </div>
      </div>
      {fotos.length > 1 && (
        <div className="lightbox-nav">
          <button type="button" onClick={() => embla.scrollPrev()} aria-label="Foto anterior">←</button>
          <span aria-live="polite">{i + 1} / {fotos.length}</span>
          <button type="button" onClick={() => embla.scrollNext()} aria-label="Próxima foto">→</button>
        </div>
      )}
    </dialog>
  )
}
