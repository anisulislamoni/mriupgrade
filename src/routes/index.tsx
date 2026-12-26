import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { GlassToaster } from '@/components/liquid-glass/glass-toast'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'
import { Founder } from '../components/Founder'
import { Header } from '../components/Header'
import { Hero } from '../components/Hero'
import { Refusals } from '../components/Refusals'
import { Services } from '../components/Services'
import { Stories } from '../components/Stories'
import { Videos } from '../components/Videos'
import { contact, offices, socials } from '../content'
import { getNews } from '../news'

const title = 'U.S. Visa & Immigration Lawyer in Bangladesh | M. R. I. Chowdhury & Associates'
const description =
  'U.S. visas, green cards, visa refusal review, child adoption, marriage registration and e-notary, with offices in Dhaka and Dallas.'

export const Route = createFileRoute('/')({
  loader: () => getNews(),
  // Vercel keeps the page for 10 minutes, so visitors never wait for the blog.
  headers: () => ({ 'Cache-Control': 'public, max-age=0, s-maxage=600, stale-while-revalidate=86400' }),
  head: () => ({
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:image', content: 'https://mrichowdhury.com/images/og-founder.jpg' },
    ],
    scripts: [
      {
        type: 'application/ld+json',
        children: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'LegalService',
          name: 'M. R. I. Chowdhury & Associates',
          url: 'https://mrichowdhury.com/',
          email: contact.email,
          telephone: ['+8801841212226', '+14693402515'],
          address: offices.slice(0, 2).map((o) => o.lines.join(', ')),
          sameAs: socials.map((s) => s.href),
        }),
      },
    ],
  }),
  component: Home,
})

function Home() {
  const news = Route.useLoaderData()
  const [refusal, setRefusal] = useState<string[]>(['214(b)'])
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-white focus:p-3">
        Skip to content
      </a>
      <Header news={news} />
      <main id="main">
        <Hero onRefusal={(code) => setRefusal([code])} />
        <Services />
        <Refusals open={refusal} onOpenChange={setRefusal} />
        <Stories />
        <Founder />
        <Videos />
        <Contact />
      </main>
      <Footer />
      <GlassToaster />
    </>
  )
}
