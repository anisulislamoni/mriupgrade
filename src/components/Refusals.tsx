import { GlassButton } from '@/components/liquid-glass'
import {
  GlassAccordion,
  GlassAccordionClose,
  GlassAccordionContent,
  GlassAccordionItem,
  GlassAccordionList,
  GlassAccordionTrigger,
} from '@/components/liquid-glass/glass-accordion'
import { page, refusals } from '../content'

export function Refusals({ open, onOpenChange }: { open: string[]; onOpenChange: (value: string[]) => void }) {
  return (
    <section id="refusals" className="scene mt-3 text-white">
      <div className="shell grid grid-cols-[minmax(0,1fr)] gap-12 pt-28 pb-16 md:py-32 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 className="title max-w-xl">Refused? Your letter has a number on it.</h2>
          <p className="mt-6 max-w-md text-lg text-mute">It is the section of U.S. immigration law the officer used. Open yours to see what it means and what we can do about it.</p>
          <div className="mt-9">
            <GlassButton data-glass-skip="" asChild size="lg"><a href={page('visa-refusal-reviewappeal')}>How refusal review works</a></GlassButton>
          </div>
          <p className="mt-9 max-w-sm text-base text-mute">General information, not legal advice. Every case depends on its own facts.</p>
        </div>
        <GlassAccordion value={open} onValueChange={onOpenChange} className="max-sm:[&_[data-glass-accordion-panel]]:!max-w-[100cqw] lg:min-h-[40rem]">
          <GlassAccordionList aria-label="Refusal sections">
            {refusals.map((r) => (
              <GlassAccordionItem key={r.code} value={r.code}>
                <GlassAccordionTrigger className="h-14 ps-7 pe-8 text-xl font-semibold tabular-nums">{r.code}</GlassAccordionTrigger>
                <GlassAccordionContent className="max-sm:p-5">
                  <p className="pe-10 text-2xl leading-tight font-semibold tabular-nums">{r.code}</p>
                  <p className="mt-1 font-semibold">{r.name}</p>
                  <p className="mt-4">{r.meaning}</p>
                  <p className="mt-3">{r.next}</p>
                </GlassAccordionContent>
              </GlassAccordionItem>
            ))}
          </GlassAccordionList>
          <GlassAccordionClose aria-label="Close" className="absolute end-3 top-3 sm:end-0 sm:top-0" />
        </GlassAccordion>
      </div>
    </section>
  )
}
