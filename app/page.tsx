import type { Metadata } from 'next'
import Link from 'next/link'
import PeoplePreview from '@/components/homepage/PeoplePreview'
import { companyData } from '@/lib/companyData'
import {
  A,
  Hero,
  PrimaryButton,
  GhostButton,
  Section,
  Cards,
  Steps,
  ServiceGrid,
  Stats,
  ContactBand,
  TrichyBand,
  AppBand,
  telHref,
} from '@/components/anywhere/Blocks'

export const metadata: Metadata = {
  title: { absolute: `${A.name} ${A.by} | Personal Grooming at Your Place` },
  description:
    'Personal grooming at your hotel room, PG, hostel or home, by trained professionals carrying a sealed branded kit. Book in the app or through your hotel. Starting in Trichy.',
  alternates: { canonical: 'https://corporate.jayple.in/' },
}

export default function HomePage() {
  return (
    <>
      <Hero
        eyebrow={`${A.name} ${A.by} · Launching in ${companyData.liveCity}`}
        image={{ src: '/images/customer.webp', alt: 'A customer booking a grooming service on her phone' }}
        title="Grooming that comes to you."
        highlight="Wherever you stay."
        lead={`${A.tagline} A hotel room, a PG, a hostel or your own home: our professionals come to you with a sealed, branded kit.`}
      >
        <PrimaryButton href="/hotels">For hotels & stays</PrimaryButton>
        <GhostButton href="/how-it-works">How it works</GhostButton>
        <GhostButton href={telHref}>Call {companyData.officialPhone}</GhostButton>
      </Hero>

      <TrichyBand />

      <Section
        eyebrow="Who we serve"
        title="Anyone who needs grooming, wherever they are staying."
        lead="We reach people through the places they stay, and directly at home."
      >
        <Cards
          items={[
            { icon: 'hotel', title: 'Hotels', body: 'A guest calls the front desk. The hotel books us. We come to the room.', href: '/hotels' },
            { icon: 'pg', title: 'PGs', body: 'Working professionals get grooming without losing an evening travelling to a salon.', href: '/hotels' },
            { icon: 'hostel', title: 'Hostels', body: 'Students are served at the hostel, on demand or on a fixed visit day.', href: '/hotels' },
            { icon: 'home', title: 'Homes', body: 'Families, elders, new mothers and busy people, served at home.', href: '/customer' },
          ]}
        />
      </Section>

      <Section
        tone="off"
        eyebrow="How it works"
        title="A few taps. A trained professional at your door."
        lead="The same simple flow whether you book in our app, or through your hotel, PG or hostel."
      >
        <Steps
          steps={[
            { title: 'You book', body: 'Book in the GroomAnywhere app, or ask your hotel front desk or PG/hostel manager to book for you.' },
            { title: 'We assign', body: 'We match a trained professional near you for the service and time you need.' },
            { title: 'They arrive', body: 'The professional comes to your place with a sealed, branded kit opened in front of you.' },
            { title: 'Done, cleanly', body: 'The service is done where you are, and the space is left clean.' },
          ]}
        />
        <Link href="/how-it-works" className="mt-8 inline-block text-sm font-bold text-lime-dark">See the full process →</Link>
      </Section>

      <AppBand />

      <Section
        eyebrow="Services"
        title="Salon-quality services, without the salon trip."
      >
        <ServiceGrid />
      </Section>

      <Section
        tone="navy"
        eyebrow="Why us"
        title="One brand. One standard. Every visit."
      >
        <Cards
          tone="navy"
          items={[
            { title: 'Trained professionals', body: 'Every professional is from a partner salon, an academy, or is a vetted freelancer or bridal artist.' },
            { title: 'Sealed, branded kit', body: 'Each visit uses our own kit, so you know what is used on you, every time.' },
            { title: 'Nothing needed from you', body: 'No salon chair, no equipment. Just a little space in your room or home.' },
            { title: 'Easy for hotels', body: 'Hotels offer a premium guest service without hiring staff or building a salon.' },
          ]}
        />
      </Section>

      <Section
        eyebrow="Our professionals"
        title="Built on a network we already have."
        lead={`We first built the Jayple salon booking platform and brought ${companyData.stats.salonPartners} salons onto it. That network is where our professionals come from.`}
      >
        <Cards
          cols={3}
          items={[
            { title: 'Partner salons & academies', body: `Staff from our ${companyData.stats.salonPartners} partner salons, including salons that run their own academies, serve requests near them under our brand.` },
            { title: 'Freelancers', body: 'Skilled independent stylists who meet our standards and take bookings in their area.' },
            { title: 'Bridal & makeup artists', body: 'Studio artists who take bookings in their free time between events.' },
          ]}
        />
        <Link href="/partner" className="mt-8 inline-block text-sm font-bold text-lime-dark">Work with us as a professional →</Link>
      </Section>

      <Section
        tone="off"
        eyebrow="Our story"
        title="We started with this idea. First, we had to find the people."
      >
        <div className="max-w-3xl text-base sm:text-lg text-text-soft leading-relaxed space-y-4">
          <p>
            Grooming at your own place was always the plan. But in {companyData.liveCity} we could not find enough
            trained professionals ready to go out and serve customers.
          </p>
          <p>
            So we built the supply first. We launched <strong className="text-navy">Jayple</strong>, a salon booking
            platform, on {companyData.launchDate}, and onboarded {companyData.stats.salonPartners} salons. With that
            network in place, we are now taking the next step: {A.name}, starting with hotels.
          </p>
        </div>
        <Link href="/about" className="mt-8 inline-block text-sm font-bold text-lime-dark">Read our story →</Link>
      </Section>

      <Section tone="navy" eyebrow="Where we are going" title="From a booking app to grooming anywhere.">
        <Cards
          tone="navy"
          cols={3}
          items={[
            { tag: 'Built', title: 'Jayple booking platform', body: `Salon booking app live in ${companyData.liveCity}, with ${companyData.stats.salonPartners} partner salons. This is how we built our network.` },
            { tag: 'Now', title: A.name, body: 'Grooming at the customer’s place, booked in our own app. Hotels first, then PGs, hostels and homes.' },
            { tag: 'Next', title: 'Our own academy', body: 'An academy to train and certify professionals to one standard.' },
          ]}
        />
        <div className="mt-10">
          <Stats
            items={[
              [companyData.stats.salonPartners, 'Partner salons'],
              [companyData.stats.servicesAvailable, 'Services listed'],
              ['4', 'Channels'],
              [companyData.liveCity, 'Starting city'],
            ]}
          />
        </div>
      </Section>

      <PeoplePreview />

      <ContactBand
        title="Run a hotel, PG or hostel? Let’s talk."
        lead="Offer in-room grooming to your guests and residents with one phone call. Professionals and customers are welcome to reach out too."
      />
    </>
  )
}
