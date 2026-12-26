/** All homepage copy and contact details live here, so edits never touch layout code. */

/** Inner pages are not rebuilt yet, so links go to the firm's current site. */
export const page = (path: string) => `https://mrichowdhury.com/${path}/`

export const contact = {
  bd: { label: '01841-212226', href: 'tel:+8801841212226' },
  bdAlt: { label: '01898-364702', href: 'tel:+8801898364702' },
  us: { label: '+1 469-340-2515', href: 'tel:+14693402515' },
  email: 'support@mrichowdhury.com',
  whatsapp: 'https://wa.me/14693402515',
}

export type Category = 'immigration' | 'family' | 'documents'

export const services: {
  title: string
  text: string
  image: string
  category: Category
  href: string
}[] = [
  { title: 'U.S. visa & green card', text: 'We prepare petitions, green card and citizenship applications, and consular processing at the U.S. Embassy in Dhaka and worldwide.', image: 'us-visa', category: 'immigration', href: page('us-visa-immigration-2') },
  { title: 'Family immigration & NVC', text: 'Spouse, parent, child and sibling cases, from the first petition through NVC and the DS-260 to the embassy interview.', image: 'family', category: 'immigration', href: page('us-visa-immigration-2') },
  { title: 'E-2, L-1A & EB visas', text: 'Investment, executive transfer and employment-based routes to the United States, for business owners and professionals.', image: 'investor', category: 'immigration', href: page('us-visa-immigration-2') },
  { title: 'Visa refusal review', text: 'A second look at refused and stalled cases, with help on waivers and on RFE and NOID notices.', image: 'refusal', category: 'immigration', href: page('visa-refusal-reviewappeal') },
  { title: 'Child adoption', text: 'Legal guardianship through the courts in Bangladesh, followed by the adoption visa for your child.', image: 'adoption', category: 'family', href: page('child-adoptionlegal-guardianship') },
  { title: 'Special marriage registration', text: 'Marriage registration for Bangladeshi and foreign couples, and the spouse visa that follows.', image: 'marriage', category: 'family', href: page('special-marriage') },
  { title: 'Divorce & child custody', text: 'Divorce and custody matters in Bangladesh, including divorce from abroad for non-resident Bangladeshis.', image: 'custody', category: 'family', href: page('divorce-child-custody-2') },
  { title: 'Bangladesh legal service', text: 'Company formation, foreign investment, tax and court matters in Bangladesh.', image: 'bangladesh', category: 'family', href: page('bangladesh-legal-service') },
  { title: 'Notary & e-notary', text: 'Have your documents notarized in person, or online from wherever you live.', image: 'notary', category: 'documents', href: page('notary-public-online-ontary') },
  { title: 'Affidavits online', text: 'Affidavits prepared and executed online, without a visit to the office.', image: 'affidavit', category: 'documents', href: page('affidavit-online') },
  { title: 'Power of attorney', text: 'Execute or revoke a power of attorney in Bangladesh while you live abroad, and get an expert legal opinion.', image: 'poa', category: 'documents', href: page('power-of-attorney-expert-opinion') },
  { title: 'Global visa & immigration', text: 'Visa and immigration support for countries beyond the United States.', image: 'global', category: 'immigration', href: page('global-visa-immigration-2') },
]

export const refusals = [
  { code: '214(b)', name: 'Visitor intent not shown', meaning: 'The officer was not satisfied that you qualify for the visa, usually because your ties to home did not outweigh the presumption that you intend to immigrate.', next: 'There is no formal appeal, but you can apply again. We look at what the last application left unanswered and rebuild the evidence around it.' },
  { code: '221(g)', name: 'Documents or administrative processing', meaning: 'The case is refused for now because something is missing, or because the embassy needs more time to check it.', next: 'We review exactly what was requested, prepare the response and follow up on cases that have stopped moving.' },
  { code: '212(a)(6)(C)(i)', name: 'Misrepresentation', meaning: 'The officer found that a material fact was misstated or concealed. The bar has no expiry date unless the finding is overturned or waived.', next: 'We examine whether the finding was correct, and whether you are eligible for a waiver.' },
  { code: '212(a)(9)(B)', name: 'Unlawful presence', meaning: 'A past overstay in the United States of more than 180 days, followed by departure, can trigger a three- or ten-year bar.', next: 'We check how the time was counted and whether an I-601 waiver through a qualifying relative is open to you.' },
  { code: '212(a)(4)', name: 'Public charge', meaning: 'The officer was not persuaded that you would be financially supported in the United States.', next: 'We review the affidavit of support, the sponsor’s finances and whether a joint sponsor would help.' },
]

