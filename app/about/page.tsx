import type { Metadata } from 'next'
import Link from 'next/link'
import { companyData, teamData } from '@/lib/companyData'
import { A, TrichyBand, Hero, PrimaryButton, GhostButton, Section, Cards, Stats, ContactBand } from '@/components/anywhere/Blocks'

export const metadata: Metadata = {
  title: 'Our Story',
  description:
    'Why we started with a salon booking platform, how it built our network of professionals, and how we are now bringing grooming to hotels, PGs, hostels and homes.',
  alternates: { canonical: 'https://corporate.jayple.in/about/' },
}

const [founder, coFounder] = teamData.founders

export default function AboutPage() {
  return (
    <>
      <Hero
        crumbs={[{ label: 'Home', href: '/' }, { label: 'Our Story', href: '/about' }]}
        eyebrow={`${companyData.name} · ${companyData.operatingMarket}`}
        title="Personal grooming,"
        highlight="wherever you are."
        lead={`That is the whole idea behind ${A.name}. This is how we got here, and where we are going, starting in ${companyData.liveCity}.`}
        image={{ src: '/images/team/jayaprakash.webp', alt: `${founder.name}, ${founder.role}` }}
      >
        <PrimaryButton href="/hotels">Partner with us</PrimaryButton>
        <GhostButton href="/team">Meet the team</GhostButton>
      </Hero>

      <TrichyBand />

      <Section eyebrow="Our mission" title={A.tagline}>
        <div className="max-w-3xl text-base sm:text-lg text-text-soft leading-relaxed space-y-4">
          <p>
            Customers can be anyone, and they can be anywhere: a traveller in a hotel room, a student in a hostel,
            a working professional in a PG, or a family at home. Wherever they are, we want to bring them the
            grooming they need, done by trained professionals, to one standard.
          </p>
          <p>
            Hotels, PGs and hostels are our main channels. A guest simply asks the front desk, the hotel books us,
            and our professional arrives with a sealed, branded kit.
          </p>
        </div>
      </Section>

      <Section tone="off" eyebrow="The story" title="Why we started with a booking app.">
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            {
              tag: '1 · The idea',
              title: 'Grooming at your own place',
              body: 'From the start, our plan was to take trained professionals to customers, wherever they stay.',
            },
            {
              tag: '2 · The problem',
              title: 'No professionals to send',
              body: `When we started in ${companyData.liveCity}, we could not find enough trained people ready to go out and serve customers.`,
            },
            {
              tag: '3 · The answer',
              title: 'Build the network first',
              body: `We launched Jayple, a salon booking platform, on ${companyData.launchDate} and brought ${companyData.stats.salonPartners} salons onto it. Their staff, academies and contacts became our professionals.`,
            },
          ].map((s) => (
            <div key={s.tag} className="bg-white border border-surface-border rounded-2xl p-7">
              <span className="text-xs font-bold uppercase tracking-widest text-lime-dark">{s.tag}</span>
              <h3 className="mt-3 font-display font-bold text-xl text-navy">{s.title}</h3>
              <p className="mt-2 text-sm sm:text-base text-text-soft leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 max-w-3xl text-base sm:text-lg text-text-soft leading-relaxed">
          Today we have the people. So we are going back to the idea we started with: {A.name}, beginning with
          hotel partnerships in {companyData.liveCity}.
        </p>
      </Section>

      <Section eyebrow="Our professionals" title="Who goes out under our name.">
        <Cards
          cols={3}
          items={[
            { title: 'Partner salons & academies', body: `Staff and trainees from our ${companyData.stats.salonPartners} partner salons, including salons with their own academies.` },
            { title: 'Freelancers', body: 'Independent professionals who meet our standards and serve their area.' },
            { title: 'Bridal artists', body: 'Studio artists who work with us in their free time.' },
          ]}
        />
      </Section>

      <Section tone="off" eyebrow="How we work" title="What we hold ourselves to.">
        <Cards
          tone="white"
          items={[
            { title: 'Trained hands only', body: 'Every professional is trained, and checked by us before their first booking.' },
            { title: 'One brand, one kit', body: 'Every visit uses our sealed, branded kit, so quality does not depend on who comes.' },
            { title: 'Respect the space', body: 'A guest’s room or a family’s home is left clean, every time.' },
            { title: 'Easy for partners', body: 'Hotels and hostels book with one call, with nothing to set up.' },
          ]}
        />
      </Section>

      <Section tone="navy" eyebrow="Roadmap" title="Where we are going.">
        <Cards
          tone="navy"
          cols={3}
          items={[
            { tag: 'Built', title: 'Jayple booking platform', body: `Live in ${companyData.liveCity} on Android, iOS and the web, with ${companyData.stats.salonPartners} partner salons.` },
            { tag: 'Now', title: A.name, body: 'Our own booking app, with hotel partnerships first, then PGs, hostels and homes.' },
            { tag: 'Next', title: 'Our own academy', body: 'Train and certify professionals ourselves, to one standard, as we grow to more cities.' },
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

      <Section
        eyebrow="Founders"
        title="Started by two students in Trichy."
        lead={`${companyData.name} was founded by ${founder.name} (${founder.role}) and ${coFounder.name} (${coFounder.role}), with a growing team across technology, marketing and partner operations.`}
      >
        <Link href="/team" className="text-sm font-bold text-lime-dark">Meet the full team →</Link>
      </Section>

      <ContactBand />
    </>
  )
}
