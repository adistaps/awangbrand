'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import Image from 'next/image'
import { Plus, Minus } from 'lucide-react'
import { QuoteFormSection } from '@/components/Homepage/QuoteFormSection'

const HIGHLIGHTS = [
  {
    title: 'Flexible Bulk Volumes',
    description: 'Order from 10kg to 70kg+ per variant, packed to suit your kitchen workflow.',
    image: '/kitchen-partners/bulk1.webp',
  },
  {
    title: 'Consistent Every Batch',
    description: 'Standardized recipes ensure identical flavor across every dish and outlet.',
    image: '/kitchen-partners/bulk2.webp',
  },
  {
    title: 'Faster Kitchen Prep',
    description: 'Ready-to-cook pastes cut hours of spice grinding and slow sautéing.',
    image: '/kitchen-partners/bulk3.webp',
  },
  {
    title: 'HALAL & Food-Safe',
    description: 'Certified HALAL by JAKIM with 100% natural spices and no preservatives.',
    image: '/kitchen-partners/bulk4.webp',
  },
]

const INDUSTRIES = [
  {
    title: 'RESTAURANTS & CAFES',
    description: 'Consistent signature Malay flavors for daily dine-in and delivery menus without hours of spice prep.',
    image: '/kitchen-partners/bulk6.webp',
  },
  {
    title: 'HOTELS & CATERING',
    description: 'Reliable high-volume paste supply built for banquets, buffets, weddings, and large-scale events.',
    image: '/kitchen-partners/bulk7.webp',
  },
  {
    title: 'CENTRAL KITCHENS',
    description: 'Standardized taste and effortless kitchen workflow across every franchise and outlet branch.',
    image: '/kitchen-partners/bulk8.webp',
  },
]

const FAQS = [
  {
    q: 'What is the minimum order quantity (MOQ) for bulk supply?',
    a: 'Our bulk foodservice orders typically start from 10kg per paste variant and scale easily to 70kg, 100kg, or recurring monthly kitchen supply.',
  },
  {
    q: 'Which AWANG pastes are available in bulk?',
    a: 'All signature AWANG pastes—including Lemak Cili Api, Asam Pedas, Rendang, Sambal Tumis, and Sambal Balado—can be supplied in bulk quantities.',
  },
  {
    q: 'Can restaurants and caterers request a sample before ordering?',
    a: 'Yes. Reach out through the quote form below with your business details and our team will arrange product samples and wholesale pricing.',
  },
  {
    q: 'How are bulk orders packaged and stored?',
    a: 'Pastes are hygienically sealed in food-grade bulk packs designed for commercial kitchens, preserving natural aroma and freshness.',
  },
  {
    q: 'How do I place a bulk order or set up regular supply?',
    a: 'Simply submit your requirements using the form at the bottom of this page or message us directly via WhatsApp for a tailored quotation.',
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
    parts: [{ text: 'QUALITY', fill: '#FFFFFF' }],
  },
  {
    parts: [
      { text: 'ALL-IN', fill: '#540B26' },
      { text: ' ON', fill: '#FFFFFF' },
    ],
  },
  {
    parts: [{ text: 'SCALE', fill: '#FFFFFF' }],
  },
]

