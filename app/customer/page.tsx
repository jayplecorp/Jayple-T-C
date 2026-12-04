import type { Metadata } from 'next'
import { companyData } from '@/lib/companyData'
import AppStoreActions from '@/components/AppStoreActions'
import { A, Hero, PrimaryButton, GhostButton, Section, Cards, ServiceGrid, ContactBand, telHref } from '@/components/anywhere/Blocks'

export const metadata: Metadata = {
  title: 'For Customers',
  description:
    'Get a haircut, shave, facial, manicure, massage or bridal makeup at your hotel room, PG, hostel or home, by trained professionals.',
  alternates: { canonical: 'https://corporate.jayple.in/customer/' },
}

export default function CustomerPage() {
  return (
    <>
      <Hero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'For Customers', href: '/customer' }]}
        eyebrow="For customers"
        title="Look your best,"
        highlight="without leaving your room."
        lead={`Whoever you are and wherever you are staying in ${companyData.liveCity}, a trained professional comes to you. No travel, no waiting, no salon queue.`}
        image={{ src: '/images/women.webp', alt: 'A customer booking on her phone' }}
      >
        <PrimaryButton href="/how-it-works">How to book</PrimaryButton>
        <GhostButton href={telHref}>Call {companyData.officialPhone}</GhostButton>
        <GhostButton href={companyData.whatsapp}>WhatsApp us</GhostButton>
      </Hero>

      <Section eyebrow="Made for" title="People who can’t, or would rather not, go to a salon.">
        <Cards
          items={[
            { icon: 'traveller', title: 'Travellers', body: 'In town for work or a function, staying at a hotel. Ask your front desk for us.' },
            { icon: 'pg', title: 'PG residents', body: 'Get groomed at your PG after work, without the evening trip.' },
            { icon: 'hostel', title: 'Hostel students', body: 'Served at your hostel, on demand or on a fixed visit day.' },
            { icon: 'home', title: 'At home', body: 'Elders, new mothers, busy parents, or anyone who prefers home.' },
          ]}
        />
      </Section>

      <Section tone="off" eyebrow="Services" title="What you can book at your place.">
        <ServiceGrid />
      </Section>

      <Section eyebrow="Our promise" title="The same standard, whoever comes.">
        <Cards
          cols={3}
          items={[
            { title: 'Trained professionals', body: `From our ${companyData.stats.salonPartners} partner salons and their academies, vetted freelancers and bridal artists.` },
            { title: 'Sealed, branded kit', body: 'Our own kit on every visit, opened in front of you.' },
            { title: 'Clean when we leave', body: 'Your room or home is left the way we found it.' },
          ]}
        />
      </Section>

      <Section
        tone="navy"
        eyebrow="Prefer the salon?"
        title="Book a salon visit on the Jayple app."
        lead={`Our salon booking app is live in ${companyData.liveCity}: find a partner salon, pick a slot and walk in without waiting.`}
      >
        <AppStoreActions />
      </Section>

      <ContactBand title={`Book ${A.name}`} lead="Tell us the service, the place and the time. We will take care of the rest." />
    </>
  )
}
