import { ArrowUpRight01Icon, MinusSignIcon, PlusSignIcon } from '@hugeicons/core-free-icons'
import { useState } from 'react'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { services, type Category } from '../content'
import { Icon } from './Icon'

const groups: { value: Category; label: string }[] = [
  { value: 'immigration', label: 'Immigration' },
  { value: 'family', label: 'Family' },
  { value: 'documents', label: 'Documents' },
]

/** Every service in one list. The open row shows its text; the photo beside the list follows it. */
export function Services() {
  const [title, setTitle] = useState(services[0].title)
  const active = services.find((s) => s.title === title)
  const [photo, setPhoto] = useState(services[0])

  const toggle = (s: (typeof services)[number]) => {
    setTitle(s.title === title ? '' : s.title)
    setPhoto(s)
  }

  return (
    <section id="services" className="shell pt-24 pb-24 md:py-36">
      <h2 className="title max-w-4xl">One firm for the visa, the family and the paperwork</h2>
      <div className="mt-10 grid grid-cols-[minmax(0,1fr)] items-start gap-12 md:mt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
        <div className="sticky top-32 isolate h-[min(42rem,calc(100svh-9.5rem))] overflow-hidden rounded-[2.75rem] bg-panel max-lg:hidden">
          <img key={photo.image} src={`/images/service-${photo.image}.webp`} alt="" className="backdrop" />
          <GlassCard className="absolute inset-x-5 bottom-5 rounded-[1.75rem] p-6">
            <p className="text-2xl leading-tight font-semibold tracking-[-0.03em]">{photo.title}</p>
          </GlassCard>
        </div>
        <div className="grid gap-10">
          {groups.map((g) => (
            <div key={g.value}>
              <h3 className="pb-3 text-lg text-mute">{g.label}</h3>
              <ul className="border-t border-line">
                {services.filter((s) => s.category === g.value).map((s) => {
                  const open = s === active
                  const id = `service-${s.image}`
                  return (
                    <li key={s.title} className="border-b border-line">
                      <h4>
                        <button type="button" aria-expanded={open} aria-controls={id} onClick={() => toggle(s)} className="flex min-h-16 w-full items-center justify-between gap-5 py-3 text-left text-[clamp(1.4rem,2.3vw,2rem)] leading-tight font-semibold tracking-[-0.035em]">
                          {s.title}
                          <Icon icon={open ? MinusSignIcon : PlusSignIcon} className="size-6 shrink-0 text-focus" />
                        </button>
                      </h4>
                      <div id={id} hidden={!open} className="pb-7">
                        <img src={`/images/service-${s.image}.webp`} alt="" loading="lazy" className="mb-5 aspect-[16/10] w-full rounded-[1.5rem] object-cover lg:hidden" />
                        <p className="max-w-xl text-lg text-mute">{s.text}</p>
                        <GlassButton data-glass-skip="" asChild size="lg" material="tinted" className="mt-5 bg-primary text-white" icon={<Icon icon={ArrowUpRight01Icon} />}>
                          <a href={s.href} aria-label={`Learn more: ${s.title}`}>Learn more</a>
                        </GlassButton>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
