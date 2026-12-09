'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Plus, Minus } from 'lucide-react'

const PROCESS_CARDS = [
  {
    title: '1. Fresh Raw Ingredients',
    description:
      'Red chillies, shallots, garlic, lemongrass, and herbs sourced directly from trusted local suppliers every week.',
    image: '/grown-not-made/g1.webp',
  },
  {
    title: '2. Fresh Blending (Kisar)',
    description:
      'Every batch of raw produce is washed, sorted, and freshly ground to release natural aroma and vibrant flavor.',
    image: '/grown-not-made/g2.webp',
  },
  {
    title: '3. Slow Traditional Cooking',
    description:
      'Simmered patiently at controlled temperatures to achieve authentic Malay taste with zero artificial preservatives.',
    image: '/grown-not-made/g3.webp',
  },
  {
    title: '4. Packing & Freezing',
    description:
      'Hygienically sealed in food-grade pouches and immediately frozen to lock in peak freshness until it reaches your kitchen.',
    image: '/grown-not-made/g4.webp',
  },
]

const STAGES = [
  {
    step: '01',
    label: 'SOURCING & BLENDING',
    title: 'SUPPLIER TO BLENDER',
    description:
      'Fresh chillies, onions, ginger, and aromatic herbs are inspected upon arrival, thoroughly cleaned, and blended fresh.',
  },
  {
    step: '02',
    label: 'COOKING',
    title: 'SLOW-SIMMERED PERFECTION',
    description:
      'Our chefs cook each batch using calibrated traditional recipes so every pouch delivers rich, consistent heritage flavor.',
  },
  {
    step: '03',
    label: 'PACKING & FREEZER',
    title: 'SEALED & FROZEN FRESH',
    description:
      'Packed hygienically and transferred straight to our cold-chain freezer—preserving natural taste without chemical preservatives.',
  },
]

const COLD_CHAIN_PILLARS = [
  {
    title: 'FRESH RAW SELECTION',
    description:
      'Only crisp, vibrant chillies, onions, and whole spices pass our kitchen quality check before entering production.',
    image: '/grown-not-made/1.webp',
  },
  {
    title: 'CAREFUL COOKING',
    description:
      'Controlled heat brings out natural sweetness and spice depth while keeping every ingredient clean and wholesome.',
    image: '/grown-not-made/2.webp',
  },
  {
    title: 'HOMEMADE TASTE, ANYTIME',
    description:
      'Frozen at peak freshness, ready when you are. Just thaw, simmer, and serve rich homemade flavor to your family in minutes.',
    image: '/grown-not-made/3.webp',
  },
]

const FAQS = [
  {
    q: 'Why does AWANG Brand start with fresh raw ingredients instead of dried powders?',
    a: 'Fresh chillies, shallots, garlic, and ginger give our pastes an unmistakable home-cooked aroma and vibrant natural color that artificial flavorings or powders simply cannot match.',
  },
  {
    q: 'What happens during the blending (kisar) and cooking process?',
    a: 'Raw ingredients are washed, sorted, and blended fresh daily, then slow-cooked in calibrated batches so the spices caramelize and infuse properly.',
  },
  {
    q: 'Why are AWANG pastes packed and stored in the freezer?',
    a: 'Freezing is nature’s purest way to preserve food. By sealing and freezing right after cooking, we keep every paste fresh without needing artificial preservatives.',
  },
  {
    q: 'Are all ingredients HALAL and safe for daily family meals?',
    a: 'Yes. Every AWANG Brand paste is certified HALAL by JAKIM, made with 100% natural spices, and contains no added sugar or artificial preservatives.',
  },
  {
    q: 'How should I store and prepare AWANG frozen pastes at home?',
    a: 'Keep pouches frozen until ready to cook. Simply thaw briefly, pour into your pan with your choice of protein or vegetables, and simmer—dinner is ready in minutes.',
  },
]

const STATEMENT_W = 900
const STATEMENT_K = 1.2
const STATEMENT_GAP = 20
const STATEMENT_PAD = 120
const STATEMENT_LS = 0.08
const STATEMENT_WS = -0.1
const STATEMENT_SIZE = 130

