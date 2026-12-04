import type { Metadata } from 'next'
import { companyData } from '@/lib/companyData'
import { A, AppBand, Hero, PrimaryButton, GhostButton, Section, Cards, Steps, ContactBand } from '@/components/anywhere/Blocks'

export const metadata: Metadata = {
  title: 'How It Works',
  description:
    'How grooming at your place works: book in the GroomAnywhere app, or through your hotel, PG or hostel. A trained professional arrives with a sealed, branded kit.',
  alternates: { canonical: 'https://corporate.jayple.in/how-it-works/' },
}

export default function HowItWorksPage() {
  return (
    <>
      <Hero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'How it works', href: '/how-it-works' }]}
        eyebrow="How it works"
        title="From a few taps to a finished service,"
        highlight="right where you are."
        lead={`There are two ways to book: in the ${A.name} app, or through the place you are staying. Either way, the visit is the same. Starting in ${companyData.liveCity}.`}
        image={{ src: '/images/men.webp', alt: 'A trained professional trimming a beard' }}
      >
        <PrimaryButton href="/hotels">For hotels & stays</PrimaryButton>
        <GhostButton href={companyData.whatsapp}>Book on WhatsApp</GhostButton>
      </Hero>

      <Section eyebrow="Way 1" title="In the GroomAnywhere app">
        <Steps
          steps={[
            { title: 'Pick service, place and time', body: 'Choose what you need, where you are (hotel room, PG, hostel or home) and when.' },
            { title: 'We assign a professional', body: 'We confirm a trained professional near you, and you can see who is coming.' },
            { title: 'Track and pay in the app', body: 'Follow them to your door, and pay in the app when the service is done.' },
          ]}
        />
        <p className="mt-8 text-sm text-text-soft">
          The app is coming soon. Until it launches, book on WhatsApp at{' '}
          <a href={companyData.whatsapp} className="font-bold text-lime-dark">{companyData.officialPhone}</a>.
        </p>
      </Section>

      <Section tone="off" eyebrow="Way 2" title="Through your hotel, PG or hostel">
        <Steps
          tone="off"
          steps={[
            { title: 'Ask your front desk', body: 'Tell the front desk or your PG/hostel manager what you need and when.' },
            { title: 'They book us', body: 'Your hotel or manager books the service for you, in our app or with one call.' },
            { title: 'We come to your room', body: 'A trained professional arrives at your room at the agreed time.' },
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

      <AppBand />

      <ContactBand title="Ready to book, or to partner?" />
    </>
  )
}