/** Excerpts from the client statements on the current homepage. */
export const stories = [
  { result: 'CR-1 visa reinstated after revocation', quote: 'My CR-1 U.S. Immigrant Visa application was initially denied by U.S. Embassy in Dhaka, Bangladesh under section 221(g)… The U.S. Embassy in Dhaka questioned the legality of divorce of U.S. Citizen under Bangladesh law.', name: 'Rovel Hossain', place: 'Chittagong, Bangladesh', href: page('index.php/ct-2') },
  { result: 'Approved after nearly a year in administrative processing', quote: 'After interview my F4 Immigrant Visa application was denied under section 221(g) stating “Administrative Processing” and remained pending close to 12 months. I then retained Barrister M. Rafiqul Islam Chowdhury.', name: 'Fakhru Uddin', place: 'Noakhali, Bangladesh', href: page('index.php/ct-3') },
  { result: 'Visit visa approved on review', quote: 'I visited 5 times in U.S. under B1/B2 (Visit) Visa… When I applied to receive a new visa, I was denied under Section 214(b) due to spending too much time in the US.', name: 'Mohammed Juber Alam', place: 'Chittagong, Bangladesh', href: page('index.php/ct-6') },
  { result: 'Divorce handled from abroad', quote: 'I was not in a position to come to Bangladesh… I then found through google search Divorce Lawyer Barrister M. R. I. Chowdhury and then retained him to represent my case without coming to Bangladesh.', name: 'Jafar Iqbal', place: 'New York, USA', href: page('index.php/ct-7') },
]

/** Covers use site photos, so the page stays calm and nothing loads from YouTube until play is pressed. */
export const videos = [
  { id: 'QruvxhUTWG4', cover: 'service-refusal', title: 'The firm and its U.S. visa services' },
  { id: 'xFaPTnklTcQ', cover: 'service-investor', title: 'Moving to the U.S. on an L‑1A visa' },
  { id: 'sKjNNsEhEeo', cover: 'service-adoption', title: 'Child adoption in Bangladesh' },
  { id: '2rnYIUeS7JE', cover: 'service-us-visa', title: 'The five‑year multiple‑entry visit visa' },
]

export const offices = [
  { city: 'Dhaka', kind: 'Head office', lines: ['4 Mohakhali Commercial Area, 3rd floor', 'Opposite Bhan Bhaban, Mohakhali', 'Dhaka 1212, Bangladesh'], phone: contact.bd },
  { city: 'Dallas', kind: 'U.S. registered office', lines: ['539 W. Commerce St #5015', 'Dallas, TX 75208, USA'], phone: contact.us },
  { city: 'Chattogram', kind: 'Virtual office', lines: ['51/D Amirbag R/A, Mehedibag', 'Chattogram 4000, Bangladesh'], phone: contact.bd },
  { city: 'Sylhet', kind: 'Virtual office', lines: ['East Dargah Gate', 'Sylhet 3100, Bangladesh'], phone: contact.bd },
]

export const firmLinks = [
  { label: 'About the firm', href: page('about') },
  { label: 'Lawyers & associates', href: page('lawyers') },
  { label: 'Visa success profile', href: page('us-visa-success-profile') },
  { label: 'Blog', href: page('blog') },
  { label: 'Videos', href: page('videos') },
  { label: 'Career', href: page('career') },
]

export const socials = [
  { label: 'Facebook', href: 'https://www.facebook.com/mrichowdhurylaw' },
  { label: 'YouTube', href: 'https://www.youtube.com/channel/UCbfr-jS7zJBMXGj-FxWyACw' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/mrichowdhury/' },
  { label: 'X', href: 'https://twitter.com/mrichowdhury' },
]
