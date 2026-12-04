import manifesto from '../data/fotos.gerado.json'

// Mostra a versão otimizada; se o arquivo não existir, mostra um espaço reservado.
export default function Foto({ arquivo, alt, sizes = '100vw', prioridade = false, className = '' }) {
  const versoes = manifesto[arquivo]
  if (!versoes) {
    return <div className={`reservado ${className}`} role="img" aria-label={alt}>Foto em breve</div>
  }
  const [pequena, grande] = versoes
  return (
    <img
      className={className}
      src={grande.src}
      srcSet={`${pequena.src} ${pequena.w}w, ${grande.src} ${grande.w}w`}
      sizes={sizes}
      width={grande.w}
      height={grande.h}
      alt={alt}
      loading={prioridade ? 'eager' : 'lazy'}
      fetchPriority={prioridade === 'alta' ? 'high' : 'auto'}
      decoding="async"
      draggable="false"
    />
  )
}
