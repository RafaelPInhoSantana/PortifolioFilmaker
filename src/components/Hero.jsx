import Foto from './Foto'
import { textos } from '../data/textos'
import { perfil } from '../data/perfil'

export default function Hero() {
  const { hero } = textos
  return (
    <section id="inicio" className="hero">
      <div className="hero-foto">
        <Foto arquivo={hero.foto} alt={hero.alt} sizes="(min-width: 860px) 50vw, 100vw" prioridade="alta" />
      </div>
      <div className="hero-texto">
        <p className="sobretitulo">{perfil.funcao}</p>
        <h1>{hero.titulo}</h1>
        <p>{hero.subtitulo}</p>
        <a className="botao" href="#portfolio">{hero.botao}</a>
      </div>
    </section>
  )
}
