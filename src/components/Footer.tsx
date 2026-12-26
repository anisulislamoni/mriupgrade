import { contact, firmLinks, offices, page, services, socials } from '../content'

function Column({ title, links, className = '', list = '' }: { title: string; links: { label: string; href: string }[]; className?: string; list?: string }) {
  return (
    <div className={className}>
      <h2 className="font-semibold">{title}</h2>
      <ul className={`mt-2 text-mute ${list}`}>
        {links.map((l) => <li key={l.label}><a href={l.href} className="inline-block py-1.5 hover:text-white">{l.label}</a></li>)}
      </ul>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="shell pt-20 pb-28 md:pb-12">
      <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
        <Column title="Services" links={services.map((s) => ({ label: s.title, href: s.href }))} className="col-span-2" list="grid gap-x-6 min-[360px]:grid-flow-col min-[360px]:grid-cols-2 min-[360px]:grid-rows-[repeat(6,auto)] lg:gap-x-10" />
        <Column title="The firm" links={firmLinks} />
        <Column title="Follow us" links={socials} />
      </div>
      {/* City, address and phone share rows across the columns, so the phone numbers line up whatever the address length. */}
      <ul className="mt-14 grid gap-x-6 gap-y-10 border-t border-line pt-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-10">
        {offices.map((o) => (
          <li key={o.city} className="row-span-3 grid grid-rows-subgrid gap-y-0">
            <h2 className="font-semibold">{o.city}</h2>
            <address className="mt-1 text-mute not-italic">{o.lines.map((l) => <span key={l} className="block">{l}</span>)}</address>
            <a href={o.phone.href} className="mt-1 justify-self-start py-1.5 font-semibold tabular-nums">{o.phone.label}</a>
          </li>
        ))}
      </ul>
      <p className="mt-14 text-[clamp(2.1rem,6.4vw,5.9rem)] leading-none font-semibold tracking-[-0.055em]">M. R. I. Chowdhury &amp; Associates</p>
      <div className="mt-8 flex flex-wrap justify-between gap-x-12 gap-y-4 text-base text-mute">
        <p className="max-w-xl">The information on this website does not constitute legal advice. We make no guarantees about the accuracy or adequacy of the information contained in or linked to this website.</p>
        <p>
          <a href={`mailto:${contact.email}`} className="font-semibold text-white hover:text-white">{contact.email}</a><br />
          <a href={page('terms-of-service')} className="hover:text-white">Terms of service</a>, <a href={page('privacy-policy')} className="hover:text-white">Privacy policy</a><br />
          © 2026 M. R. I. Chowdhury &amp; Associates
        </p>
      </div>
    </footer>
  )
}