const STATEMENT_LINES: { parts: { text: string; fill: string }[] }[] = [
  {
    parts: [
      { text: 'ALL-IN', fill: '#540B26' },
      { text: ' ON', fill: '#FFFFFF' },
    ],
  },
  {
    parts: [{ text: 'FRESHNESS', fill: '#FFFFFF' }],
  },
  {
    parts: [
      { text: 'ALL-IN', fill: '#540B26' },
      { text: ' ON', fill: '#FFFFFF' },
    ],
  },
  {
    parts: [{ text: 'TASTE', fill: '#FFFFFF' }],
  },
]

export function ContactClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [cap, setCap] = useState(0.7)
  const carouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const measure = async () => {
      await document.fonts.ready
      const el = document.getElementById('contact-statement-svg')
      if (!el) return
      const cs = getComputedStyle(el)
      const ctx = document.createElement('canvas').getContext('2d')
      if (!ctx) return
      ctx.font = `${cs.fontWeight} 100px ${cs.fontFamily}`
      const m = ctx.measureText('H')
      setCap(m.actualBoundingBoxAscent / 100)
    }
    measure()
  }, [])

  const statementInkH = cap * STATEMENT_SIZE * STATEMENT_K
  const statementBaselines: number[] = []
  let sy = STATEMENT_PAD
  for (let i = 0; i < STATEMENT_LINES.length; i++) {
    sy += statementInkH
    statementBaselines.push(sy)
    sy += STATEMENT_GAP
  }
  const STATEMENT_H = sy - STATEMENT_GAP + STATEMENT_PAD

  const scrollToSlide = useCallback((index: number) => {
    const el = carouselRef.current
    if (!el) return
    const cards = el.querySelectorAll<HTMLElement>('[data-process-card]')
    const target = cards[index]
    if (target) {
      el.scrollTo({
        left: target.offsetLeft - el.offsetLeft,
        behavior: 'smooth',
      })
      setActiveSlide(index)
    }
  }, [])

  const handleCarouselScroll = useCallback(() => {
    const el = carouselRef.current
    if (!el) return
    const cards = Array.from(el.querySelectorAll<HTMLElement>('[data-process-card]'))
    if (!cards.length) return
    const scrollCenter = el.scrollLeft + el.clientWidth / 2
    let closestIdx = 0
    let minDist = Infinity
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft - el.offsetLeft + card.offsetWidth / 2
      const dist = Math.abs(cardCenter - scrollCenter)
      if (dist < minDist) {
        minDist = dist
        closestIdx = idx
      }
    })
    setActiveSlide(closestIdx)
  }, [])

  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      const el = carouselRef.current
      if (!el || el.scrollWidth <= el.clientWidth + 10) return
      const next = (activeSlide + 1) % PROCESS_CARDS.length
      scrollToSlide(next)
    }, 3500)
    return () => clearInterval(timer)
  }, [activeSlide, isPaused, scrollToSlide])

  return (
    <main className="w-full bg-[#FAF6ED] font-sans overflow-hidden">
      {/* ==========================================
          1. HERO SECTION (Cream + bgfood.webp)
      ========================================== */}
      <section className="relative w-full min-h-[580px] sm:min-h-[680px] lg:h-[min(calc(100vw*941/1671),941px)] bg-[#FAF6ED] text-[#4A0A1A] pt-24 sm:pt-28 pb-16 px-6 sm:px-12 flex items-center justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-contain bg-center bg-no-repeat pointer-events-none lg:opacity-100 max-lg:opacity-[0.55]"
          style={{ backgroundImage: "url('/kitchen-partners/bgfood.webp')" }}
        />

        <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center text-center">
          <h1 className="text-5xl sm:text-7xl lg:text-[5.25rem] xl:text-[6rem] font-black uppercase tracking-tight leading-[0.94] mb-6 sm:mb-7 text-[#CC0000] font-heinz">
            FRESHLY SOURCED
            <br />
            AUTHENTICALLY
            <br />
            MADE
          </h1>

          <p className="text-sm sm:text-base lg:text-[17px] font-medium leading-relaxed text-[#4A0A1A] max-w-lg">
            Great Malaysian flavor starts with real, fresh produce. From supplier-selected chillies and shallots to fresh blending, slow cooking, hygienic packing, and instant freezing—every step protects natural taste.
          </p>
        </div>
      </section>

      {/* ==========================================
          2. RED 4-COLUMN SECTION: FROM SUPPLIER TO FREEZER
      ========================================== */}
      <section className="w-full bg-[#CC0000] text-white py-16 sm:py-24 px-5 sm:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-[1360px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <h2 className="text-4xl sm:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight leading-[0.96] font-heinz">
              OUR FRESH PROCESS
            </h2>
            <p className="mt-4 text-sm sm:text-base lg:text-[17px] text-white/95 leading-relaxed max-w-2xl mx-auto">
              Every pouch of AWANG Brand paste follows a clean, transparent journey designed to preserve natural spices without shortcuts.
            </p>
          </div>

          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setTimeout(() => setIsPaused(false), 4000)}
            className="flex lg:grid lg:grid-cols-4 gap-5 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {PROCESS_CARDS.map((item) => (
              <div
                key={item.title}
                data-process-card
                className="w-[82%] sm:w-[46%] lg:w-auto shrink-0 snap-start flex flex-col"
              >
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 82vw, (max-width: 1024px) 46vw, 25vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="text-lg sm:text-xl font-extrabold text-white mb-1.5 leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="flex lg:hidden items-center justify-center gap-2.5 mt-6">
            {PROCESS_CARDS.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${activeSlide === idx ? 'w-7 bg-white' : 'w-2.5 bg-white/40'
                  }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          3. CREAM SPLIT SECTION: 100% FRESH SPICES
      ========================================== */}
      <section className="w-full bg-[#FAF6ED] py-16 sm:py-24 lg:py-28 px-4 sm:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-10 lg:gap-14 items-center">
          <Image
            src="/grown-not-made/grown.webp"
            alt="AWANG Brand Cili Kering, Lemak Cili Padi and Sambal Bites frozen pastes"
            width={1200}
            height={1200}
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="w-full h-auto"
          />

          <div className="flex flex-col items-center text-center max-w-xl mx-auto">
            <h2 className="text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-black uppercase tracking-tight leading-[0.95] text-[#CC0000] font-heinz mb-6">
              REAL CHILLIES, REAL FLAVOR, ZERO SHORTCUTS
            </h2>

            <p className="text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#4A0A1A] max-w-md mb-8">
              From Cili Kering to Lemak Cili Padi, every AWANG paste starts with fresh chillies, shallots, garlic, and herbs from trusted local suppliers. Blended and cooked fresh, then frozen to keep that homemade taste in every pack.
            </p>

            <Link
              href="/products"
              style={{ color: '#FFFFFF' }}
              className="px-9 py-3.5 rounded-full bg-[#540B26] hover:bg-[#3B0619] text-xs sm:text-sm font-extrabold tracking-wide transition-all hover:scale-105 shadow-md"
            >
              Shop Our Range
            </Link>
          </div>
        </div>
      </section>

      {/* ==========================================
          4. RED SPLIT SECTION: COOKED & LOCKED IN FREEZER
      ========================================== */}
      <section className="relative w-full bg-[#CC0000] text-white pt-0 pb-16 lg:py-36 lg:min-h-[640px] xl:min-h-[720px] px-6 md:px-12 overflow-hidden flex flex-col justify-center">
        {/* Gambar besar mepet ke kanan & atas di desktop seperti referensi Heinz */}
        <div className="relative ml-auto w-[95%] max-w-[520px] aspect-square lg:aspect-auto lg:w-[55%] lg:max-w-none lg:h-full lg:absolute lg:top-0 lg:right-0 pointer-events-none select-none">
          <Image
            src="/grown-not-made/redsplit.webp"
            alt="AWANG Sealed Fresh Pastes"
            fill
            sizes="(max-width: 1024px) 95vw, 55vw"
            className="object-contain object-right-top"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full pt-8 lg:pt-0">
          <div className="flex flex-col items-center text-center max-w-xl mx-auto lg:mx-0 lg:w-[46%]">
            <h2 className="text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-black uppercase tracking-tight leading-[0.95] text-white font-heinz mb-6">
              SEALED &amp; FROZEN AT PEAK FRESHNESS
            </h2>

            <p className="text-sm sm:text-base lg:text-[17px] leading-relaxed text-white/95 max-w-md mb-8">
              Right after slow-cooking, every batch is hygienically packed and transferred straight into cold-chain freezing—locking in natural color and aroma without artificial preservatives.
            </p>

            <Link
              href="/recipes"
              className="px-9 py-3.5 rounded-full bg-[#540B26] hover:bg-[#3B0619] text-white text-xs sm:text-sm font-extrabold tracking-wide transition-all hover:scale-105 shadow-md"
            >
              See Our Recipes
            </Link>
          </div>
        </div>
      </section>

      {/* ==========================================
          5. BOLD STATEMENT BANNER (AnimatedTaglineSection scale)
      ========================================== */}
      <section className="relative w-full bg-[#CC0000] min-h-[calc(100vh-108px)] px-2 sm:px-4 flex items-center justify-center overflow-hidden">
        <svg
          id="contact-statement-svg"
          viewBox={`0 0 ${STATEMENT_W} ${STATEMENT_H}`}
          className="w-full max-w-[1600px] h-auto font-heinz font-black uppercase"
          role="img"
          aria-label="All-in on freshness, all-in on taste."
        >
          {STATEMENT_LINES.map((line, i) => (
            <text
              key={i}
              x={0}
              y={0}
              dx={0.5 * STATEMENT_SIZE * STATEMENT_LS}
              fontSize={STATEMENT_SIZE}
              textAnchor="middle"
              transform={`translate(${STATEMENT_W / 2} ${statementBaselines[i]}) scale(1 ${STATEMENT_K})`}
              style={{ letterSpacing: `${STATEMENT_LS}em`, wordSpacing: `${STATEMENT_WS}em` }}
            >
              {line.parts.map((part, j) => (
                <tspan key={j} fill={part.fill}>
                  {part.text}
                </tspan>
              ))}
            </text>
          ))}
        </svg>
      </section>

      {/* ==========================================
          6. FAQ ACCORDION SECTION (Cream + Wide White Card)
      ========================================== */}
      <section className="w-full bg-[#FAF6ED] py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-black uppercase tracking-tight leading-[0.98] text-[#CC0000] font-heinz text-center mb-10 sm:mb-14 max-w-4xl mx-auto">
            HOW DO WE KEEP EVERY PASTE NATURALLY FRESH?
          </h2>

          <div className="bg-white rounded-2xl px-6 sm:px-12 lg:px-16 py-3 sm:py-5 shadow-xs divide-y divide-[#CC0000]/20">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx
              return (
                <div key={item.q}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 py-6 sm:py-7 text-left group cursor-pointer"
                  >
                    <span className="text-sm sm:text-base lg:text-lg font-extrabold text-[#3B0A1A] group-hover:text-[#CC0000] transition-colors">
                      {item.q}
                    </span>
                    <span className="w-8 h-8 rounded-full border border-[#CC0000]/30 flex items-center justify-center text-[#3B0A1A] group-hover:border-[#CC0000] group-hover:text-[#CC0000] shrink-0 transition-colors">
                      {isOpen ? <Minus size={15} strokeWidth={2.5} /> : <Plus size={15} strokeWidth={2.5} />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-6 text-sm sm:text-base text-[#4A0A1A]/85 leading-relaxed pr-12">
                      {item.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ==========================================
          8. RED EDITORIAL QUOTE STRIP
      ========================================== */}
      <section className="w-full bg-[#CC0000] text-white py-16 sm:py-20 px-6 text-center">
        <blockquote className="max-w-3xl mx-auto space-y-3">
          <p className="text-lg sm:text-2xl lg:text-[1.75rem] font-extrabold leading-snug">
            &ldquo;Real flavor starts with real ingredients—freshly sourced from trusted suppliers, carefully cooked, and frozen at peak quality.&rdquo;
          </p>
        </blockquote>
      </section>

      {/* ==========================================
          9. CREAM PACKING & COLD CHAIN (/bg.webp full-section background) + 3-COLUMN PHOTO GRID
      ========================================== */}
      <section className="relative w-full bg-[#FDF5E4] overflow-hidden">
        {/* Top Split dengan /bg.webp sebagai background penuh */}
        <div className="relative w-full min-h-[480px] sm:min-h-[560px] lg:h-[min(calc(100vw*1080/1920),780px)] flex items-center">
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 bg-contain bg-left bg-no-repeat pointer-events-none"
            style={{ backgroundImage: "url('/grown-not-made/bg.webp')" }}
          />

          {/* Mobile/tablet preview gambar /bg.webp agar tetap terlihat rapi */}
          <div className="w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12 py-14 lg:py-0 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden lg:opacity-0 lg:pointer-events-none">
                <Image
                  src="/grown-not-made/bg.webp"
                  alt="JAKIM Halal & Hygienic Cold Chain"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="flex flex-col items-center text-center max-w-xl mx-auto">
                <h2 className="text-4xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-black uppercase tracking-tight leading-[0.95] text-[#CC0000] font-heinz mb-5">
                  HYGIENIC PACKING &amp;
                  <br />
                  FREEZER CARE
                </h2>
                <p className="text-sm sm:text-base lg:text-[17px] leading-relaxed text-[#4A0A1A] max-w-md">
                  From clean blending stations to sealed pouches stored in temperature-controlled freezers, every stage meets strict HALAL JAKIM and food-safety standards—delivering fresh, trustworthy meals to your home.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3-column square photos (background warna disamakan #FDF5E4) */}
        <div className="w-full bg-[#FDF5E4] py-16 sm:py-24 px-5 sm:px-8 lg:px-12">
          <div className="max-w-[1360px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {COLD_CHAIN_PILLARS.map((item) => (
              <div key={item.title} className="flex flex-col">
                <div className="relative w-full aspect-square rounded-2xl overflow-hidden mb-4">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-[#CC0000] font-heinz mb-1.5">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4A0A1A] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==========================================
          10. DEEP MAROON BOLD TYPOGRAPHY BANNER
      ========================================== */}
      <section className="w-full bg-[#540B26] py-20 sm:py-28 px-6 text-center overflow-hidden">
        <div className="max-w-5xl mx-auto font-heinz font-black uppercase tracking-tight leading-[0.92] text-5xl sm:text-7xl lg:text-[6.25rem] xl:text-[7.5rem] space-y-1">
          <p className="text-[#CC0000]">THE FRESHEST</p>
          <p className="text-white">AUTHENTIC</p>
          <p className="text-[#CC0000]">MALAY PASTES</p>
        </div>
      </section>

      {/* ==========================================
          11. BOTTOM RED SPLIT CTA
      ========================================== */}
      <section className="w-full bg-[#CC0000] text-white pt-16 sm:pt-20 pb-0 px-6 md:px-12 overflow-hidden">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative w-full max-w-[380px] sm:max-w-[440px] mx-auto aspect-square self-end">
            <Image
              src="/brand/people2.webp"
              alt="AWANG Brand Family"
              fill
              sizes="(max-width: 640px) 380px, 440px"
              className="object-contain object-bottom"
            />
          </div>

          <div className="flex flex-col items-center text-center max-w-xl mx-auto pb-16 lg:pb-20">
            <h2 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-black uppercase tracking-tight leading-[0.95] text-white font-heinz mb-5">
              TASTE FRESHNESS IN EVERY PACK
            </h2>

            <p className="text-sm sm:text-base lg:text-[17px] leading-relaxed text-white/95 max-w-md mb-8">
              Discover our full range of frozen, ready-to-cook heritage pastes—or partner with us for bulk restaurant supply.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/products"
                className="px-9 py-3.5 rounded-full bg-[#540B26] hover:bg-[#3B0619] text-white text-xs sm:text-sm font-extrabold tracking-wide transition-all hover:scale-105 shadow-md"
              >
                Explore Products
              </Link>
              <Link
                href="/kitchen-partners"
                className="px-9 py-3.5 rounded-full bg-white hover:bg-[#FAF6ED] text-[#540B26] text-xs sm:text-sm font-extrabold tracking-wide transition-all hover:scale-105 shadow-md"
              >
                Kitchen Partners
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
