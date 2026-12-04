import { useEffect } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Sobre from './components/Sobre'
import Portfolio from './components/Portfolio'
import Servicos from './components/Servicos'
import Contato from './components/Contato'
import LinksPreto from './components/LinksPreto'
import { nomeExibido } from './data/links'
import { perfil } from './data/perfil'
import useRevelar from './components/useRevelar'

export default function App() {
  useRevelar()

  useEffect(() => {
    document.title = perfil.nome ? `${perfil.nome} · ${perfil.funcao}` : `${nomeExibido} · Portfólio`
    // Permite abrir direto em uma seção (ex.: seusite.com/#links na bio).
    const alvo = document.getElementById(window.location.hash.slice(1))
    alvo?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sobre />
        <Portfolio />
        <Servicos />
        <Contato />
      </main>
      <LinksPreto />
    </>
  )
}
