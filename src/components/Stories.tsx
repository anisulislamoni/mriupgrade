import { ArrowLeft02Icon, ArrowRight02Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'
import { GlassButton, GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass'
import { stories } from '../content'
import { Icon } from './Icon'

export function Stories() {
  const [i, setI] = useState(0)
  const story = stories[i]
  const step = (by: number) => setI((n) => (n + by + stories.length) % stories.length)

  return (
    <section id="stories" className="scene mb-0 text-white">
      <div className="shell flex min-h-[36rem] flex-col pt-28 pb-16 md:py-28">
        <h2 className="text-lg text-mute">Clients in their own words</h2>
        <figure aria-live="polite" className="mt-6 max-w-5xl">
          <p className="title">{story.result}</p>
          <blockquote className="mt-7 max-w-3xl text-lg leading-relaxed text-mute md:text-xl md:leading-relaxed">“{story.quote}”</blockquote>
          <figcaption className="mt-6 text-lg"><strong className="font-semibold">{story.name}</strong>, {story.place}</figcaption>
        </figure>
        <div className="mt-auto flex flex-wrap items-center gap-3 pt-12">
          <GlassButtonGroup data-glass-skip="" size="lg" aria-label="Browse stories">
            <GlassButtonGroupItem aria-label="Previous story" onClick={() => step(-1)}><Icon icon={ArrowLeft02Icon} /></GlassButtonGroupItem>
            <GlassButtonGroupItem aria-label="Next story" onClick={() => step(1)}><Icon icon={ArrowRight02Icon} /></GlassButtonGroupItem>
          </GlassButtonGroup>
          <GlassButton data-glass-skip="" asChild size="lg"><a href={story.href}>Read the full story</a></GlassButton>
          <p className="w-full pt-2 text-base text-mute lg:ml-auto lg:w-auto lg:pt-0">Past results do not guarantee a similar outcome.</p>
        </div>
      </div>
    </section>
  )
}
