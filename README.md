# MS TECH — código do site

Duas versões do mesmo site, com as mesmas imagens, vídeos e comportamento:

| Pasta | O que é | Quando usar |
|---|---|---|
| `html/` | HTML + CSS + JavaScript puros. Sem instalar nada. | Hospedagem simples (Hostinger, cPanel, Netlify arrastando a pasta). |
| `react/` | React 19, com o HTML pré-renderizado no build. | Se você ou um dev for evoluir o site em React. |

Visual, textos, catálogo (modelo → memória → cor), assistência, clientes, FAQ, mapa e botões flutuantes são idênticos.

---

## 1. Antes de publicar (vale para as duas versões)

1. **Endereço do site.** Troque `https://SEU-DOMINIO` pelo endereço real (ex.: `https://www.mstech.com.br`).
   Sem isso o preview de compartilhamento (logo + informações da loja no WhatsApp/Instagram) não aparece.
   - `html/`: abra `html/index.html` e use localizar e substituir (aparece em `canonical`, `og:url`, `og:image`, `twitter:image` e no JSON-LD).
   - `react/`: abra `react/scripts/build.mjs` e preencha `SITE_URL`. O build troca tudo sozinho.
2. **Avaliação do Google.** O botão usa um link montado a partir do ID da loja no Google Maps. Clique nele depois de publicar para conferir. Se não abrir a tela de avaliação, pegue o link oficial em Google Meu Negócio → “Pedir avaliações” e troque `REVIEW_URL` (React: `src/components/Review.jsx`; HTML: botão `#reviewBtn` no `index.html`).
3. **Segurança no servidor.** Veja a seção 4. É o passo que mais importa para a nota de segurança.

## 2. Versão HTML (`html/`)

Publicar: envie o **conteúdo** da pasta `html/` para a raiz da hospedagem. Para testar na sua máquina:

```bash
cd html
python3 -m http.server 8080      # abra http://localhost:8080
```

Onde editar:
- Preços, cores, memórias, origem, tabela de assistência e número do WhatsApp: `js/catalog.js`
- Textos e seções: `index.html`
- Visual, cores e animações: `css/style.css` (variáveis no topo, hovers no fim do arquivo)
- Comportamento: `js/app.js`

## 3. Versão React (`react/`)

Precisa do Node 20 ou mais novo.

```bash
cd react
npm install
npm run dev        # http://localhost:4173, reconstrói ao salvar
npm run build      # gera a pasta dist/ pronta para publicar
npm run preview    # serve a dist/ local, com os mesmos cabeçalhos de segurança
```

Publicar: envie o conteúdo de `dist/` (Netlify, Vercel e Cloudflare Pages aceitam `npm run build` + pasta `dist`).

Estrutura:
```
react/
├─ index.template.html     cabeçalho do HTML (SEO, compartilhamento, CSP)
├─ public/                 vai direto para dist/: assets/, manifest, _headers, .htaccess…
├─ scripts/                build.mjs (esbuild + pré-render), dev.mjs, serve.mjs, gen-colors.mjs
└─ src/
   ├─ App.jsx  main.jsx  entry-server.jsx
   ├─ components/          Header, Hero, Catalog, Repairs, Clients, Faq, Location…
   ├─ hooks/               useReveal (entrada ao rolar), usePageEffects (parallax, rolagem)
   ├─ lib/format.js        moeda, busca sem acento, link do WhatsApp
   ├─ data/catalog.js      preços, cores, memórias, origem, assistência
   └─ styles/              style.css (+ colors.css gerado)
```
Onde editar: preços e produtos em `src/data/catalog.js`; fotos de clientes em `src/components/Clients.jsx` (arquivos em `public/assets/clientes/`); textos nos componentes.

## 4. Segurança

O que já está no código:
- **CSP rígida** (`script-src 'self'`): nenhum script inline, nenhum `style=""` no HTML, nada carregado de CDN além das fontes do Google e do mapa. Um script injetado não executa.
- **Links externos** com `rel="noopener noreferrer"` e mensagens do WhatsApp sempre codificadas com `encodeURIComponent`.
- **Sem `innerHTML` com dado do usuário.** Na versão HTML os textos passam por `esc()`; no React o escape é automático e não há `dangerouslySetInnerHTML`.
- **Busca limitada** (40 caracteres) e sem envio a servidor: o site não tem formulário, login nem banco de dados, então não guarda dado de ninguém.
- **Mapa em `iframe`** restrito pela CSP (`frame-src https://www.google.com`) e com `referrerpolicy`.

O que precisa estar ligado na hospedagem (cabeçalhos HTTP — a CSP também vai em `<meta>` como reserva, mas `frame-ancestors`, HSTS e os demais só funcionam como cabeçalho). Já estão prontos, é só usar o arquivo da sua hospedagem:

| Hospedagem | Arquivo |
|---|---|
| Netlify, Cloudflare Pages | `_headers` (já na pasta, não precisa fazer nada) |
| Vercel | `vercel.json` (já na pasta) |
| Hostinger, cPanel, Apache | `.htaccess` (já na pasta; também força HTTPS e liga compressão) |
| nginx | copie as linhas de `nginx.conf.example` para o bloco `server` |

