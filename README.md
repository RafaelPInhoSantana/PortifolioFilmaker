# Portfólio Storymaker

## Rodar no computador
    npm install
    npm run dev        # abre em http://localhost:5173

Para ver no celular (mesmo Wi-Fi): `npm run dev -- --host`

O carrossel passa sozinho a cada 3 s (para mudar: `encher 3s` em `src/styles/global.css`).

## O que editar
| Quero mudar | Arquivo |
|---|---|
| Nome, WhatsApp, Instagram, região, foto de perfil | `src/data/perfil.js` |
| Frases e serviços | `src/data/textos.js` |
| Fotos do portfólio e categorias | `src/data/portfolio.js` |

Novo vídeo: coloque o `.mp4` em `img/` e adicione em `src/data/videos.js`.

Nova foto: coloque em `img/`, adicione uma linha em `portfolio.js` e rode `npm run fotos`.

**Todas** as fotos dentro de `img/` são copiadas para o site, mesmo as não listadas.
Deixe lá só o que pode ser público.

Link direto para a página de contato (bom para a bio do Instagram): `seusite/#links`

## Publicar de graça
Antes: preencha `perfil.js` e confirme a autorização das pessoas que aparecem nas fotos.

**Netlify (mais simples):** rode `npm run build` e arraste a pasta `dist` em https://app.netlify.com/drop
(crie uma conta para o site ficar no ar).

**Vercel (atualiza sozinho):** envie o projeto para um repositório no GitHub,
importe em https://vercel.com/new e clique em Deploy (o Vite é detectado automaticamente).
O plano gratuito (Hobby) da Vercel é para uso não comercial; para divulgar um serviço pago,
confira os termos ou use Netlify ou Cloudflare Pages.
