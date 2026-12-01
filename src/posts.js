import { getCollection } from 'astro:content';

// Rascunhos aparecem em `npm run dev`, mas não no site publicado.
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date - a.data.date);
}

// Texto do post sem a marcação Markdown, para a busca.
export const plainText = (markdown = '') => markdown
  .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1') // links e imagens: fica só o texto
  .replace(/^```.*$/gm, ' ') // cercas dos blocos de código
  .replace(/[#*>|`]/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();

export const isoDate = (date) => date.toISOString().slice(0, 10);
