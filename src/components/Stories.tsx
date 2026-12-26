import { GlassButton } from '@/components/liquid-glass'
import { stories } from '../content'

export function Stories() {
  return (
    <section id="stories" className="scene mt-3">
      <div className="shell pt-24 pb-16 md:py-28">
        <h2 className="title">Clients in their own words</h2>
        {/* Result, quote, name and link share rows across a pair, so they line up whatever their length. */}
        <ul className="mt-10 grid gap-(--inset) md:mt-14 md:grid-cols-2">
          {stories.map((s) => (
            <li key={s.href} className="row-span-4 grid grid-rows-subgrid gap-y-0 rounded-[1.75rem] border border-line bg-raised p-6 md:rounded-[2.25rem] md:p-10">
              <h3 className="text-2xl leading-tight font-semibold tracking-[-0.035em] md:text-3xl md:leading-tight">{s.result}</h3>
              <blockquote className="mt-5 text-lg text-mute">“{s.quote}”</blockquote>
              <p className="mt-6"><strong className="font-semibold">{s.name}</strong>, {s.place}</p>
              <div data-glass-skip="" className="mt-6"><GlassButton asChild size="lg"><a href={s.href} aria-label={`Read the full story: ${s.name}`}>Read the full story</a></GlassButton></div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-mute">Past results do not guarantee a similar outcome.</p>
      </div>
    </section>
  )
}
