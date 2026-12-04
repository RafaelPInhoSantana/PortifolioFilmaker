import { useEffect } from 'react'

// Faz os blocos surgirem suavemente quando entram na tela.
export default function useRevelar() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const alvos = document.querySelectorAll(
      '.sobre > *, .cabecalho, .carrossel, .videos, .servicos h2, .servicos li, .contato > *, .links ul li',
    )
    const observador = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue
        e.target.classList.add('visto')
        observador.unobserve(e.target)
      }
    }, { threshold: 0.12 })
    alvos.forEach((el) => {
      el.classList.add('revelar')
      observador.observe(el)
    })
    return () => observador.disconnect()
  }, [])
}
