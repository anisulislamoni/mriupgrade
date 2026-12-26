import { createServerFn } from '@tanstack/react-start'
import { savedNews } from './content'

export type NewsItem = { title: string; href: string }

const BLOG = 'https://mrichowdhury.com/'
const named: Record<string, string> = { amp: '&', quot: '"', apos: "'", lt: '<', gt: '>', nbsp: ' ' }
/** WordPress titles arrive as HTML. React prints plain text, so tags go and entities become characters. */
const plain = (html: string) =>
  html
    .replace(/<[^>]*>/g, '')
    .replace(/&(?:#x([\da-f]+)|#(\d+)|([a-z]+));/gi, (all, hex, dec, name) => (hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(+dec) : (named[name] ?? all)))
    .trim()

/** The firm's newest blog posts, or the saved list if the blog is slow or down. */
export const getNews = createServerFn({ method: 'GET' }).handler(async (): Promise<NewsItem[]> => {
  try {
    const res = await fetch(`${BLOG}wp-json/wp/v2/posts?per_page=20&_fields=link,title`, { signal: AbortSignal.timeout(3500) })
    if (!res.ok) throw new Error(`Blog answered ${res.status}`)
    const posts = (await res.json()) as { link: string; title: { rendered: string } }[]
    const items = posts.map((p) => ({ title: plain(p.title.rendered), href: p.link })).filter((p) => p.title && p.href.startsWith(BLOG))
    // The blog holds some posts twice under the same title: keep the newest.
    const unique = items.filter((p, i) => items.findIndex((q) => q.title === p.title) === i).slice(0, 8)
    return unique.length ? unique : savedNews
  } catch (error) {
    console.error('News bar: using the saved list.', error)
    return savedNews
  }
})
