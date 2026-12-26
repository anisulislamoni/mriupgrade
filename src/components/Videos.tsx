import { PlayIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass'
import { page, videos } from '../content'
import { Icon } from './Icon'

function Video({ id, cover, title }: (typeof videos)[number]) {
  const [playing, setPlaying] = useState(false)
  return (
    <figure className="sm:first:col-span-3">
      <div className="relative isolate grid aspect-video sm:[figure:first-child>&]:aspect-[21/9] place-items-end justify-items-start p-4 md:p-5 overflow-hidden rounded-[1.75rem] bg-panel">
        {playing ? (
          <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`} title={title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen className="absolute inset-0 size-full" />
        ) : (
          <>
            <img src={`/images/${cover}.webp`} alt="" loading="lazy" decoding="async" className="backdrop" />
            <GlassButton data-glass-skip="" size="xl" aria-label={`Play video: ${title}`} onClick={() => setPlaying(true)} className="w-16 !px-0">
              <Icon icon={PlayIcon} />
            </GlassButton>
          </>
        )}
      </div>
      <figcaption className="mt-3 text-balance text-xl leading-tight font-semibold">{title}</figcaption>
    </figure>
  )
}

export function Videos() {
  return (
    <section id="videos" className="shell pb-24 md:pb-36">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <h2 className="title">Watch before you call</h2>
        <a href={page('videos')} className="py-2 text-lg font-semibold underline underline-offset-4">All videos</a>
      </div>
      <div className="mt-8 grid md:mt-12 gap-x-6 gap-y-10 sm:grid-cols-3">
        {videos.map((v) => <Video key={v.id} {...v} />)}
      </div>
    </section>
  )
}
