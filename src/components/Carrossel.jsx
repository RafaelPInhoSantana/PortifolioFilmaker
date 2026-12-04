import { useCallback, useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import Foto from './Foto'
import manifesto from '../data/fotos.gerado.json'

const semAnimacao = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Carrossel({ fotos, aoAbrir, pausado }) {
  // Com poucas fotos, repete a lista para o giro infinito funcionar em telas largas.
  const copias = fotos.length > 1 ? Math.ceil(9 / fotos.length) : 1
  const slides = Array.from({ length: copias }, () => fotos).flat()

  const [palco, embla] = useEmblaCarousel({ loop: fotos.length > 1, align: 'center', duration: 28, skipSnaps: true, breakpoints: { '(min-width: 860px)': { duration: 42 } } })
  const raiz = useRef(null)
  const [atual, setAtual] = useState(0)
  const [tocando, setTocando] = useState(() => !semAnimacao())
  const [mouseEmCima, setMouseEmCima] = useState(false)
  const [visivel, setVisivel] = useState(false)
  const [arrastando, setArrastando] = useState(false)

  const indice = atual % fotos.length

  // Escala, esmaecimento e paralaxe conforme a distância do centro.
  const efeitos = useCallback((api) => {
    const caixa = api.rootNode().getBoundingClientRect()
    const centro = caixa.left + caixa.width / 2
    const medidas = api.slideNodes().map((no) => {
      const r = no.getBoundingClientRect()
      return [no, (r.left + r.width / 2 - centro) / r.width]
    })
    const parado = semAnimacao()
    for (const [no, d] of medidas) {
      no.style.setProperty('--d', parado ? 0 : Math.max(-1, Math.min(1, d)).toFixed(4))
    }
  }, [])

  useEffect(() => {
    if (!embla) return
    const escolher = () => setAtual(embla.selectedScrollSnap())
    const pegar = () => {
      setArrastando(true)
      setTocando(false)
    }
    const soltar = () => setArrastando(false)
    escolher()
    efeitos(embla)
    embla.on('select', escolher).on('reInit', escolher).on('reInit', efeitos).on('scroll', efeitos)
      .on('pointerDown', pegar).on('pointerUp', soltar)
    return () => {
      embla.off('select', escolher).off('reInit', escolher).off('reInit', efeitos).off('scroll', efeitos)
        .off('pointerDown', pegar).off('pointerUp', soltar)
    }
  }, [embla, efeitos])

  // Só passa sozinho quando o carrossel está na tela.
  useEffect(() => {
    const observador = new IntersectionObserver(([e]) => setVisivel(e.isIntersecting), { threshold: 0.4 })
    observador.observe(raiz.current)
    return () => observador.disconnect()
  }, [])

  const correndo = tocando && visivel && !mouseEmCima && !arrastando && !pausado

  const mover = (direcao) => {
    setTocando(false)
    if (direcao < 0) embla.scrollPrev()
    else embla.scrollNext()
  }

  const irPara = (i) => {
    setTocando(false)
    // vai para a cópia mais próxima da foto escolhida
    const total = slides.length
    const distancia = (n) => Math.min(Math.abs(n - atual), total - Math.abs(n - atual))
    const opcoes = Array.from({ length: copias }, (_, c) => i + c * fotos.length)
    embla.scrollTo(opcoes.sort((a, b) => distancia(a) - distancia(b))[0])
  }

  return (
    <div
      ref={raiz}
      className="carrossel"
      aria-roledescription="carrossel"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') mover(-1)
        if (e.key === 'ArrowRight') mover(1)
      }}
    >
      {/* fundo desfocado que acompanha a foto atual */}
      <div className="ambiente" aria-hidden="true">
        {fotos.map((f, i) => (
          <img key={f.arquivo} className={i === indice ? 'ativa' : ''} src={manifesto[f.arquivo]?.[0].fundo} alt="" />
        ))}
      </div>

      <div
        className="palco"
        onPointerEnter={(e) => e.pointerType === 'mouse' && setMouseEmCima(true)}
        onPointerLeave={() => setMouseEmCima(false)}
      >
        <div className="janela" ref={palco}>
          <ul className="trilho">
            {slides.map((f, i) => (
              <li key={i} className={i === atual ? 'ativo' : ''} aria-hidden={i !== atual}>
                <button
                  type="button"
                  tabIndex={i === atual ? 0 : -1}
                  onClick={() => {
                    if (i === atual) return aoAbrir(i % fotos.length)
                    setTocando(false)
                    embla.scrollTo(i)
                  }}
                  aria-label={`Ampliar: ${f.alt}`}
                >
                  <Foto arquivo={f.arquivo} alt={f.alt} sizes="(min-width: 860px) 440px, 80vw" prioridade />
                  <span className="ampliar" aria-hidden="true">Toque para ampliar</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <button type="button" className="seta anterior" onClick={() => mover(-1)} aria-label="Foto anterior">←</button>
        <button type="button" className="seta proxima" onClick={() => mover(1)} aria-label="Próxima foto">→</button>
      </div>

      <p className="legenda" key={indice}>{fotos[indice].alt}</p>

      <div className="controles">
        <button type="button" className="pausa" onClick={() => setTocando((v) => !v)} aria-label={tocando ? 'Pausar apresentação' : 'Iniciar apresentação'}>
          {tocando ? '❚❚' : '▶︎'}
        </button>
        <div className="pontos">
          {fotos.map((f, i) => (
            <button key={f.arquivo} type="button" onClick={() => irPara(i)} aria-label={`Ir para a foto ${i + 1}`} aria-current={indice === i}>
              <span>
                {indice === i && tocando && (
                  // quando a barra enche, passa para a próxima foto
                  <i key={atual} style={{ animationPlayState: correndo ? 'running' : 'paused' }} onAnimationEnd={() => embla.scrollNext()} />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
