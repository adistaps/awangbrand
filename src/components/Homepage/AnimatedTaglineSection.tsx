'use client'

import { useEffect, useState } from 'react'

const W = 900
const K = 1.2 // scaleY
const GAP = 20 // jarak visual antar baris (satuan viewBox)
const PAD = 120 // sisa ruang atas = bawah (satuan viewBox)
const LS = 0.08 // jarak antar huruf (satuan em)
const WS = -0.1 // jarak antar kata (satuan em)

const LINES = [
  { text: 'DIP IT LIVE IT', size: 130, fill: '#D7001A' },
  { text: 'LOVE IT', size: 130, fill: '#FFFFFF' },
  { text: 'GO ALL IN', size: 130, fill: '#D7001A' },
]

export function AnimatedTaglineSection() {
  // rasio tinggi huruf kapital terhadap font-size, diukur dari font aslinya
  const [cap, setCap] = useState(0.7)

  useEffect(() => {
    const measure = async () => {
      await document.fonts.ready
      const el = document.getElementById('tagline-svg')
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

  // tinggi tinta tiap baris, lalu baseline masing-masing
  const inkH = LINES.map((l) => cap * l.size * K)
  const baselines: number[] = []
  let y = PAD
  inkH.forEach((h) => {
    y += h
    baselines.push(y)
    y += GAP
  })
  const H = y - GAP + PAD

  return (
    <section className="relative w-full bg-[#4F0A22] py-14 md:py-0 md:min-h-[calc(100vh-108px)] px-3 sm:px-4 flex items-center justify-center overflow-hidden">
      {/* Mobile: 4 baris besar proporsional seperti referensi Heinz */}
      <div
        className="md:hidden w-full text-center font-heinz font-black uppercase tracking-[0.04em] leading-[0.9] text-[18vw] select-none"
        aria-label="Dip it, live it, love it, go all in."
      >
        <p className="text-[#D7001A]">DIP IT</p>
        <p className="text-[#D7001A]">LIVE IT</p>
        <p className="text-white">LOVE IT</p>
        <p className="text-[#D7001A]">GO ALL IN</p>
      </div>

      {/* Desktop: SVG responsif (tidak diubah) */}
      <svg
        id="tagline-svg"
        viewBox={`0 0 ${W} ${H}`}
        className="hidden md:block w-full max-w-[1600px] h-auto font-heinz font-black uppercase"
        role="img"
        aria-label="Dip it, live it, love it, go all in."
      >
        {LINES.map((l, i) => (
          <text
            key={l.text}
            x={0}
            y={0}
            dx={0.5 * l.size * LS}
            fontSize={l.size}
            fill={l.fill}
            textAnchor="middle"
            transform={`translate(${W / 2} ${baselines[i]}) scale(1 ${K})`}
            style={{ letterSpacing: `${LS}em`, wordSpacing: `${WS}em` }}
          >
            {l.text}
          </text>
        ))}
      </svg>
    </section>
  )
}