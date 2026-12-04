// Lê as fotos da pasta img/ e gera versões leves em public/fotos/.
// Os originais nunca são alterados. Os metadados (inclusive GPS) são removidos.
import { mkdir, readdir, rm, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const ORIGEM = 'img'
const DESTINO = 'public/fotos'
const LARGURAS = [600, 1200]

await mkdir(DESTINO, { recursive: true })

const manifesto = {}
const arquivos = (await readdir(ORIGEM)).filter((a) => /\.(jpe?g|png|webp)$/i.test(a)).sort()

for (const [i, arquivo] of arquivos.entries()) {
  const base = path
    .parse(arquivo)
    .name.normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
  const versoes = []
  for (const largura of LARGURAS) {
    const saida = `${base}-${i}-${largura}.webp`
    const info = await sharp(path.join(ORIGEM, arquivo))
      .rotate()
      .resize({ width: largura, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toFile(path.join(DESTINO, saida))
    versoes.push({ src: `fotos/${saida}`, w: info.width, h: info.height })
  }
  // miniatura já desfocada para o fundo do carrossel
  const fundo = `${base}-${i}-fundo.webp`
  await sharp(path.join(ORIGEM, arquivo)).rotate().resize({ width: 48 }).blur(3).webp({ quality: 60 }).toFile(path.join(DESTINO, fundo))
  versoes[0].fundo = `fotos/${fundo}`
  manifesto[arquivo] = versoes
}

// Remove versões antigas sem apagar a pasta (o servidor ligado continua enxergando).
const usados = new Set(Object.values(manifesto).flat().flatMap((v) => [v.src, v.fundo ?? v.src]).map((v) => path.basename(v)))
for (const antigo of await readdir(DESTINO)) {
  if (!usados.has(antigo)) await rm(path.join(DESTINO, antigo))
}

await writeFile('src/data/fotos.gerado.json', JSON.stringify(manifesto, null, 2) + '\n')
console.log(`${arquivos.length} fotos otimizadas.`)
