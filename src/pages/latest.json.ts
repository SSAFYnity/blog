import { getCollection } from 'astro:content'
import { getCategoryTitle } from '../data/site'
import { isPublicPost } from '../lib/content'

export const prerender = true

export async function GET() {
  const [latest] = (await getCollection('posts'))
    .filter(isPublicPost)
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())

  return Response.json(latest ? {
    title: latest.data.title,
    description: latest.data.description,
    category: getCategoryTitle(latest.data.category),
    path: `/blog/${latest.slug}/`,
  } : null)
}
