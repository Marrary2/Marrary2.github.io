# Meu blog

Site estático em [Astro](https://astro.build), publicado no GitHub Pages.
Precisa do Node.js 22.23.4 ou mais novo.

## Rodar no seu computador

    npm install
    npm run dev        # abre em http://localhost:4321

## Personalizar

- Nome, descrição, links e endereço: `src/config.js`
- Tema claro/escuro: segue o aparelho até o leitor escolher no botão do topo
- Cores e fontes: `src/styles.css` (fontes carregadas em `src/layouts/Base.astro`)

## Escrever um post

Crie `src/content/posts/nome-do-post.md` (o nome do arquivo vira o endereço):

    ---
    title: "Título"
    description: "Uma frase sobre o post."
    date: 2026-12-01
    draft: false
    tags: ["NLP", "Search"]
    ---

    Texto em Markdown, com $fórmulas$ e blocos de código.

Imagens vão em `public/images/` e são usadas como `![descrição](/images/foto.png)`.

## Publicar

1. No GitHub, crie um repositório público chamado `MarraryMoises.github.io`.
2. Em **Settings → Pages → Source**, escolha **GitHub Actions**.
3. Nesta pasta:

       git init -b main
       git add .
       git commit -m "Primeira versão do blog"
       git remote add origin https://github.com/MarraryMoises/MarraryMoises.github.io.git
       git push -u origin main

Cada `git push` na branch `main` publica o site de novo (acompanhe na aba Actions).
