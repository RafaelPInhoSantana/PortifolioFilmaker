import BotaoLink from './BotaoLink'
import Foto from './Foto'
import { Galeria, Instagram, Local, WhatsApp } from './Icones'
import { links, nomeExibido } from '../data/links'
import { perfil } from '../data/perfil'

export default function LinksPreto() {
  const botoes = [
    { href: links.whatsapp, Icone: WhatsApp, titulo: 'WhatsApp', texto: 'Solicitar orçamento' },
    { href: links.instagram, Icone: Instagram, titulo: 'Instagram', texto: 'Conheça meu trabalho' },
    { href: '#portfolio', Icone: Galeria, titulo: 'Portfólio', texto: 'Veja meus registros' },
    { href: links.mapa, Icone: Local, titulo: 'Localização', texto: perfil.regiao || 'Região onde atende' },
  ]

  return (
    <footer id="links" className="links">
      <Foto className="avatar" arquivo={perfil.logo} alt={`Logotipo ${nomeExibido}, ${perfil.funcao}`} sizes="168px" />
      <h2>{nomeExibido}</h2>
      <p>{perfil.descricao}</p>
      <ul>
        {botoes.map(({ href, Icone, titulo, texto }) => (
          <li key={titulo}>
            <BotaoLink className="link-card" href={href}>
              <Icone />
              <span><strong>{titulo}</strong>{texto}</span>
            </BotaoLink>
          </li>
        ))}
      </ul>
      <a className="voltar" href="#inicio">Voltar ao topo ↑</a>
    </footer>
  )
}
