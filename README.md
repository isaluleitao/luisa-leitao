# Luísa Leitão · portfólio de moda

Site: https://luisaleitao.vercel.app

Portfólio de Luísa Leitão, estudante de design de moda no Rio de Janeiro. Sete projetos com fotos, vídeos e texto em português e inglês.

Cada alteração salva aqui no GitHub vai para o site sozinha, em mais ou menos um minuto (a Vercel da conta da Luísa publica a partir da branch `main`). O endereço antigo, luisa-leitao.vercel.app, redireciona para o novo.

## Como editar um projeto

Todo o conteúdo dos projetos está em `projetos.js`.

1. Abra `projetos.js` e clique no lápis (Edit this file).
2. Mude o texto entre aspas simples. Cada projeto tem `titulo`, `ano`, `area`, `equipe`, `creditos` e `texto`, sempre com `pt` (português) e `en` (inglês).
3. Se o texto tiver apóstrofo, escreva `\'` (ex.: `Hansel\'s`).
4. Clique em Commit changes. O site atualiza em seguida.

A ordem dos projetos no arquivo é a ordem da capa e do "Próximo projeto".

## Como trocar ou acrescentar uma foto

1. Vá na pasta `assets/img/<projeto>/` e use Add file > Upload files. Prefira `.webp` ou `.jpg` com até 1800 px no lado maior.
2. Em `projetos.js`, dentro de `midia` do projeto, acrescente uma linha como as que já existem, com o caminho da foto, a largura (`w`), a altura (`h`), a `forma` e o texto `alt` descrevendo a foto.

`forma` define o tamanho na página: `full` (largura toda), `wide` (2/3), `half` (metade), `tall` (1/3) ou `quarter` (1/4, quatro numa linha).

## Projeto novo

Copie o bloco de um projeto inteiro em `projetos.js` (de `{` até `},`), cole onde quer que ele apareça e troque `slug` (o endereço: `/projetos/<slug>`), os textos, a `cor`, a `capa` e as fotos.

## Arquivos

- `index.html`: capa, Sobre e Contato
- `projeto.html`: página de cada projeto (preenchida a partir de `projetos.js`)
- `projetos.js`: conteúdo dos projetos
- `app.js`: monta a capa, o menu e as páginas de projeto
- `aura.js`: degradê em movimento do Contato e do Próximo projeto
- `style.css`: visual
- `vercel.json`: endereços `/projetos/<slug>`
- `assets/`: fotos e vídeos

## Ver no computador

Na pasta do site, rode `npx vercel dev` ou outro servidor que aplique as regras do `vercel.json`. Um servidor simples (`python -m http.server`) abre a capa, mas não as páginas `/projetos/<slug>`.

Fontes: Manrope e Imbue, carregadas do Google Fonts.
