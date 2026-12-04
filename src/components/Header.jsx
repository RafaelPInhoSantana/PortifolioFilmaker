import { nomeExibido } from '../data/links'

const itens = [
  ['sobre', 'Sobre'],
  ['portfolio', 'Portfólio'],
  ['servicos', 'Serviços'],
  ['contato', 'Contato'],
]

export default function Header() {
  return (
    <header className="topo">
      <a className="marca" href="#inicio">{nomeExibido}</a>
      <nav aria-label="Seções">
        {itens.map(([id, nome]) => (
          <a key={id} href={`#${id}`}>{nome}</a>
        ))}
      </nav>
    </header>
  )
}
