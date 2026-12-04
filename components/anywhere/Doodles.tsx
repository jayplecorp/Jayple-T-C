import type { ReactNode } from 'react'

/* Hand-drawn style doodle icons (no emoji). Loose strokes on a soft lime blob,
   so they read as sketches rather than system icons. */

const paths: Record<string, ReactNode> = {
  hotel: (
    <>
      <path d="M14 54 L14 16 Q14 13 17 13 L47 13 Q50 13 50 16 L50 54" />
      <path d="M9 54.5 Q32 53 55 54.5" />
      <path d="M21 21h5M30 21h4M38 21h5M21 29h5M30 29h4M38 29h5M21 37h5M38 37h5" />
      <path d="M28 54 L28 43 Q32 40 36 43 L36 54" />
      <path d="M22 8 Q32 5 42 8" />
    </>
  ),
  pg: (
    <>
      <path d="M10 54 L10 22 L28 12 L28 54" />
      <path d="M28 54 L28 24 L52 24 L52 54" />
      <path d="M7 54.5 Q32 53 56 54.5" />
      <path d="M16 26h5M16 34h5M16 42h5M34 31h5M43 31h4M34 39h5M43 39h4" />
      <path d="M38 54 L38 47 L44 47 L44 54" />
    </>
  ),
  hostel: (
    <>
      <path d="M12 52 L12 18M52 52 L52 18" />
      <path d="M12 26 Q32 24 52 26M12 44 Q32 42 52 44" />
      <path d="M16 26 Q20 20 26 22 Q30 24 28 26" />
      <path d="M16 44 Q20 38 26 40 Q30 42 28 44" />
      <path d="M44 18 L44 44" />
      <path d="M44 22h8M44 30h8M44 38h8" />
    </>
  ),
  home: (
    <>
      <path d="M8 30 L32 10 L56 30" />
      <path d="M14 26 L14 54 L50 54 L50 26" />
      <path d="M27 54 L27 40 Q32 36 37 40 L37 54" />
      <path d="M41 18 L41 11 L46 11 L46 22" />
      <path d="M19 33h5v5h-5z" />
    </>
  ),
  kit: (
    <>
      <path d="M10 24 Q10 20 14 20 L50 20 Q54 20 54 24 L54 50 Q54 54 50 54 L14 54 Q10 54 10 50 Z" />
      <path d="M24 20 L24 14 Q24 11 27 11 L37 11 Q40 11 40 14 L40 20" />
      <path d="M10 34 Q32 36 54 34" />
      <path d="M29 31 L35 31 L35 38 L29 38 Z" />
    </>
  ),
  chair: (
    <>
      <path d="M18 10 Q17 30 20 34 L44 34 Q47 30 46 10" />
      <path d="M16 34 Q32 38 48 34 L48 40 L16 40 Z" />
      <path d="M20 40 L18 55M44 40 L46 55M32 40 L32 52" />
    </>
  ),
  scissors: (
    <>
      <circle cx="17" cy="45" r="7" />
      <circle cx="17" cy="21" r="7" />
      <path d="M23 41 L54 16M23 25 L54 50" />
      <path d="M36 33 Q37 33 37 34" />
    </>
  ),
  broom: (
    <>
      <path d="M46 8 L30 34" />
      <path d="M24 31 L37 38 L32 52 Q22 50 14 44 Z" />
      <path d="M20 44 L25 37M25 48 L30 40M16 41 L21 34" />
    </>
  ),
  traveller: (
    <>
      <path d="M14 22 L50 22 Q53 22 53 25 L53 50 Q53 53 50 53 L14 53 Q11 53 11 50 L11 25 Q11 22 14 22 Z" />
      <path d="M24 22 L24 15 Q24 12 27 12 L37 12 Q40 12 40 15 L40 22" />
      <path d="M22 22 L22 53M42 22 L42 53" />
      <path d="M8 58 Q32 56 56 58" />
    </>
  ),
  heart: (
    <>
      <path d="M32 52 Q10 38 12 23 Q14 12 24 13 Q30 14 32 21 Q34 14 40 13 Q50 12 52 23 Q54 38 32 52 Z" />
      <path d="M22 26 Q23 21 27 20" />
    </>
  ),
  salon: (
    <>
      <path d="M24 8 L40 8 L40 48 L24 48 Z" />
      <path d="M24 16 L40 24M24 26 L40 34M24 36 L40 44" />
      <path d="M20 8 Q32 4 44 8M20 48 Q32 52 44 48" />
      <path d="M30 52 L30 57 L34 57 L34 52" />
    </>
  ),
  brush: (
    <>
      <path d="M44 12 Q52 10 52 18 L32 40 L26 34 Z" />
      <path d="M26 34 Q18 36 16 44 Q14 52 8 54 Q22 58 28 50 Q32 44 32 40" />
      <path d="M40 20 L44 24" />
    </>
  ),
  news: (
    <>
      <path d="M12 14 L48 14 L48 52 Q48 54 46 54 L14 54 Q10 54 10 50 L10 22" />
      <path d="M48 24 L54 24 L54 50 Q54 54 50 54" />
      <path d="M17 22h24M17 30h10M17 38h24M17 46h18" />
      <path d="M32 28h9v6h-9z" />
    </>
  ),
  phone: (
    <>
      <path d="M20 8 L44 8 Q47 8 47 11 L47 53 Q47 56 44 56 L20 56 Q17 56 17 53 L17 11 Q17 8 20 8 Z" />
      <path d="M28 13h8M30 50h4" />
      <path d="M24 26 Q32 22 40 26M26 33 Q32 30 38 33" />
    </>
  ),
  pin: (
    <>
      <path d="M32 56 Q14 36 14 25 Q14 10 32 9 Q50 10 50 25 Q50 36 32 56 Z" />
      <circle cx="32" cy="25" r="7" />
    </>
  ),
  sparkle: (
    <>
      <path d="M32 8 Q34 28 54 32 Q34 36 32 56 Q30 36 10 32 Q30 28 32 8 Z" />
      <path d="M50 10 L50 18M46 14 L54 14" />
    </>
  ),
}

export type DoodleName = keyof typeof paths

export function Doodle({ name, className = '' }: { name: string; className?: string }) {
  const body = paths[name]
  if (!body) return null
  return (
    <span className={`relative inline-flex h-20 w-20 items-center justify-center ${className}`} aria-hidden="true">
      <svg viewBox="0 0 64 64" className="absolute inset-0 h-full w-full">
        <path
          d="M10 34 Q6 14 26 9 Q46 4 55 20 Q63 38 48 52 Q32 62 17 52 Q11 46 10 34 Z"
          fill="#C8D620"
          opacity="0.28"
        />
      </svg>
      <svg
        viewBox="0 0 64 64"
        className="relative h-[58px] w-[58px] -rotate-3"
        fill="none"
        stroke="#0B1B36"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {body}
      </svg>
    </span>
  )
}
