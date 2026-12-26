import { Calendar03Icon, CallIcon, Mail01Icon, Menu01Icon, WhatsappIcon } from '@hugeicons/core-free-icons'
import { GlassButton, GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass'
import { COHESION } from '@/components/liquid-glass/engine'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { contact, firmLinks } from '../content'
import type { NewsItem } from '../news'
import { Icon } from './Icon'
import { NewsBar } from './NewsBar'

// The kit melts glass buttons that come within 6 px of each other. With a fixed header, every page
// button that scrolls past would fuse with it, so this is off for the whole site.
COHESION.on = false

const sections = [
  { label: 'Services', href: '#services' },
  { label: 'Refusals', href: '#refusals' },
  { label: 'Stories', href: '#stories' },
  { label: 'Founder', href: '#founder' },
  { label: 'Offices', href: '#contact' },
]

const go = (href: string) => window.location.assign(href)

export function Header({ news }: { news: NewsItem[] }) {
  return (
    <>
      {/* Softens what scrolls under the glass, so page buttons never read as part of the bar. */}
      <div aria-hidden="true" className="edge edge-top" />
      <div aria-hidden="true" className="edge edge-bottom md:hidden" />
      <header className="fixed inset-x-0 top-0 z-40">
        <NewsBar items={news} />
        <div className="shell flex items-center justify-between gap-3 pt-4 md:pt-6">
          <GlassButton asChild size="lg" pull={false}>
            <a href="/" aria-label="M. R. I. Chowdhury & Associates, home" className="whitespace-nowrap !font-semibold">
              M. R. I. Chowdhury
            </a>
          </GlassButton>
          <nav aria-label="Main" className="max-xl:hidden">
            <GlassButtonGroup size="lg" aria-label="Sections">
              {sections.map((s) => (
                <GlassButtonGroupItem key={s.href} asChild>
                  <a href={s.href}>{s.label}</a>
                </GlassButtonGroupItem>
              ))}
            </GlassButtonGroup>
          </nav>
          <div className="flex items-center gap-2.5">
            <div className="max-md:hidden">
              <GlassPopover from="top">
                <GlassPopoverTrigger className="px-5">
                  <Icon icon={CallIcon} /> Call us
                </GlassPopoverTrigger>
                <GlassPopoverContent over="edge" align="end" className="w-80">
                  <GlassPopoverTitle>Call or write</GlassPopoverTitle>
                  <GlassPopoverDescription>These are the firm’s official contacts.</GlassPopoverDescription>
                  <ul className="grid gap-1 pb-1 text-base">
                    {[
                      { note: 'Bangladesh', ...contact.bd },
                      { note: 'Bangladesh', ...contact.bdAlt },
                      { note: 'United States', ...contact.us },
                    ].map((c) => (
                      <li key={c.href}>
                        <a href={c.href} className="flex min-h-11 items-center justify-between rounded-xl px-2 hover:bg-current/8">
                          <span>{c.note}</span>
                          <span className="font-semibold tabular-nums">{c.label}</span>
                        </a>
                      </li>
                    ))}
                    <li>
                      <a href={`mailto:${contact.email}`} className="flex min-h-11 items-center gap-2 rounded-xl px-2 hover:bg-current/8">
                        <Icon icon={Mail01Icon} className="size-5" /> {contact.email}
                      </a>
                    </li>
                  </ul>
                </GlassPopoverContent>
              </GlassPopover>
            </div>
            <div className="max-md:hidden">
              <GlassButton asChild size="lg" material="tinted" className="bg-primary text-white">
                <a href="#inquiry">Book a consultation</a>
              </GlassButton>
            </div>
            <div className="xl:hidden">
              <GlassMenu>
                <GlassMenuTrigger aria-label="Menu" className="w-12 px-0">
                  <Icon icon={Menu01Icon} />
                </GlassMenuTrigger>
                <GlassMenuContent align="end">
                  {sections.map((s) => (
                    <GlassMenuItem key={s.href} onSelect={() => go(s.href)}>{s.label}</GlassMenuItem>
                  ))}
                  <GlassMenuSeparator />
                  {firmLinks.slice(0, 4).map((l) => (
                    <GlassMenuItem key={l.href} onSelect={() => go(l.href)}>{l.label}</GlassMenuItem>
                  ))}
                </GlassMenuContent>
              </GlassMenu>
            </div>
          </div>
        </div>
      </header>
      <nav aria-label="Contact" className="fixed inset-x-0 bottom-4 z-40 flex justify-center md:hidden">
        <GlassButtonGroup size="lg" aria-label="Contact the firm" className="max-[359px]:[&_a]:px-3">
          <GlassButtonGroupItem asChild><a href={contact.bd.href}><Icon icon={CallIcon} /> Call</a></GlassButtonGroupItem>
          <GlassButtonGroupItem asChild><a href={contact.whatsapp}><Icon icon={WhatsappIcon} /> WhatsApp</a></GlassButtonGroupItem>
          <GlassButtonGroupItem asChild><a href="#inquiry"><Icon icon={Calendar03Icon} /> Book</a></GlassButtonGroupItem>
        </GlassButtonGroup>
      </nav>
    </>
  )
}
