import type { Metadata } from 'next'
import { companyData } from '@/lib/companyData'
import { A, TrichyBand, Hero, PrimaryButton, GhostButton, Section, Cards, Steps, ServiceGrid, Faq, ContactBand, telHref } from '@/components/anywhere/Blocks'

export const metadata: Metadata = {
  title: 'For Hotels, PGs & Hostels',
  description:
    'Offer in-room grooming to your guests and residents with one call. Trained professionals, a sealed branded kit, and no staff or equipment needed from you.',
  alternates: { canonical: 'https://corporate.jayple.in/hotels/' },
}

export default function HotelsPage() {
  return (
    <>
      <Hero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'For Hotels & Stays', href: '/hotels' }]}
        eyebrow="For hotels, PGs & hostels"
        title="In-room grooming for your guests."
        highlight="With one phone call."
        lead="No salon space, no staff to hire, no equipment to buy. Your guests and residents get a premium service, and you get one more reason for them to choose you."
        image={{ src: '/images/vendor.webp', alt: 'A guest relaxing during a grooming service' }}
      >
        <PrimaryButton href="#partner">Become a partner</PrimaryButton>
        <GhostButton href={telHref}>Call {companyData.officialPhone}</GhostButton>
      </Hero>

      <TrichyBand />

      <Section eyebrow="Who it’s for" title="Built for every kind of stay.">
        <Cards
          cols={3}
          items={[
            {
              icon: 'hotel',
              title: 'Hotels',
              body: 'Business travellers before a meeting, wedding guests before a function, families on holiday. Guests ask at the front desk; you book us.',
            },
            {
              icon: 'pg',
              title: 'PGs',
              body: 'Working professionals who get home late. We come on demand, or on a regular visit day you fix with us.',
            },
            {
              icon: 'hostel',
              title: 'Hostels',
              body: 'College and working hostels. Students are served at the hostel without travelling, on demand or on a fixed day.',
            },
          ]}
        />
      </Section>

      <Section tone="off" eyebrow="How it works" title="Your team makes one call. We do the rest.">
        <Steps
          steps={[
            { title: 'Guest asks', body: 'A guest or resident asks your front desk or manager for a grooming service.' },
            { title: 'You book us', body: 'Your team books in our app, or calls or WhatsApps us, with the room, the service and the time.' },
            { title: 'We send a professional', body: 'A trained professional arrives with a sealed, branded kit.' },
            { title: 'Service in the room', body: 'The service is done in the room and the space is left clean.' },
          ]}
        />
      </Section>

      <Section eyebrow="Why partner with us" title="A premium service, without running a salon.">
        <Cards
          items={[
            { title: 'Nothing to set up', body: 'No chair, staff, stock or equipment. A partnership is one contact person on your side.' },
            { title: 'Trained professionals', body: `From our ${companyData.stats.salonPartners} partner salons and their academies, plus vetted freelancers and bridal artists.` },
            { title: 'Hygiene you can show', body: 'A sealed, branded kit is opened in front of the guest on every visit.' },
            { title: 'Better guest experience', body: 'One more thing your guests can ask for, and one more reason to come back.' },
          ]}
        />
      </Section>

      <Section tone="off" eyebrow="What guests can book" title="The services guests ask for most.">
        <ServiceGrid />
      </Section>

      <Section
        id="partner"
        eyebrow="Partnership"
        title="Starting in Trichy. Talk to us directly."
        lead={`We are signing our first hotel, PG and hostel partners in ${companyData.liveCity}. Call or WhatsApp the founder and we will set it up with your team.`}
      >
        <Faq
          items={[
            {
              q: 'What do we need to provide?',
              a: 'Nothing beyond a contact person on your team who books for guests, in our app or by phone. Our professionals bring everything they need.',
            },
            {
              q: 'Who are the professionals?',
              a: `Staff from our ${companyData.stats.salonPartners} partner salons and their academies, freelancers who meet our standards, and bridal artists. They all serve under our brand with our kit.`,
            },
            {
              q: 'Can you come on a fixed day for a hostel or PG?',
              a: 'Yes. Along with on-demand bookings, we can agree a regular visit day with you.',
            },
            {
              q: 'Can you handle a group, like a wedding party staying at the hotel?',
              a: 'Yes. Tell us the number of people and the timing in advance, and we will plan the professionals needed.',
            },
            {
              q: 'How do pricing and payment work?',
              a: 'We agree this with each partner when we set up. Call us and we will walk you through it.',
            },
          ]}
        />
      </Section>

      <ContactBand
        title={`Bring ${A.name} to your guests.`}
        lead="Call or WhatsApp us and we will set up a partnership with your team."
      />
    </>
  )
}
