import type { Metadata } from 'next'
import { companyData, teamData } from '@/lib/companyData'
import { A, Hero, Section, telHref } from '@/components/anywhere/Blocks'
import { Doodle } from '@/components/anywhere/Doodles'

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Call or WhatsApp us for hotel, PG and hostel partnerships, to join as a professional, or to book grooming at your place. Based in Trichy, Tamil Nadu.',
  alternates: { canonical: 'https://corporate.jayple.in/contact/' },
}

const founder = teamData.founders[0]

const paths = [
  {
    icon: 'hotel',
    title: 'Hotels, PGs & hostels',
    body: 'Offer in-room grooming to your guests and residents. Talk to the founder directly.',
  },
  {
    icon: 'scissors',
    title: 'Professionals',
    body: 'Salons, academies, freelancers and bridal artists who want bookings near them.',
  },
  {
    icon: 'home',
    title: 'Book a service',
    body: 'Want grooming at your room or home? Tell us the service, place and time.',
  },
  {
    icon: 'news',
    title: 'Press & general',
    body: 'Media, collaborations and anything else.',
  },
]

export default function ContactPage() {
  const details: [string, string, string | null][] = [
    ['Founder', `${founder.name}, ${founder.role}`, null],
    ['Phone', companyData.officialPhone, telHref],
    ['WhatsApp', 'Chat with us', companyData.whatsapp],
    ['Email', companyData.businessEmail, `mailto:${companyData.businessEmail}`],
    ['Office', `${companyData.registeredOffice}, Tamil Nadu`, null],
    ['Instagram', '@jayple.in', companyData.socials.instagram],
  ]

  return (
    <>
      <Hero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact', href: '/contact' }]}
        eyebrow="Get in touch"
        title="Talk to us directly."
        lead={`One number for everything ${A.name}: call or WhatsApp ${companyData.officialPhone}. We are based in ${companyData.liveCity}, where we are launching first.`}
        image={{ src: '/images/women.webp', alt: 'A customer messaging on her phone' }}
      >
        <a href={telHref} className="inline-flex items-center px-6 py-3.5 bg-lime text-navy text-sm font-bold rounded-xl shadow-lime hover:bg-lime-bright transition-colors">
          Call {companyData.officialPhone}
        </a>
        <a href={companyData.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-6 py-3.5 border border-white/25 text-white text-sm font-semibold rounded-xl hover:bg-white/10 transition-colors">
          WhatsApp us
        </a>
      </Hero>

      <Section eyebrow="Contact details" title="Reach us any way you like.">
        <dl className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {details.map(([label, value, href]) => (
            <div key={label} className="bg-surface-off border border-surface-border rounded-2xl p-6">
              <dt className="text-xs font-bold uppercase tracking-widest text-text-muted">{label}</dt>
              <dd className="mt-2 font-semibold text-navy break-words">
                {href ? (
                  <a href={href} className="hover:underline" target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                    {value}
                  </a>
                ) : (
                  value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section tone="off" eyebrow="What can we help with?" title="Whoever you are, the same number works.">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {paths.map((p) => (
            <div key={p.title} className="bg-white border border-surface-border rounded-2xl p-7 flex flex-col">
              <Doodle name={p.icon} className="-ml-2" />
              <h3 className="mt-3 font-display font-bold text-lg text-navy">{p.title}</h3>
              <p className="mt-2 text-sm text-text-soft leading-relaxed flex-1">{p.body}</p>
              <div className="mt-5 flex gap-4 text-sm font-bold">
                <a href={telHref} className="text-lime-dark">Call</a>
                <a href={companyData.whatsapp} target="_blank" rel="noopener noreferrer" className="text-lime-dark">WhatsApp</a>
                <a href={`mailto:${companyData.businessEmail}`} className="text-lime-dark">Email</a>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        tone="navy"
        eyebrow="Where we work"
        title={`Starting in ${companyData.liveCity}, Tamil Nadu.`}
        lead="We are signing our first hotel, PG and hostel partners and onboarding professionals in Trichy now."
      />
    </>
  )
}
