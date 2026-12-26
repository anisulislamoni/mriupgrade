import { PauseIcon, PlayIcon } from '@hugeicons/core-free-icons'
import { useState, type CSSProperties } from 'react'
import { page } from '../content'
import type { NewsItem } from '../news'
import { Icon } from './Icon'

function List({ items, copy = false }: { items: NewsItem[]; copy?: boolean }) {
  return (
    <ul aria-hidden={copy || undefined} className={`flex shrink-0 ${copy ? 'news-copy' : ''}`}>
      {items.map((n) => (
        <li key={n.href} className="flex shrink-0 items-center pr-12">
          <a href={n.href} tabIndex={copy ? -1 : undefined} className="py-2 whitespace-nowrap text-[#d4d4dc] hover:text-white hover:underline focus-visible:!outline-offset-[-3px]">{n.title}</a>
        </li>
      ))}
    </ul>
  )
}

export function NewsBar({ items }: { items: NewsItem[] }) {
  const [paused, setPaused] = useState(false)
  // Time follows the length of the text, so the reading speed stays the same whatever the headlines.
  const seconds = Math.round(items.reduce((n, i) => n + i.title.length + 7, 0) / 7)
  return (
    <section aria-label="Latest news" data-glass-skip="" data-paused={paused || undefined} className="news h-(--news) border-b border-line bg-page text-sm">
      <div className="shell flex h-full items-center gap-3 md:gap-5">
        <a href={page('blog')} className="shrink-0 py-2 font-semibold text-white hover:underline"><span className="max-sm:hidden">Latest news</span><span className="sm:hidden">News</span></a>
        <div className="news-window min-w-0 flex-1 overflow-hidden mask-[linear-gradient(to_right,transparent,#000_1.5rem,#000_calc(100%-1.5rem),transparent)]">
          <div className="news-track flex w-max" style={{ '--news-time': `${seconds}s` } as CSSProperties}>
            <List items={items} />
            <List items={items} copy />
          </div>
        </div>
        <button type="button" aria-label={paused ? 'Play the news' : 'Pause the news'} onClick={() => setPaused(!paused)} className="news-pause -mr-2.5 grid size-10 shrink-0 place-items-center text-mute hover:text-white">
          <Icon icon={paused ? PlayIcon : PauseIcon} className="size-4" />
        </button>
      </div>
    </section>
  )
}
