// Link externo; enquanto o dado não estiver preenchido, fica desativado.
export default function BotaoLink({ href, className, children }) {
  if (!href) {
    return (
      <span className={`${className} desativado`} aria-disabled="true">
        {children}
        <small className="em-breve">em breve</small>
      </span>
    )
  }
  const externo = !href.startsWith('#')
  return (
    <a className={className} href={href} {...(externo && { target: '_blank', rel: 'noopener noreferrer' })}>
      {children}
    </a>
  )
}