export function FoodserviceClient() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [activeSlide, setActiveSlide] = useState(0)
  const [isPaused, setIsPaused] = useState(false)
  const [showHeroVideo, setShowHeroVideo] = useState(false)
  const [cap, setCap] = useState(0.7)
  const carouselRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    setShowHeroVideo(true)
  }, [])

  useEffect(() => {
    const measure = async () => {
      await document.fonts.ready
      const el = document.getElementById('foodservice-statement-svg')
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

  const scrollToQuote = () => {
    document.getElementById('bulk-quote')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const scrollToSlide = useCallback((index: number) => {
    const el = carouselRef.current
    if (!el) return
    const cards = el.querySelectorAll<HTMLElement>('[data-highlight-card]')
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
    const cards = Array.from(el.querySelectorAll<HTMLElement>('[data-highlight-card]'))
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

  // Auto-slide pada tampilan mobile / tablet (saat carousel horizontal aktif)
  useEffect(() => {
    if (isPaused) return
    const timer = setInterval(() => {
      const el = carouselRef.current
      if (!el || el.scrollWidth <= el.clientWidth + 10) return
      const next = (activeSlide + 1) % HIGHLIGHTS.length
      scrollToSlide(next)
    }, 3500)
    return () => clearInterval(timer)
  }, [activeSlide, isPaused, scrollToSlide])

  return (
    <div className="w-full bg-[#FAF6ED] font-sans">
      {/* ==========================================
          1. VIDEO HERO BANNER (/1209.webm 100% opacity, tanpa teks)
      ========================================== */}
      <section className="relative w-full aspect-video bg-[#FAF6ED] mt-[72px] sm:mt-[88px] overflow-hidden">
        {showHeroVideo && (
          <video
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            aria-label="AWANG Brand Kitchen Partners Video"
            className="w-full h-full object-cover opacity-100 pointer-events-none"
          >
            <source src="/kitchen-partners/1209.webm" type="video/webm" />
          </video>
        )}
      </section>

      {/* ==========================================
          2. CREAM HERO SECTION (Hero lama diletakkan di bawah video)
      ========================================== */}
      <section className="relative w-full min-h-[540px] sm:min-h-[640px] lg:h-[min(calc(100vw*941/1671),941px)] bg-[#FAF6ED] text-[#4A0A1A] py-16 sm:py-24 px-6 sm:px-12 flex items-center justify-center overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-contain bg-center bg-no-repeat pointer-events-none lg:opacity-100 max-lg:opacity-[0.55]"
          style={{ backgroundImage: "url('/kitchen-partners/bgfood.webp')" }}
        />

        <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center text-center">
          <h1 className="text-5xl sm:text-7xl lg:text-[5.25rem] xl:text-[6rem] font-black uppercase tracking-tight leading-[0.94] mb-6 sm:mb-7 text-[#CC0000] font-heinz">
            KITCHEN
            <br />
            PARTNERS
          </h1>

          <p className="text-sm sm:text-base lg:text-[17px] font-medium leading-relaxed text-[#4A0A1A] max-w-lg">
            Whether you run a restaurant, hotel, catering service, or central kitchen, AWANG Brand supplies 100% natural, JAKIM HALAL certified pastes in bulk quantities—from 10kg to 70kg+ per order.
          </p>
        </div>
      </section>

      {/* ==========================================
          2. RED 4-COLUMN SECTION: BUILT FOR KITCHENS
             Desktop: 4 columns | Mobile: Horizontal scroll + dots + auto-slide
      ========================================== */}
      <section className="w-full bg-[#CC0000] text-white py-16 sm:py-24 px-5 sm:px-8 lg:px-12 overflow-hidden">
        <div className="max-w-[1360px] mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
            <h2 className="text-4xl sm:text-6xl lg:text-[4.5rem] font-black uppercase tracking-tight leading-[0.96] font-heinz">
              BUILT FOR KITCHENS
            </h2>
            <p className="mt-4 text-sm sm:text-base lg:text-[17px] text-white/95 leading-relaxed max-w-2xl mx-auto">
              Reliable bulk supply, authentic Malay heritage flavor, and effortless preparation for commercial kitchens at any scale.
            </p>
          </div>

          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            onTouchStart={() => setIsPaused(true)}
            onTouchEnd={() => setTimeout(() => setIsPaused(false), 4000)}
            className="flex lg:grid lg:grid-cols-4 gap-5 lg:gap-6 overflow-x-auto lg:overflow-visible snap-x snap-mandatory scroll-smooth pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.title}
                data-highlight-card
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

          {/* Dots indicator khusus mobile / tablet */}
          <div className="flex lg:hidden items-center justify-center gap-2.5 mt-6">
            {HIGHLIGHTS.map((item, idx) => (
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
          3. CREAM SPLIT SECTION: BULK ORDER EXAMPLE
      ========================================== */}
      <section className="w-full bg-[#FAF6ED] py-16 sm:py-24 lg:py-[11vw] px-6 md:px-12 lg:px-0 overflow-hidden">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center">
          {/* Left Visual (tanpa card) */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-[320px] sm:max-w-[400px] lg:max-w-none lg:w-[33.3vw] aspect-[382/406]">
              <Image
                src="/kitchen-partners/bulk5.webp"
                alt="AWANG Brand Bulk Paste Supply"
                fill
                sizes="(max-width: 640px) 320px, (max-width: 1024px) 400px, 34vw"
                className="object-contain"
              />
            </div>
          </div>

          {/* Right Copy & CTA */}
          <div className="flex flex-col items-center text-center w-full mx-auto">
            <h2 className="text-4xl sm:text-6xl lg:text-[4.9vw] font-black uppercase tracking-tight leading-[0.94] text-[#CC0000] font-heinz mb-6 lg:mb-[2.9vw] lg:max-w-[36vw] text-balance">
              BULK ORDERS MADE FRESH FOR YOUR KITCHEN
            </h2>

            <p className="text-base sm:text-lg lg:text-[1.26vw] leading-[1.55] text-[#4A0A1A] mb-8 lg:mb-[2.4vw] max-w-xl lg:max-w-[39vw]">
              From 50 plates a day to 5,000 guests a night, every batch of AWANG paste tastes exactly the same: rich, authentic Malay flavor made from 100% natural spices and certified HALAL by JAKIM. We blend and pack fresh to order, so your team skips the hours of grinding and slow sautéing and goes straight to cooking. Start small or scale up with recurring monthly supply, whatever your kitchen needs.
            </p>

            <button
              type="button"
              onClick={scrollToQuote}
              className="px-8 py-4 sm:px-10 sm:py-5 lg:px-[2.4vw] lg:py-[1.45vw] rounded-full bg-[#540B26] hover:bg-[#3B0619] text-white text-base sm:text-lg lg:text-[1.3vw] font-bold leading-none transition-all hover:scale-105 cursor-pointer"
            >
              Request Bulk Quote
            </button>
          </div>
        </div>
      </section>

      {/* ==========================================
          4. BOLD STATEMENT BANNER (Same scale as AnimatedTaglineSection)
      ========================================== */}
      <section className="relative w-full bg-[#CC0000] min-h-[calc(100vh-108px)] px-2 sm:px-4 flex items-center justify-center overflow-hidden">
        <svg
          id="foodservice-statement-svg"
          viewBox={`0 0 ${STATEMENT_W} ${STATEMENT_H}`}
          className="w-full max-w-[1600px] h-auto font-heinz font-black uppercase"
          role="img"
          aria-label="All-in on quality, all-in on scale."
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
          5. FAQ ACCORDION SECTION (Cream + Wide White Card)
      ========================================== */}
      <section className="w-full bg-[#FAF6ED] py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-black uppercase tracking-tight leading-[0.98] text-[#CC0000] font-heinz text-center mb-10 sm:mb-14 max-w-4xl mx-auto">
            FREQUENTLY ASKED QUESTIONS ABOUT BULK SUPPLY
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
          6. WHO WE SUPPLY (3-column photo grid above Contact/Quote)
      ========================================== */}
      <section className="w-full bg-[#FAF6ED] pt-4 pb-20 sm:pb-28 px-5 sm:px-8 lg:px-12">
        <div className="max-w-[1360px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <h2 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-black uppercase tracking-tight leading-[0.98] text-[#CC0000] font-heinz">
              WHO WE SUPPLY
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {INDUSTRIES.map((item) => (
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
          7. QUOTE FORM SECTION
      ========================================== */}
      <div id="bulk-quote" className="scroll-mt-20">
        <QuoteFormSection />
      </div>
    </div>
  )
}
