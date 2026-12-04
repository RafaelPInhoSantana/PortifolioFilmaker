import { textos } from '../data/textos'

export default function Servicos() {
  const { servicos } = textos
  return (
    <section id="servicos" className="secao servicos">
      <h2>{servicos.titulo}</h2>
      <ol>
        {servicos.itens.map((s) => (
          <li key={s.nome}>
            <h3>{s.nome}</h3>
            <p>{s.descricao}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
