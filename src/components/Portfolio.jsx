import { useState } from 'react'
import Carrossel from './Carrossel'
import Lightbox from './Lightbox'
import Videos from './Videos'
import { categorias, fotos } from '../data/portfolio'
import { textos } from '../data/textos'

const comFotos = categorias.filter((c) => fotos.some((f) => f.categoria === c.id))

export default function Portfolio() {
  const [filtro, setFiltro] = useState('todas')
  const [aberta, setAberta] = useState(null)
  const visiveis = filtro === 'todas' ? fotos : fotos.filter((f) => f.categoria === filtro)

  return (
    <section id="portfolio" className="portfolio">
      <div className="cabecalho">
        <h2>{textos.portfolio.titulo}</h2>
        <p>{textos.portfolio.subtitulo}</p>
      </div>

      {comFotos.length > 1 && (
        <div className="filtros" role="group" aria-label="Categorias">
          {[{ id: 'todas', nome: 'Todas' }, ...comFotos].map((c) => (
            <button key={c.id} type="button" aria-pressed={filtro === c.id} onClick={() => setFiltro(c.id)}>
              {c.nome}
            </button>
          ))}
        </div>
      )}

      {/* key: volta ao início ao trocar de categoria */}
      <Carrossel key={filtro} fotos={visiveis} aoAbrir={setAberta} pausado={aberta !== null} />

      <Videos />

      {aberta !== null && (
        <Lightbox fotos={visiveis} inicial={aberta} aoFechar={() => setAberta(null)} />
      )}
    </section>
  )
}
