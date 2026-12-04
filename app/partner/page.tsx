import type { Metadata } from 'next'
import { companyData } from '@/lib/companyData'
import AppStoreActions from '@/components/AppStoreActions'
import { A, Hero, PrimaryButton, GhostButton, Section, Cards, Steps, ContactBand, telHref } from '@/components/anywhere/Blocks'

export const metadata: Metadata = {
  title: 'For Professionals',
  description:
    'Salons, academies, freelance stylists and bridal artists: take grooming bookings at hotels, PGs, hostels and homes near you, under one trusted brand.',
  alternates: { canonical: 'https://corporate.jayple.in/partner/' },
}

export default function PartnerPage() {
  return (
    <>
      <Hero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'For Professionals', href: '/partner' }]}
        eyebrow="For professionals"
        title="Your skills."
        highlight="More bookings, near you."
        lead={`Work with ${A.name} and serve customers at hotels, PGs, hostels and homes around you in ${companyData.liveCity}, under one trusted brand, with our kit.`}
        image={{ src: '/images/men.webp', alt: 'A professional barber at work' }}
      >
        <PrimaryButton href="#join">Join as a professional</PrimaryButton>
        <GhostButton href={companyData.whatsapp}>WhatsApp us</GhostButton>
      </Hero>

      <Section eyebrow="Who can join" title="Three ways to work with us.">
        <Cards
          cols={3}
          items={[
            {
              icon: 'salon',
              title: 'Salons & academies',
              body: `Already one of our ${companyData.stats.salonPartners} partner salons, or run an academy? Send your staff or trainees out on bookings near you and earn from requests you would never have got.`,
            },
            {
              icon: 'scissors',
              title: 'Freelance professionals',
              body: 'Independent stylists, barbers and beauticians. Get steady bookings in your area without running a shop.',
            },
            {
              icon: 'brush',
              title: 'Bridal & makeup artists',
              body: 'Have free days between weddings and events? Fill them with bookings at hotels and homes.',
            },
          ]}
        />
      </Section>

      <Section tone="off" eyebrow="What you get" title="We bring the customers. You bring the skill.">
        <Cards
          tone="white"
          items={[
            { title: 'Bookings near you', body: 'Requests from hotels, PGs, hostels and homes in your area.' },
            { title: 'A trusted brand', body: 'Customers and hotels trust one brand and one standard. You carry it.' },
            { title: 'Our branded kit', body: 'You go out with our kit, so every customer sees the same quality.' },
            { title: 'Work in your free time', body: 'Take bookings when you are free, around your salon or studio hours.' },
          ]}
        />
      </Section>

      <Section eyebrow="Our standard" title="What we expect from every professional.">
        <Cards
          cols={3}
          items={[
            { title: 'Trained and skilled', body: 'Proper training in the services you take, from a salon, academy or experience.' },
            { title: 'Hygiene and care', body: 'Use the sealed kit, keep tools clean, and leave every space clean.' },
            { title: 'On time, every time', body: 'Guests and hotels plan around you. Punctuality is part of the service.' },
          ]}
        />
      </Section>

      <Section id="join" tone="off" eyebrow="How to join" title="Getting started is simple.">
        <Steps
          tone="off"
          steps={[
            { title: 'Contact us', body: `Call or WhatsApp ${companyData.officialPhone} and tell us what you do and where you are.` },
            { title: 'Meet and check', body: 'We meet you, see your work and explain our standards and kit.' },
            { title: 'Start taking bookings', body: 'We send you requests near you that match your services.' },
          ]}
        />
      </Section>

      <Section
        tone="navy"
        eyebrow="Already a salon partner?"
        title="Manage your salon bookings in the Jayple Partner app."
        lead="Our salon partners keep using the Jayple Partner app for in-salon bookings, alongside home and hotel work."
      >
        <AppStoreActions type="partner" />
      </Section>

      <ContactBand title="Want to work with us?" lead="Call or WhatsApp us. We are onboarding professionals in Trichy now." />
    </>
  )
}
