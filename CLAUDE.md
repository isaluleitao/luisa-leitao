# Site da Luísa Leitão: instruções para o Claude

Portfólio de moda de Luísa Leitão, estudante de design de moda no Rio de Janeiro. Site no ar: https://luisaleitao.vercel.app

## Como o site funciona

- HTML, CSS e JavaScript puros, sem etapa de build. Não instalar framework nem dependências.
- `projetos.js` tem todo o conteúdo dos projetos (textos em `pt` e `en`, fotos, vídeos, cor de cada projeto). É o arquivo que mais muda.
- `index.html` é a capa, o Sobre e o Contato. `projeto.html` é a página de cada projeto, montada por `app.js` a partir de `projetos.js`.
- `aura.js` desenha o degradê em movimento do Contato e do Próximo projeto. `style.css` é todo o visual.
- `vercel.json` transforma `/projetos/<slug>` em `projeto.html`.
- Fotos e vídeos ficam em `assets/`. Fotos em `.webp` ou `.jpg`, até 1800 px no lado maior. Vídeos curtos em `.mp4`, sem som, com uma imagem de capa (`poster`).

## Publicar

A Vercel da conta da Luísa publica sozinha tudo que entra na branch `main`, em cerca de 1 minuto. Para publicar, faça o commit na `main` (ou abra um pull request e faça o merge). Outras branches geram só um endereço de prévia.

## Regras de trabalho

- Antes de mudar o visual, leia `style.css` e mantenha o que já existe: fundo branco quente, fonte Imbue nos títulos e Manrope no texto, uma cor por projeto (campo `cor` em `projetos.js`).
- Toda mudança precisa funcionar no celular (largura de 375 px) e no computador. Nenhuma foto pode passar da altura da tela.
- Ao mexer em `projetos.js`, confira que o arquivo continua válido: aspas simples, vírgulas no fim de cada item, apóstrofo escrito como `\'`.
- Textos em português do Brasil, diretos e sem jargão de marketing. Sempre atualizar também a versão em inglês (`en`).
- Não pôr no site telefone nem currículo em PDF.
- Quando a Luísa citar uma marca, um estilista, um desfile ou uma referência, pesquise antes de escrever sobre isso e confira nomes e datas.
