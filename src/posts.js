import { getCollection } from 'astro:content';

// Rascunhos aparecem em `npm run dev`, mas não no site publicado.
export async function getPosts() {
  const posts = await getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.date - a.data.date);
}

export const isoDate = (date) => date.toISOString().slice(0, 10);
