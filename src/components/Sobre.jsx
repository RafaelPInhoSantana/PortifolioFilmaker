import Foto from './Foto'
import { textos } from '../data/textos'
import { perfil } from '../data/perfil'
import { nomeExibido } from '../data/links'

export default function Sobre() {
  const { sobre } = textos
  return (
    <section id="sobre" className="secao sobre">
      <div className="sobre-foto">
        <Foto arquivo={perfil.foto} alt={`Retrato de ${nomeExibido}`} sizes="(min-width: 860px) 380px, 80vw" />
      </div>
      <div>
        <p className="sobretitulo">Sobre mim</p>
        <h2>{sobre.titulo}</h2>
        {sobre.paragrafos.map((p) => <p key={p}>{p}</p>)}
      </div>
    </section>
  )
}
