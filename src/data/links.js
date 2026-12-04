import { perfil } from './perfil'

export const links = {
  whatsapp: perfil.whatsapp &&
    `https://wa.me/${perfil.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(perfil.mensagemWhatsapp)}`,
  instagram: perfil.instagram &&
    `https://www.instagram.com/${encodeURIComponent(perfil.instagram.replace('@', ''))}/`,
  mapa: perfil.regiao &&
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(perfil.regiao)}`,
}

export const nomeExibido = perfil.nome || perfil.funcao
