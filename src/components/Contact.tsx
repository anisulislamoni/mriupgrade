import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Calendar03Icon, CallIcon, WhatsappIcon } from '@hugeicons/core-free-icons'
import { useRef, useState } from 'react'
import { GlassActionButton, GlassSlideToConfirm, GlassTabs } from '@/components/liquid-glass'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassInput, GlassInputError } from '@/components/liquid-glass/glass-input'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { toast } from '@/components/liquid-glass/glass-toast'
import { contact, offices, services } from '../content'
import { Icon } from './Icon'

const today = () => new Date().toLocaleDateString('en-CA')
const readable = (iso: string) => new Date(`${iso}T12:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long' })

function Offices() {
  const [city, setCity] = useState(offices[0].city)
  const office = offices.find((o) => o.city === city) ?? offices[0]
  return (
    <div className="lg:max-w-md">
      <div data-glass-skip="">
        <GlassTabs aria-label="Office" size="lg" className="max-sm:w-full max-sm:[&_button]:min-w-0 max-sm:[&_button]:flex-auto max-sm:[&_button]:px-1 max-[359px]:[&_button]:text-xs" value={city} onValueChange={setCity} options={offices.map((o) => ({ value: o.city, label: o.city }))} />
      </div>
      <div aria-live="polite" className="mt-7 min-h-36 text-lg leading-relaxed text-mute">
        <p className="font-semibold text-white">{office.kind}</p>
        <address className="mt-1 not-italic">{office.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
      </div>
      {/* A call is easy to start by accident on a phone, so it takes a slide rather than a tap. */}
      <div data-glass-skip="" className="mt-6">
        <GlassSlideToConfirm
          key={office.city}
          size="lg"
          className="w-full"
          fillClassName="bg-primary text-white"
          icon={<Icon icon={CallIcon} />}
          successLabel="Calling"
          resetAfter={2600}
          shimmer={false}
          onConfirm={() => window.location.assign(office.phone.href)}
        >
          {`Slide to call ${office.phone.label}`}
        </GlassSlideToConfirm>
      </div>
    </div>
  )
}

function PreferredDate({ value, onChange }: { value: string | null; onChange: (v: string | null) => void }) {
  const [draft, setDraft] = useState<string | null>(value)
  return (
    <GlassDialog onOpenChange={(open) => open && setDraft(value ?? today())}>
      <GlassDialogTrigger size="lg" material="tinted" className="border border-line bg-panel text-white" icon={<Icon icon={Calendar03Icon} />} iconPosition="start">
        {value ? readable(value) : 'Choose a day'}
      </GlassDialogTrigger>
      <GlassDialogContent>
        <GlassDialogTitle>Which day suits you?</GlassDialogTitle>
        <GlassDialogDescription>We will confirm a time with you on WhatsApp.</GlassDialogDescription>
        <GlassDateReel className="mx-auto" mode="date" aria-label="Preferred day" min={today()} value={draft} onValueChange={setDraft} />
        <GlassDialogFooter>
          <GlassDialogClose onClick={() => onChange(null)}>No preference</GlassDialogClose>
          <GlassDialogClose variant="solid" className="!bg-primary !text-white" onClick={() => onChange(draft && draft >= today() ? draft : today())}>Use this day</GlassDialogClose>
        </GlassDialogFooter>
      </GlassDialogContent>
    </GlassDialog>
  )
}

function Inquiry() {
  const form = useRef<HTMLFormElement>(null)
  const [service, setService] = useState<string | null>(null)
  const [day, setDay] = useState<string | null>(null)
  const [bangla, setBangla] = useState(false)

  /** Opens WhatsApp with the inquiry filled in, so no backend is needed for this version. */
  const send = () => {
    if (!form.current?.checkValidity()) throw new Error('incomplete')
    const data = new FormData(form.current)
    const lines = [
      `Name: ${data.get('name')}`,
      `Phone: ${data.get('phone')}`,
      `Living in: ${data.get('country')}`,
      service && `Service: ${service}`,
      day && `Preferred day: ${readable(day)}`,
      bangla && 'I would like to speak in Bangla.',
      data.get('message') && `\n${data.get('message')}`,
    ].filter(Boolean)
    const href = `${contact.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(href, '_blank', 'noopener')
    toast.success('Your message is ready', { description: 'Press send in WhatsApp.', action: { label: 'Open', href } })
  }

  const label = 'mb-1.5 block font-semibold'
  return (
    <form id="inquiry" ref={form} onSubmit={(e) => e.preventDefault()} className="grid grid-cols-[minmax(0,1fr)] scroll-mt-28 gap-x-5 gap-y-6 rounded-[1.75rem] border md:rounded-[2.25rem] border-line bg-raised p-5 text-white sm:grid-cols-2 md:p-10">
      <h3 className="text-3xl leading-none font-semibold tracking-[-0.04em] sm:col-span-2 md:text-4xl">Book a consultation</h3>
      <Field name="name" className="relative">
        <FieldLabel className={label}>Full name</FieldLabel>
        <GlassInput size="lg" className="w-full" autoComplete="name" required maxLength={120} clearLabel="Clear name" />
        <div className="absolute -top-1 right-0 z-10 w-36"><GlassInputError match="valueMissing">Enter your name</GlassInputError></div>
      </Field>
      <Field name="phone" className="relative">
        <FieldLabel className={label}>Phone number</FieldLabel>
        <GlassInput size="lg" className="w-full" type="tel" autoComplete="tel" required maxLength={30} clearLabel="Clear phone number" />
        <div className="absolute -top-1 right-0 z-10 w-36"><GlassInputError match="valueMissing">Enter your number</GlassInputError></div>
      </Field>
      <Field name="country" className="relative">
        <FieldLabel className={label}>Your country</FieldLabel>
        <GlassInput size="lg" className="w-full" autoComplete="country-name" required maxLength={60} clearLabel="Clear country" />
        <div className="absolute -top-1 right-0 z-10 w-36"><GlassInputError match="valueMissing">Enter a country</GlassInputError></div>
      </Field>
      <GlassSelect className="w-full" label={<span className="text-base font-semibold">Service</span>} placeholder="Not sure yet" options={services.map((s) => ({ value: s.title, label: s.title }))} value={service} onValueChange={setService} />
      <label className="font-semibold sm:col-span-2">
        Your situation (optional)
        <textarea name="message" rows={3} maxLength={1200} className="mt-1.5 block w-full rounded-3xl border border-line bg-panel px-5 py-3 font-normal" />
      </label>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-4 sm:col-span-2">
        <PreferredDate value={day} onChange={setDay} />
        <div className="[&_span]:text-base"><Checkbox label="I would like to speak in Bangla" color="#3d00ff" checked={bangla} onChange={setBangla} /></div>
      </div>
      <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-line pt-6 sm:col-span-2">
        <GlassActionButton data-glass-skip="" type="submit" size="lg" material="tinted" className="bg-primary text-white" icon={<Icon icon={WhatsappIcon} />} successLabel="Opened WhatsApp" errorLabel="Fill in the form first" resetAfter={4000} onAction={send}>
          Open WhatsApp
        </GlassActionButton>
        <p className="max-w-xs text-base leading-snug text-mute">Nothing is sent until you press send in WhatsApp.</p>
      </div>
    </form>
  )
}

export function Contact() {
  return (
    <section id="contact" className="scene text-white">
      <div className="shell grid grid-cols-[minmax(0,1fr)] items-start gap-14 pt-28 pb-6 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] lg:gap-16">
        <div>
          <h2 className="title mb-10 max-w-lg">Four offices, two countries</h2>
          <Offices />
        </div>
        <Inquiry />
      </div>
    </section>
  )
}
