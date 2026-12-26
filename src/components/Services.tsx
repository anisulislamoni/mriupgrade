import { ArrowUpRight01Icon } from '@hugeicons/core-free-icons'
import { useState } from 'react'
import { GlassButton, GlassCard, GlassTabs } from '@/components/liquid-glass'
import { services, type Category } from '../content'
import { Icon } from './Icon'

const options: { value: Category; label: string }[] = [
  { value: 'immigration', label: 'Immigration' },
  { value: 'family', label: 'Family' },
  { value: 'documents', label: 'Documents' },
]

export function Services() {
  const [category, setCategory] = useState<Category>('immigration')
  const list = services.filter((s) => s.category === category)
  const [title, setTitle] = useState(list[0].title)
  const active = list.find((s) => s.title === title) ?? list[0]

  return (
    <section id="services" className="pt-28 md:pt-36">
      <div className="shell">
        <h2 className="title max-w-4xl">One firm for the visa, the family and the paperwork</h2>
      </div>
      <div className="scene mt-10 md:mt-14">
        <img key={active.image} src={`/images/service-${active.image}.webp`} alt="" className="backdrop" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-panel/90 via-panel/60 to-panel/10 max-lg:from-panel/80 max-lg:to-panel/60" />
        <div className="shell flex min-h-[38rem] md:min-h-[42rem] flex-col justify-between gap-12 py-6 text-white md:py-12">
          <div data-glass-skip="" className="w-full sm:w-auto sm:self-start">
            <GlassTabs aria-label="Type of service" size="lg" className="max-sm:w-full max-sm:[&_button]:min-w-0 max-sm:[&_button]:flex-auto max-sm:[&_button]:px-1 max-[359px]:[&_button]:text-xs" options={options} value={category} onValueChange={setCategory} />
          </div>
          <div className="flex flex-col justify-between gap-10 lg:flex-row lg:items-end">
            <ul className="grid gap-1">
              {list.map((s) => (
                <li key={s.title}>
                  <button
                    type="button"
                    aria-pressed={s === active}
                    onClick={() => setTitle(s.title)}
                    className={`min-h-12 py-1 text-left text-[clamp(1.7rem,3.6vw,3.1rem)] leading-[1.08] font-semibold tracking-[-0.04em] transition-colors ${s === active ? 'text-white' : 'text-white/60 hover:text-white'}`}
                  >
                    {s.title}
                  </button>
                </li>
              ))}
            </ul>
            <GlassCard key={active.title} className="w-full rounded-[2rem] p-6 md:p-7 lg:max-w-sm">
              <h3 className="text-2xl leading-tight font-semibold">{active.title}</h3>
              <p className="mt-3 mb-6 text-lg leading-snug">{active.text}</p>
              <GlassButton data-glass-skip="" asChild size="lg" material="tinted" className="bg-primary text-white" icon={<Icon icon={ArrowUpRight01Icon} />}>
                <a href={active.href} aria-label={`Learn more: ${active.title}`}>Learn more</a>
              </GlassButton>
            </GlassCard>
          </div>
        </div>
      </div>
    </section>
  )
}
