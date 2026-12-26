import { GlassCard } from '@/components/liquid-glass'
import { page } from '../content'

const credentials = [
  ['Courts', 'Advocate of the Supreme Court of Bangladesh and the District Court, Chattogram'],
  ['Degree', 'LL.M. from an ABA-approved law school in California'],
  ['Bars', 'Barrister member, New Zealand Bar Association. FLC member, State Bar of Texas'],
  ['Embassies', 'Panel-enlisted with the U.S., Australian, Swedish and Norwegian missions in Dhaka'],
]

export function Founder() {
  return (
    <section id="founder" className="shell grid grid-cols-[minmax(0,1fr)] gap-12 pt-28 pb-20 md:py-36 lg:grid-cols-12 lg:gap-16">
      <div className="lg:order-2 lg:col-span-7 lg:self-center">
        <h2 className="title">Barrister M. Rafiqul Islam Chowdhury</h2>
        <p className="mt-7 max-w-2xl text-xl leading-snug md:text-2xl md:leading-snug">
          He began practising in 2001. Today his work centres on U.S. visas and immigration: consular processing, NVC cases, refusals and waivers.
        </p>
        <dl className="mt-11 grid gap-x-10 gap-y-7 sm:grid-cols-2">
          {credentials.map(([k, v]) => (
            <div key={k} className="border-t border-line pt-4">
              <dt className="text-lg font-semibold">{k}</dt>
              <dd className="mt-1 text-mute">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-9 max-w-xl text-mute">
          Where a matter requires a U.S. attorney, the firm works with qualified U.S. immigration attorneys.{' '}
          <a href={page('lawyers')} className="font-semibold underline underline-offset-4">Meet the lawyers</a>
        </p>
      </div>
      <div className="relative self-start lg:order-1 lg:col-span-5">
        <img src="/images/founder-portrait.webp" alt="Portrait of Barrister M. R. I. Chowdhury" width={1026} height={1326} loading="lazy" decoding="async" className="aspect-[4/5] w-full max-[400px]:aspect-[5/7] object-top rounded-[1.75rem] object-cover md:rounded-[2.75rem]" />
        <GlassCard className="absolute inset-x-3 bottom-3 rounded-[1.25rem] p-4 sm:p-5 md:inset-x-4 md:bottom-4 md:rounded-[1.9rem]">
          <p className="text-lg leading-tight font-semibold sm:text-xl">National Digital Bangladesh Award 2021</p>
          <p className="mt-1 text-sm leading-snug sm:text-base">The first Bangladeshi lawyer to receive it, for inventing paperless notarization.</p>
        </GlassCard>
      </div>
    </section>
  )
}
