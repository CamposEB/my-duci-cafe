# My Duci — Cafeteria & Doceria (demonstração)

Demo preparada por Campos para apresentação à My Duci (Londrina–PR). Não publicada ainda.

## Estrutura
- `index.html` — página (hero, sobre, cardápio-catálogo, galeria, visitar/mapa, FAQ)
- `css/style.css` — identidade verde-sálvia/creme/marrom a partir da marca
- `js/cardapio.js` — cardápio completo transcrito do cardápio real (categorias, itens, descrições, preços)
- `js/main.js` — abas por categoria, busca, galeria/lightbox
- `js/assets.js` — fotos reais (perfil/cardápio) embutidas em WebP
- `og-capa.jpg` — capa do link 1200×630 (leve, para preview no WhatsApp)

## Publicar (passo do Campos)
1. Criar repo público `myduci-cafe` no GitHub (com README).
2. Subir os arquivos; ativar Pages: Settings → Pages → Deploy from a branch → `main` / `(root)`.
3. Rodar o Facebook Debugger na URL do Pages para forçar a foto do preview.

## Limitação / migração
O conector GitHub só sobe texto: fotos vão embutidas em `js/assets.js` e a `og-capa.jpg`
precisa ser salva em `assets/images/og-capa.jpg` (ajustando o `og:image`) ou hospedada
temporariamente. Para migrar: salvar os WebP em `assets/images/<nome>.webp` e trocar as
entradas de `assets.js` pelos caminhos. Fotos originais em `../demo-myduci-cafe/`.

## Dados usados (verificados em 15/12/2026)
Instagram @myducicafe (16,1 mil seguidores, 119 posts), R. Pará 1155, Londrina;
seg–sáb 9h–19h, dom 14h–19h; telefone (43) 3325-1155; WhatsApp pelo link da bio;
cardápio transcrito da foto real enviada pela casa. Sem site próprio (só Linktree/Instagram).

## Elevação (15/12/2026)
Referências: bakery/café premiados (Awwwards), Milk Bar/GAIL's/Tatte (foto real no hero, cardápio fotografado, pedir ao alcance do polegar) e padrão dos sítios do Campos. Adicionados: hero com prova social do Instagram (+16 mil), "O dia na My Duci" (ritual por horário com atalho para a categoria), "Favoritos da casa", barra de busca/categorias fixa (sticky), reveal leve com IntersectionObserver, hover/zoom nos cards, seção Encomendas & Eventos, header com sombra ao rolar. `og:url`/`og:image` absolutos para https://camposeb.github.io/my-duci-cafe/ (capa 1200×630, 76 KB). Cache-busting `?v=20261215-2`.

## Capa do link (15/12/2026, refeita)
No padrão Solar Vivi Viva / Recanto das Garças: foto real dominante em tela cheia, nome grande em serifada, chamada espaçada ("Sabores autorais · Londrina"), sem painel/colagem/selo. `og:image`/`twitter:image` apontam para a capa hospedada temporariamente (expira 17/12/2026); migração permanente: salvar `og-capa.jpg` (1200×630, ~94 KB) na raiz/`assets/images/` do repo pelo PC e trocar as URLs para `https://camposeb.github.io/my-duci-cafe/og-capa.jpg`, depois rodar o Facebook Debugger.

## Correções v3 (15/12/2026, feedback do Campos)
Header redesenhado (transparente sobre o hero, sólido ao rolar, some descendo e volta subindo), favicon da logo real embutido em data URI no `index.html` (migração: salvar `assets/images/favicon.png` e trocar o `href`), cardápio em lista editorial (categoria com foto circular, nome + pontilhado + preço, sem foto repetida por item), categorias com setas ‹ › no desktop e swipe no mobile (todas as 8 alcançáveis), tipografia Fraunces + Jost e paleta refinada. Cache-busting `?v=20261215-3`. Capa do link (og:image) inalterada.

## Vídeo (v6)
Seção de vídeo leve: poster real + clique abre o reels oficial no Instagram (sem pesar a abertura). Para embutir o arquivo depois pelo PC: baixar/exportar o reels, comprimir para WebM/MP4 curto (muted, loop, preload="none", poster) em `assets/video/myduci.mp4` e trocar o link `.video-cartao` por `<video>` — o conector GitHub só sobe texto, por isso o binário não entrou por aqui.
Redes confirmadas: Instagram @myducicafe, Instagram de eventos @cintiapradogastronomia, Facebook facebook.com/Cintiaaprado. TikTok/YouTube oficiais não foram encontrados/verificados.
