import type { Metadata } from 'next'
import { companyData } from '@/lib/companyData'
import { A, Hero, PrimaryButton, GhostButton, Section, Cards, Steps, ContactBand, telHref } from '@/components/anywhere/Blocks'

export const metadata: Metadata = {
  title: 'How It Works',
  description:
    'How grooming at your place works: book through your hotel, PG or hostel, or directly with us. A trained professional arrives with a sealed, branded kit.',
  alternates: { canonical: 'https://corporate.jayple.in/how-it-works/' },
}

export default function HowItWorksPage() {
  return (
    <>
      <Hero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'How it works', href: '/how-it-works' }]}
        eyebrow="How it works"
        title="From one call to a finished service,"
        highlight="right where you are."
        lead={`There are two ways to book: through the place you are staying, or directly with us. Either way, the visit is the same. Now available in ${companyData.liveCity}.`}
        image={{ src: '/images/men.webp', alt: 'A trained professional trimming a beard' }}
      >
        <PrimaryButton href="/hotels">For hotels & stays</PrimaryButton>
        <GhostButton href={telHref}>Book: {companyData.officialPhone}</GhostButton>
      </Hero>

      <Section eyebrow="Way 1" title="Through your hotel, PG or hostel">
        <Steps
          steps={[
            { title: 'Ask your front desk', body: 'Tell the front desk or your PG/hostel manager what you need and when.' },
            { title: 'They book us', body: 'Your hotel or manager books the service with us for you.' },
            { title: 'We come to your room', body: 'A trained professional arrives at your room at the agreed time.' },
          ]}
        />
      </Section>

      <Section tone="off" eyebrow="Way 2" title="Directly, at your home">
        <Steps
          tone="off"
          steps={[
            { title: 'Call or WhatsApp us', body: `Reach us on ${companyData.officialPhone} with the service, address and time.` },
            { title: 'We confirm', body: 'We confirm the professional and the time with you.' },
            { title: 'We come home', body: 'The professional reaches your home with everything needed.' },
          ]}
        />
      </Section>

      <Section eyebrow="The visit" title="What happens when the professional arrives.">
        <Cards
          items={[
            { icon: 'kit', title: 'Sealed, branded kit', body: 'Tools and products come in our own kit, opened in front of you.' },
            { icon: 'chair', title: 'A little space is enough', body: 'A chair near good light is all we need. No salon setup.' },
            { icon: 'scissors', title: 'Service by a trained pro', body: 'From a partner salon, an academy, or a vetted freelancer or bridal artist.' },
            { icon: 'broom', title: 'Left clean', body: 'Hair and waste are cleared before the professional leaves.' },
          ]}
        />
      </Section>

      <Section
        tone="navy"
        eyebrow="Behind the scenes"
        title="How we find the right professional."
        lead={`${A.name} draws on the network we built through the Jayple salon booking platform: ${companyData.stats.salonPartners} partner salons, their academies, freelancers and bridal artists. We send someone near you who does the service you asked for.`}
      />

      <ContactBand title="Ready to book, or to partner?" />
    </>
  )
}
