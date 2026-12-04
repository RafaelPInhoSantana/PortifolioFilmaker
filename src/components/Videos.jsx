import { videos } from '../data/videos'
import manifesto from '../data/videos.gerado.json'

const lista = videos.filter((v) => manifesto[v.arquivo])

export default function Videos() {
  if (!lista.length) return null
  return (
    <div className="videos">
      <h3>Em vídeo</h3>
      <ul>
        {lista.map((v) => (
          <li key={v.arquivo}>
            <figure>
              {/* preload="none": o vídeo só é baixado quando a pessoa aperta o play */}
              <video
                src={manifesto[v.arquivo].src}
                poster={manifesto[v.arquivo].capa}
                controls
                playsInline
                preload="none"
                aria-label={v.titulo}
              />
              <figcaption>{v.titulo}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </div>
  )
}
