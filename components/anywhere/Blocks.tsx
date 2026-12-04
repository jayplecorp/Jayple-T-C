import Link from 'next/link'
import Image from 'next/image'
import type { ReactNode } from 'react'
import { companyData } from '@/lib/companyData'
import { Doodle } from './Doodles'

/* Shared building blocks for the GroomAnywhere corporate pages.
   Server components only: plain markup, theme tokens from tailwind.config.ts. */

export const A = companyData.anywhere
export const telHref = `tel:${companyData.officialPhone.replace(/\s/g, '')}`

type Crumb = { label: string; href: string }

export function Hero({
  eyebrow,
  title,
  highlight,
  lead,
  crumbs,
  image,
  children,
}: {
  eyebrow: string
  title: string
  highlight?: string
  lead: string
  crumbs?: Crumb[]
  image?: { src: string; alt: string }
  children?: ReactNode
}) {
  return (
    <section className="relative bg-hero-gradient pt-32 pb-20 lg:pt-40 lg:pb-24 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(circle 800px at 75% 25%, rgba(200,214,32,0.09) 0%, transparent 60%)' }}
      />
      <div className={`max-w-7xl mx-auto px-6 lg:px-8 relative z-10 ${image ? 'grid lg:grid-cols-12 gap-12 items-center' : ''}`}>
        <div className={image ? 'lg:col-span-7' : ''}>
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-text-on-dark-muted font-medium">
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-2">
                  {i > 0 && <span className="opacity-50">/</span>}
                  {i === crumbs.length - 1 ? (
                    <span className="text-white" aria-current="page">{c.label}</span>
                  ) : (
                    <Link href={c.href} className="hover:text-white">{c.label}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-lime/10 border border-lime/20 text-xs font-bold text-lime tracking-wide mb-7">
          {eyebrow}
        </span>
        <h1 className="font-display font-extrabold text-[36px] sm:text-[50px] lg:text-[60px] text-white leading-[1.06] tracking-tight max-w-4xl">
          {title}
          {highlight && (
            <span className="block bg-clip-text text-transparent bg-gradient-to-r from-lime to-lime-bright">{highlight}</span>
          )}
        </h1>
        <p className="mt-6 text-lg sm:text-xl text-text-on-dark-soft max-w-2xl leading-relaxed">{lead}</p>
        {children && <div className="mt-10 flex flex-wrap gap-4">{children}</div>}
        </div>
        {image && (
          <div className="lg:col-span-5 relative">
            <div className="absolute -inset-3 rounded-[28px] border-2 border-dashed border-lime/40 rotate-2" aria-hidden="true" />
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl">
              <Image src={image.src} alt={image.alt} fill priority sizes="(min-width:1024px) 40vw, 100vw" className="object-cover object-[center_30%]" />
            </div>
            <span className="absolute -bottom-4 -left-4 rounded-2xl bg-lime px-4 py-2 font-display text-sm font-extrabold text-navy shadow-lime">
              Now in {companyData.liveCity}
            </span>
          </div>
        )}
      </div>
    </section>
  )
}

export function PrimaryButton({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className="inline-flex items-center px-6 py-3.5 bg-lime text-navy text-sm font-bold rounded-xl shadow-lime hover:bg-lime-bright transition-colors">
      {children}
    </Link>
  )
}

export function GhostButton({ href, children, dark = true }: { href: string; children: ReactNode; dark?: boolean }) {
  const cls = dark
    ? 'border-white/25 text-white hover:bg-white/10'
    : 'border-surface-border text-navy hover:bg-surface-off'
  const external = href.startsWith('http') || href.startsWith('tel:') || href.startsWith('mailto:')
  return external ? (
    <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className={`inline-flex items-center px-6 py-3.5 border text-sm font-semibold rounded-xl transition-colors ${cls}`}>
      {children}
    </a>
  ) : (
    <Link href={href} className={`inline-flex items-center px-6 py-3.5 border text-sm font-semibold rounded-xl transition-colors ${cls}`}>
      {children}
    </Link>
  )
}

export function Section({
  id,
  eyebrow,
  title,
  lead,
  tone = 'white',
  children,
}: {
  id?: string
  eyebrow?: string
  title: string
  lead?: string
  tone?: 'white' | 'off' | 'navy'
  children?: ReactNode
}) {
  const bg = tone === 'navy' ? 'bg-navy text-white' : tone === 'off' ? 'bg-surface-off' : 'bg-white'
  const titleCls = tone === 'navy' ? 'text-white' : 'text-navy'
  const leadCls = tone === 'navy' ? 'text-text-on-dark-soft' : 'text-text-soft'
  const eyebrowCls = tone === 'navy' ? 'text-lime' : 'text-lime-dark'
  return (
    <section id={id} className={`py-20 lg:py-24 ${bg} border-b border-surface-border/60 scroll-mt-24`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {eyebrow && <span className={`text-xs font-bold uppercase tracking-widest block ${eyebrowCls}`}>{eyebrow}</span>}
        <h2 className={`mt-3 font-display font-extrabold text-[28px] sm:text-[36px] lg:text-[40px] leading-tight tracking-tight max-w-3xl ${titleCls}`}>
          {title}
        </h2>
        {lead && <p className={`mt-4 text-base sm:text-lg max-w-2xl leading-relaxed ${leadCls}`}>{lead}</p>}
        {children && <div className="mt-12">{children}</div>}
      </div>
    </section>
  )
}

export type CardItem = { icon?: string; title: string; body: string; href?: string; tag?: string }

export function Cards({ items, cols = 4, tone = 'off' }: { items: CardItem[]; cols?: 2 | 3 | 4; tone?: 'off' | 'white' | 'navy' }) {
  const grid = cols === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : cols === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'
  const card =
    tone === 'navy'
      ? 'bg-navy-deep border-white/10'
      : tone === 'white'
        ? 'bg-white border-surface-border'
        : 'bg-surface-off border-surface-border'
  const t = tone === 'navy' ? 'text-white' : 'text-navy'
  const b = tone === 'navy' ? 'text-text-on-dark-soft' : 'text-text-soft'
  return (
    <div className={`grid gap-6 ${grid}`}>
      {items.map((c) => {
        const inner = (
          <>
            {c.tag && <span className={`text-xs font-bold uppercase tracking-widest ${tone === 'navy' ? 'text-lime' : 'text-lime-dark'}`}>{c.tag}</span>}
            {c.icon && <Doodle name={c.icon} className="-ml-2" />}
            <h3 className={`mt-3 font-display font-bold text-lg sm:text-xl ${t}`}>{c.title}</h3>
            <p className={`mt-2 text-sm leading-relaxed ${b}`}>{c.body}</p>
            {c.href && <span className={`mt-4 inline-block text-sm font-bold ${tone === 'navy' ? 'text-lime' : 'text-lime-dark'}`}>Learn more →</span>}
          </>
        )
        return c.href ? (
          <Link key={c.title} href={c.href} className={`block border rounded-2xl p-7 hover:shadow-md transition-shadow ${card}`}>
            {inner}
          </Link>
        ) : (
          <div key={c.title} className={`border rounded-2xl p-7 ${card}`}>
            {inner}
          </div>
        )
      })}
    </div>
  )
}

export function Steps({ steps, tone = 'white' }: { steps: { title: string; body: string }[]; tone?: 'white' | 'off' }) {
  return (
    <ol className={`grid gap-6 sm:grid-cols-2 ${steps.length >= 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'}`}>
      {steps.map((s, i) => (
        <li key={s.title} className={`border border-surface-border rounded-2xl p-7 ${tone === 'off' ? 'bg-surface-off' : 'bg-white'}`}>
          <span className="font-display font-extrabold text-3xl text-lime-dark">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="mt-3 font-display font-bold text-lg text-navy">{s.title}</h3>
          <p className="mt-2 text-sm text-text-soft leading-relaxed">{s.body}</p>
        </li>
      ))}
    </ol>
  )
}

export const SERVICES = [
  { title: 'Haircut & styling', img: '/images/services/haircut.webp' },
  { title: 'Beard & shave', img: '/images/services/beard grooming.webp' },
  { title: 'Facial & cleanup', img: '/images/services/facial.webp' },
  { title: 'Hair colouring', img: '/images/services/hair colouring.webp' },
  { title: 'Manicure', img: '/images/services/manicure.webp' },
  { title: 'Pedicure', img: '/images/services/pedicure.webp' },
  { title: 'Head & body massage', img: '/images/services/massage.webp' },
  { title: 'Bridal & groom makeup', img: '/images/services/bridal and groom.webp' },
]

export function ServiceGrid() {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
      {SERVICES.map((s) => (
        <figure key={s.title} className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-navy">
          <Image src={s.img} alt={s.title} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover opacity-90" />
          <figcaption className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-navy-deep/95 to-transparent font-display font-bold text-white text-sm sm:text-base">
            {s.title}
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export function Stats({ items }: { items: [string, string][] }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden">
      {items.map(([v, l]) => (
        <div key={l} className="bg-navy-deep py-8 px-6 text-center">
          <span className="font-display font-extrabold text-[34px] sm:text-[44px] text-lime leading-none block">{v}</span>
          <span className="text-xs font-semibold text-text-on-dark-muted uppercase tracking-wider block mt-2">{l}</span>
        </div>
      ))}
    </div>
  )
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="max-w-3xl divide-y divide-surface-border border-y border-surface-border">
      {items.map((f) => (
        <details key={f.q} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-bold text-navy text-base sm:text-lg">
            {f.q}
            <span className="text-lime-dark text-xl transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <p className="mt-3 text-sm sm:text-base text-text-soft leading-relaxed">{f.a}</p>
        </details>
      ))}
    </div>
  )
}

export function ContactBand({
  title = 'Let’s talk.',
  lead = 'Call or WhatsApp us directly. We usually reply the same day.',
}: {
  title?: string
  lead?: string
}) {
  return (
    <section className="py-20 lg:py-24 bg-navy text-white relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(circle 700px at 50% 0%, rgba(200,214,32,0.10) 0%, transparent 60%)' }}
      />
      <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center relative z-10">
        <h2 className="font-display font-extrabold text-[30px] sm:text-[40px] tracking-tight">{title}</h2>
        <p className="mt-4 text-base sm:text-lg text-text-on-dark-soft max-w-2xl mx-auto leading-relaxed">{lead}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <GhostButton href={companyData.whatsapp}>WhatsApp us</GhostButton>
          <a href={telHref} className="inline-flex items-center px-6 py-3.5 bg-lime text-navy text-sm font-bold rounded-xl shadow-lime hover:bg-lime-bright transition-colors">
            Call {companyData.officialPhone}
          </a>
          <GhostButton href={`mailto:${companyData.businessEmail}`}>{companyData.businessEmail}</GhostButton>
        </div>
      </div>
    </section>
  )
}

export function TrichyBand() {
  return (
    <section className="bg-lime">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
        <span className="font-display font-extrabold text-navy text-lg sm:text-xl whitespace-nowrap">Launching first in {companyData.liveCity}</span>
        <span className="hidden sm:block h-6 w-px bg-navy/25" aria-hidden="true" />
        <p className="text-sm sm:text-base text-navy/80 leading-relaxed">
          We are starting with hotels, PGs, hostels and homes across {companyData.liveCity}, Tamil Nadu, with professionals from our {companyData.stats.salonPartners} partner salons in the city. More cities come after.
        </p>
      </div>
    </section>
  )
}

/* The GroomAnywhere booking app (coming soon). Same idea as the Jayple app,
   but the professional comes to you. Until launch, bookings go via WhatsApp. */
const APP_FEATURES = [
  ['Pick a service', 'Haircut, shave, facial, manicure, massage, bridal and more.'],
  ['Choose your place', 'Your hotel room, PG, hostel or home.'],
  ['Pick a time', 'Book for now or later, and get a confirmed slot.'],
  ['Track and pay', 'See who is coming, track them, and pay in the app.'],
] as const

export function AppBand({ tone = 'navy' }: { tone?: 'navy' | 'off' }) {
  const dark = tone === 'navy'
  return (
    <section className={dark ? 'bg-navy-deep' : 'bg-surface-off'}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 sm:py-20 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-lime px-3 py-1 text-xs font-bold text-navy">
            App coming soon
          </span>
          <h2 className={`mt-4 font-display font-extrabold text-3xl sm:text-4xl leading-tight ${dark ? 'text-white' : 'text-navy'}`}>
            Book grooming in the {A.name} app.
          </h2>
          <p className={`mt-4 text-base sm:text-lg leading-relaxed max-w-xl ${dark ? 'text-text-on-dark-soft' : 'text-text-soft'}`}>
            Just like booking a salon on Jayple, but the professional comes to you. Customers book for themselves,
            and hotels, PGs and hostels can book for their guests.
          </p>
          <ul className="mt-8 grid sm:grid-cols-2 gap-5">
            {APP_FEATURES.map(([t, b], i) => (
              <li key={t} className="flex gap-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lime font-display text-sm font-extrabold text-navy">
                  {i + 1}
                </span>
                <span>
                  <span className={`block font-bold ${dark ? 'text-white' : 'text-navy'}`}>{t}</span>
                  <span className={`block text-sm leading-relaxed ${dark ? 'text-text-on-dark-muted' : 'text-text-soft'}`}>{b}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PrimaryButton href={companyData.whatsapp}>Book on WhatsApp for now</PrimaryButton>
            <span className={`text-sm ${dark ? 'text-text-on-dark-muted' : 'text-text-muted'}`}>
              Android and iOS, launching in {companyData.liveCity}.
            </span>
          </div>
        </div>

        {/* Simple phone mock-up of the booking flow */}
        <div className="flex justify-center" aria-hidden="true">
          <div className="w-[260px] rounded-[2.5rem] border-[10px] border-navy bg-white p-4 shadow-2xl ring-1 ring-white/10 -rotate-2">
            <div className="mx-auto mb-4 h-1.5 w-16 rounded-full bg-surface-border" />
            <p className="font-display text-lg font-extrabold text-navy leading-none">{A.name}</p>
            <p className="mt-1 text-[11px] text-text-muted">Where should we come?</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[['hotel', 'Hotel room'], ['pg', 'PG'], ['hostel', 'Hostel'], ['home', 'Home']].map(([d, l], i) => (
                <div key={l} className={`flex flex-col items-center rounded-xl border p-1.5 ${i === 0 ? 'border-lime-dark bg-lime/15' : 'border-surface-border'}`}>
                  <span className="scale-[0.55] -my-4"><Doodle name={d} /></span>
                  <span className="text-[11px] font-bold text-navy">{l}</span>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-text-muted">Service</p>
            <div className="mt-1.5 space-y-1.5">
              {['Haircut & beard', 'Facial'].map((s, i) => (
                <div key={s} className="flex items-center justify-between rounded-lg bg-surface-off px-3 py-2">
                  <span className="text-xs font-bold text-navy">{s}</span>
                  <span className={`h-3.5 w-3.5 rounded-full border-2 ${i === 0 ? 'border-lime-dark bg-lime' : 'border-surface-border'}`} />
                </div>
              ))}
            </div>
            <p className="mt-4 text-[11px] text-text-muted">Time</p>
            <div className="mt-1.5 flex gap-1.5">
              {['Now', '6:00 PM', '7:30 PM'].map((t, i) => (
                <span key={t} className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${i === 1 ? 'bg-navy text-white' : 'bg-surface-off text-navy'}`}>{t}</span>
              ))}
            </div>
            <div className="mt-5 rounded-full bg-lime py-2.5 text-center text-sm font-extrabold text-navy">Book professional</div>
          </div>
        </div>
      </div>
    </section>
  )
}
