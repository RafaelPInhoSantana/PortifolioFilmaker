import BotaoLink from './BotaoLink'
import { links } from '../data/links'
import { textos } from '../data/textos'

export default function Contato() {
  const { contato } = textos
  return (
    <section id="contato" className="contato">
      <h2>{contato.titulo}</h2>
      <p>{contato.texto}</p>
      <div className="acoes">
        <BotaoLink className="botao" href={links.whatsapp}>Chamar no WhatsApp</BotaoLink>
        <BotaoLink className="botao contorno" href={links.instagram}>Instagram</BotaoLink>
      </div>
    </section>
  )
}
