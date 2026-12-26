import { ArrowDown02Icon, JusticeScale01Icon, Location01Icon, PassportIcon } from '@hugeicons/core-free-icons'
import { GlassButton, GlassCard } from '@/components/liquid-glass'
import { GlassSearch, type GlassSearchLayer } from '@/components/liquid-glass/glass-search'
import { offices, refusals, services } from '../content'
import { Icon } from './Icon'

const layers: GlassSearchLayer[] = [
  {
    value: 'services',
    label: 'Services',
    icon: <Icon icon={JusticeScale01Icon} />,
    items: services.map((s) => ({ value: s.href + '|' + s.title, label: s.title, keywords: s.text.toLowerCase().split(/\W+/) })),
  },
  {
    value: 'refusals',
    label: 'Refusal codes',
    icon: <Icon icon={PassportIcon} />,
    items: refusals.map((r) => ({ value: '#refusals', label: r.code, description: r.name, keywords: r.name.toLowerCase().split(' ') })).map((r) => ({ ...r, value: `#refusals|${r.label}` })),
  },
  {
    value: 'offices',
    label: 'Offices',
    icon: <Icon icon={Location01Icon} />,
    items: offices.map((o) => ({ value: `#contact|${o.city}`, label: o.city, description: o.kind, keywords: ['office', 'address'] })),
  },
]

export function Hero({ onRefusal }: { onRefusal: (code: string) => void }) {
  return (
    <section className="mt-[calc(var(--news)+var(--inset))] grid grid-cols-[minmax(0,1fr)] gap-(--inset) lg:min-h-[max(42rem,calc(100svh-var(--news)-2*var(--inset)))] lg:grid-cols-[minmax(0,1.28fr)_minmax(0,1fr)]">
      <div className="scene flex flex-col justify-end lg:mr-0">
        <div className="w-full px-[calc(var(--gutter)-var(--inset))] pt-32 pb-10 md:pt-40 md:pb-12 min-[86rem]:pl-[calc((100vw-86rem)/2+var(--gutter)-var(--inset))]">
          <p lang="bn" className="text-lg text-mute md:text-xl">এম. আর. আই. চৌধুরী অ্যান্ড অ্যাসোসিয়েটস</p>
          <h1 className="mt-3 max-w-[12ch] text-[clamp(2.7rem,min(6.4vw,10svh),5.75rem)] leading-[.98] font-semibold tracking-[-0.055em] md:max-lg:text-8xl">
            From Dhaka to the U.S., with a lawyer beside you
          </h1>
          <p className="mt-7 max-w-lg text-lg text-mute">
            U.S. visas and green cards, refusals, adoption and marriage, handled by one firm in Bangladesh and the United States.
          </p>
          <div className="mt-7 flex max-w-xl flex-col gap-3 sm:flex-row">
            <div data-glass-skip="" className="w-full sm:flex-1">
              <GlassSearch
                label="Find a service, refusal code or office"
                placeholder="Try “adoption” or “221(g)”"
                layers={layers}
                limit={3}
                empty="Nothing found. Call us and we will help."
                className="w-full"
                onAction={(item, layer) => {
                  const [href] = item.value.split('|')
                  if (String((layer as { value?: string })?.value ?? layer) === 'refusals') onRefusal(item.label)
                  window.location.assign(href)
                }}
              />
            </div>
            <GlassButton data-glass-skip="" asChild size="lg" material="tinted" className="bg-primary text-white max-sm:w-full" icon={<Icon icon={ArrowDown02Icon} />}>
              <a href="#inquiry">Book a consultation</a>
            </GlassButton>
          </div>
        </div>
      </div>
      <div className="scene h-[min(118vw,46rem)] lg:ml-0 lg:h-auto">
        <img src="/images/founder-hero.webp" alt="Barrister M. R. I. Chowdhury" fetchPriority="high" className="absolute inset-0 -z-10 size-full object-cover object-top" />
        <GlassCard className="absolute inset-x-3 bottom-3 rounded-[1.25rem] p-4 sm:p-5 md:inset-x-5 md:bottom-5 md:rounded-[1.75rem] md:p-6">
          <p className="text-lg leading-tight font-semibold tracking-[-0.02em] sm:text-xl">Barrister M. R. I. Chowdhury</p>
          <p className="mt-1.5 leading-snug">Founder. More than 25 years in practice.</p>
        </GlassCard>
      </div>
    </section>
  )
}
