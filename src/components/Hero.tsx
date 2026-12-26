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
    <section className="scene mt-2 md:mt-3">
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[52%] max-w-[1079px] md:block">
        <img src="/images/founder-hero.webp" alt="" fetchPriority="high" className="size-full object-cover object-top" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-r from-panel via-panel/20 to-panel/0" />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-panel/90 to-panel/0 to-45%" />
      </div>
      <div className="shell relative flex min-h-[calc(100svh-1rem)] flex-col pb-28 pt-32 md:min-h-[max(46rem,calc(100svh-1.5rem))] md:pb-12 md:pt-32">
        <p lang="bn" className="text-lg text-mute md:text-xl">এম. আর. আই. চৌধুরী অ্যান্ড অ্যাসোসিয়েটস</p>
        <h1 className="mt-3 max-w-[11ch] text-[clamp(2.7rem,min(7.2vw,10svh),5.75rem)] leading-[.98] font-semibold tracking-[-0.055em]">
          From Dhaka to the U.S., with a lawyer beside you
        </h1>
        <div className="flex flex-1 flex-col justify-between gap-10 pt-7 lg:flex-row">
          <div className="w-full max-w-xl md:max-lg:max-w-[20rem]">
            <p className="max-w-lg text-lg text-mute">
              U.S. visas and green cards, refusals, adoption and marriage, handled by one firm in Bangladesh and the United States.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row md:max-lg:flex-col">
              <div data-glass-skip="" className="w-full sm:flex-1 md:max-lg:flex-none">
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
              <div>
                <GlassButton data-glass-skip="" asChild size="lg" material="tinted" className="bg-primary text-white max-sm:w-full" icon={<Icon icon={ArrowDown02Icon} />}>
                  <a href="#inquiry">Book a consultation</a>
                </GlassButton>
              </div>
            </div>
          </div>
          <GlassCard className="flex w-full items-center gap-4 max-[359px]:gap-3 rounded-[2rem] p-3 pr-6 max-[359px]:pr-3 sm:max-w-sm md:w-auto md:self-end md:p-6">
            <img src="/images/founder-portrait.webp" alt="" width={800} height={1034} className="h-28 w-24 max-[359px]:h-24 max-[359px]:w-20 shrink-0 md:hidden rounded-[1.4rem] object-cover object-top" />
            <div className="min-w-0">
              <p className="text-lg leading-tight sm:text-xl font-semibold tracking-[-0.02em]">Barrister M. R. I. Chowdhury</p>
              <p className="mt-1.5 leading-snug">Founder. More than 25 years in practice.</p>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  )
}
