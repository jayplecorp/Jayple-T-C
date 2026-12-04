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
