// Prepara os vídeos listados em src/data/videos.js: remove metadados, deixa o
// início rápido e gera a capa. A imagem e o som não são recomprimidos.
import { execFileSync } from 'node:child_process'
import { copyFile, mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { videos } from '../src/data/videos.js'

await mkdir('public/videos', { recursive: true })
const ffmpeg = (args) => execFileSync('ffmpeg', ['-v', 'error', '-y', ...args])
const manifesto = {}

for (const [i, { arquivo, capaEm = 1 }] of videos.entries()) {
  const origem = path.join('img', arquivo)
  const src = `videos/video-${i}.mp4`
  const capa = `videos/video-${i}.jpg`
  try {
    ffmpeg(['-i', origem, '-map_metadata', '-1', '-c', 'copy', '-movflags', '+faststart', `public/${src}`])
    ffmpeg(['-ss', String(capaEm), '-i', origem, '-frames:v', '1', '-q:v', '3', `public/${capa}`])
    manifesto[arquivo] = { src, capa }
  } catch (erro) {
    if (erro.code !== 'ENOENT') throw erro
    // computador/servidor sem ffmpeg: publica o original, sem capa
    await copyFile(origem, `public/${src}`)
    manifesto[arquivo] = { src }
  }
}

await writeFile('src/data/videos.gerado.json', JSON.stringify(manifesto, null, 2) + '\n')
console.log(`${videos.length} vídeo(s) preparado(s).`)
