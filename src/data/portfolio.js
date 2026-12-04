// Para adicionar uma foto:
//   1. coloque o arquivo na pasta img/
//   2. adicione uma linha em "fotos"
//   3. rode: npm run fotos  (ou reinicie o npm run dev)
// Categoria sem foto não aparece no site.
export const categorias = [
  { id: 'momentos', nome: 'Momentos especiais' },
  { id: 'aniversarios', nome: 'Aniversários' },
  { id: 'casamentos', nome: 'Casamentos' },
  { id: 'bastidores', nome: 'Bastidores' },
  { id: 'eventos', nome: 'Eventos' },
]

const w = (hora) => `WhatsApp Image 2026-12-04 at ${hora}.jpeg`

export const fotos = [
  { arquivo: w('09.13.39(1)'), categoria: 'momentos', alt: 'Casal em oração, de mãos dadas e testas encostadas' },
  { arquivo: w('09.28.14'), categoria: 'momentos', alt: 'Mulher cantando com as mãos sobre o peito' },
  { arquivo: w('09.13.39(2)'), categoria: 'momentos', alt: 'Detalhe de duas pessoas de mãos dadas na igreja' },
  { arquivo: w('09.13.39'), categoria: 'momentos', alt: 'Mulheres rezando ajoelhadas' },
  { arquivo: w('09.13.38'), categoria: 'momentos', alt: 'Imagem da Sagrada Família iluminada pelo sol' },
  { arquivo: w('09.28.52'), categoria: 'eventos', alt: 'Drink de maracujá com guarda-sol decorativo' },
  { arquivo: w('09.28.52(1)'), categoria: 'eventos', alt: 'Mesa de bar com drink e frutas' },
  { arquivo: w('09.28.52(2)'), categoria: 'eventos', alt: 'Detalhe do balcão de bebidas com taças de frutas' },
]