Cabeçalhos: Content-Security-Policy, Strict-Transport-Security, X-Content-Type-Options, X-Frame-Options, Referrer-Policy, Permissions-Policy e Cross-Origin-Opener-Policy.
Depois de publicar, teste em https://securityheaders.com e em https://observatory.mozilla.org.

Se um dia adicionar Google Analytics, Meta Pixel ou outro script externo, libere o domínio dele em `script-src` e `connect-src` (nos arquivos de cabeçalho e na tag `<meta http-equiv="Content-Security-Policy">`).

## 5. Velocidade

- **React:** HTML pré-renderizado (aparece antes do JavaScript carregar), JS com ~72 KB e CSS com ~7 KB após gzip, arquivos com hash no nome e cache de 1 ano.
- Imagens em WebP com `width`/`height` (sem pulo de layout), `loading="lazy"` e `decoding="async"`.
- Vídeo da apresentação só baixa ao clicar em assistir (`preload="none"`); os vídeos do topo pausam quando saem da tela.
- `content-visibility: auto` nas seções abaixo da dobra e parallax com `requestAnimationFrame`.
- Hovers só em dispositivos com mouse; `prefers-reduced-motion` respeitado.
- Dica: ligue a compressão Brotli/gzip e HTTP/2 na hospedagem (Netlify, Vercel e Cloudflare já fazem isso; no Apache o `.htaccess` liga o deflate).

## 6. Fontes

A fonte Archivo vem do Google Fonts (liberada na CSP). Para zerar essa dependência externa, baixe a Archivo variável em https://fonts.google.com/specimen/Archivo, salve em `assets/fonts/` e troque o `<link>` por `@font-face` no CSS (depois remova `fonts.googleapis.com` e `fonts.gstatic.com` da CSP).

## 7. Observações

- Os preços e a disponibilidade são os do catálogo enviado. Revise `catalog.js` antes de publicar.
- As fotos de clientes devem ter autorização de uso de imagem.
- Apple, iPhone, MacBook, iPad, Apple Watch e AirPods são marcas da Apple Inc.; o rodapé já informa que a MS TECH é uma loja independente.

## Fotos dos iPhones

- As fotos ficam em `assets/iphones/` (HTML) e `public/assets/iphones/` (React), em WebP, nomeadas `<modelo>-<memoria>-<cor>.webp`.
- Cada variante do catálogo (`js/catalog.js` ou `src/data/catalog.js`) tem o campo opcional `photo`. Sem ele, o resumo mostra só o texto (é o caso dos seminovos, MacBook, iPad etc.).
- Para trocar uma foto, substitua o arquivo mantendo o nome. Para adicionar, coloque o arquivo e preencha `photo` na variante.
- O iPhone 16 Pro Max laranja veio no pacote, mas foi retirado do catálogo a seu pedido; por isso a imagem não foi usada.
- O iPhone 18 Pro Max 512GB e 1TB têm foto própria por memória.

Atualização: o Duo e o iPhone 18 Pro glacial usam as imagens de referência reais enviadas pelo cliente. O 18 Pro preto e bordô ficaram sem foto até haver imagens reais dessas cores (basta colocar o arquivo em `assets/iphones/` e preencher `photo` na variante).

Atualização (catálogo completo): as fotos agora são as 53 imagens do pacote "Catálogo completo MS Tech - 55 iPhones (fundo transparente)", em WebP com transparência, nomeadas como no pacote (ex.: `iphone15-128gb-rosa.webp`). Cada variante aponta para a sua foto no campo `photo`; variantes da mesma cor em memórias diferentes (ex.: 18 Pro Max glacial 256GB/512GB/1TB) usam a mesma imagem. Variantes sem imagem no pacote ficam só com texto.

Atualização: pacote dos 8 modelos faltantes aplicado; agora todas as variantes de iPhone (lacrados, linha 18 e seminovos) têm foto. As fotos do iPhone 11 branco e do 15 Pro Max titânio natural do pacote anterior não têm variante correspondente no catálogo.

Atualização: fotos dos MacBooks adicionadas em assets/iphones/ (a pasta guarda as fotos de todos os aparelhos). O MacBook Neo CPO usa a mesma foto do Neo de mesma cor.

Atualização: fotos dos iPads adicionadas (mesma pasta assets/iphones/). Faltam Apple Watch e AirPods.

Atualização: fotos dos Apple Watch adicionadas. Falta só AirPods.

Atualização: fotos dos AirPods adicionadas; todas as variantes do catálogo têm foto. Os dois AirPods 4 (com e sem cancelamento) usam a mesma imagem.

## Design "cartaz de loja" (HTML e React)

As duas versões (`html/` e `react/`) usam o mesmo design: preto de vitrine + amarelo-sol, tipografia condensada em caixa alta (Anton + Hanken Grotesk, via Google Fonts), bordas firmes e sombras duras, e aparelhos "furando" as molduras. No catálogo, a seção inteira assume a cor do aparelho escolhido (variáveis CSS `--field` e `--field-deep`, definidas via CSSOM, compatível com a CSP). O CSS é o mesmo arquivo nas duas versões (`html/css/style.css` e `react/src/styles/style.css`).

Só são usadas tecnologias web puras: HTML, CSS, JavaScript e React.
