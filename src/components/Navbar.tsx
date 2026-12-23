'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import { Search, X, Loader2, Menu, ChevronRight } from 'lucide-react'
import { createClient } from '@/lib/supabase/client'

const LIGHT_BG = 'bg-[#FFFFFF]'
const LIGHT_TEXT = 'text-[#540B26]'

interface SearchItem {
  id: string
  title: string
  subtitle: string
  kind: 'Product' | 'Recipe'
  slug: string
  image: string | null
  url: string
}

interface MenuRecipeItem {
  id: string
  title: string
  slug: string
  main_image: string | null
}

function GridDotsIcon({ isOpen, dark }: { isOpen: boolean; dark: boolean }) {
  if (isOpen) {
    return <X size={22} strokeWidth={2.5} className={dark ? 'text-[#540B26]' : 'text-white'} />
  }
  return (
    <div className="grid grid-cols-3 gap-[4px]">
      {Array.from({ length: 9 }).map((_, i) => (
        <span
          key={i}
          className={`w-[4px] h-[4px] rounded-full ${dark ? 'bg-[#540B26]' : 'bg-white'}`}
        />
      ))}
    </div>
  )
}

export function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  const [isVisible, setIsVisible] = useState(true)
  const [isTop, setIsTop] = useState(true)
  const [query, setQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [showDropdown, setShowDropdown] = useState(false)
  const [searchResults, setSearchResults] = useState<SearchItem[]>([])
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false)
  const [menuRecipes, setMenuRecipes] = useState<MenuRecipeItem[]>([])
  const [loadingMenuRecipes, setLoadingMenuRecipes] = useState(false)

  const desktopSearchRef = useRef<HTMLDivElement>(null)
  const mobileInputRef = useRef<HTMLInputElement>(null)

  const nav = [
    ['Products', '/products'],
    ['Who We Are', '/about-us'],
    ['Contact Us', '/contact'],
    ['Recipes', '/recipes'],
    ['Kitchen Partners', '/kitchen-partners'],
  ]

  const isActivePath = (url: string) =>
    pathname === url || (url !== '/' && !!pathname?.startsWith(url))

  // Scroll down = sembunyi, scroll up = muncul (krem)
  useEffect(() => {
    let lastScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY

      setIsTop(currentScrollY <= 10)

      if (currentScrollY <= 10) {
        setIsVisible(true)
      } else if (currentScrollY > lastScrollY && currentScrollY > 60) {
        setIsVisible(false)
        setShowDropdown(false)
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true)
      }

      lastScrollY = currentScrollY
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setMobileNavOpen(false)
    setShowDropdown(false)
    setIsMobileSearchOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen || mobileNavOpen || isMobileSearchOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen, mobileNavOpen, isMobileSearchOpen])

  // Tutup menu overlay dengan tombol Escape
  useEffect(() => {
    if (!menuOpen && !mobileNavOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setMobileNavOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [menuOpen, mobileNavOpen])

  // Fetch daftar resep dari Supabase saat overlay menu dibuka
  useEffect(() => {
    if (!menuOpen || menuRecipes.length > 0) return
    let active = true
    setLoadingMenuRecipes(true)

    const supabase = createClient()
    supabase
      .from('recipes')
      .select('id, title, slug, main_image')
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(15)
      .then(({ data, error }) => {
        if (!active) return
        if (!error && data) {
          setMenuRecipes(data as MenuRecipeItem[])
        }
        setLoadingMenuRecipes(false)
      })

    return () => {
      active = false
    }
  }, [menuOpen, menuRecipes.length])

  // Focus mobile input saat pop-up search mobile dibuka
  useEffect(() => {
    if (isMobileSearchOpen) {
      setTimeout(() => mobileInputRef.current?.focus(), 150)
    }
  }, [isMobileSearchOpen])

  // Click outside listener untuk menutup dropdown search desktop
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        desktopSearchRef.current &&
        !desktopSearchRef.current.contains(e.target as Node)
      ) {
        setShowDropdown(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Live search debounced query ke Supabase (Produk & Resep digabung flat)
  useEffect(() => {
    const trimmed = query.trim()
    if (!trimmed) {
      setSearchResults([])
      setIsSearching(false)
      return
    }

    setIsSearching(true)
    const timeout = setTimeout(async () => {
      try {
        const supabase = createClient()
        const [prodRes, recipeRes] = await Promise.all([
          supabase
            .from('products')
            .select('id, name, slug, main_image')
            .eq('status', 'published')
            .ilike('name', `%${trimmed}%`)
            .limit(6),
          supabase
            .from('recipes')
            .select('id, title, slug, main_image')
            .eq('status', 'published')
            .ilike('title', `%${trimmed}%`)
            .limit(6),
        ])

        const products: SearchItem[] = (prodRes.data || []).map((p: any) => ({
          id: `p-${p.id}`,
          title: p.name,
          subtitle: 'Awang   Product',
          kind: 'Product',
          slug: p.slug,
          image: p.main_image || '/placeholder-product.jpg',
          url: `/products/${p.slug}`,
        }))

        const recipes: SearchItem[] = (recipeRes.data || []).map((r: any) => ({
          id: `r-${r.id}`,
          title: r.title,
          subtitle: 'Awang   Recipe',
          kind: 'Recipe',
          slug: r.slug,
          image: r.main_image || '/placeholder-recipe.jpg',
          url: `/recipes/${r.slug}`,
        }))

        // Gabungkan produk & resep
        setSearchResults([...products, ...recipes])
      } catch (err) {
        console.error('Search error:', err)
      } finally {
        setIsSearching(false)
      }
    }, 250)

    return () => clearTimeout(timeout)
  }, [query])

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return

    if (searchResults.length > 0) {
      router.push(searchResults[0].url)
    } else {
      router.push(`/products?search=${encodeURIComponent(q)}`)
    }
    setShowDropdown(false)
    setIsMobileSearchOpen(false)
    setMenuOpen(false)
  }

  const handleSelectResult = (url: string) => {
    router.push(url)
    setShowDropdown(false)
    setIsMobileSearchOpen(false)
    setMenuOpen(false)
    setQuery('')
  }

  if (pathname?.startsWith('/admin')) return null

  const isLightHeader = !isTop || menuOpen

  const circleBtn = isLightHeader
    ? 'bg-[#540B26]/10 hover:bg-[#540B26]/20'
    : 'bg-black/10 hover:bg-black/20'

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ease-in-out ${isVisible || menuOpen ? 'translate-y-0' : '-translate-y-full'
          } ${isLightHeader ? `${LIGHT_BG} ${LIGHT_TEXT} ${menuOpen ? '' : 'shadow-md'}` : 'bg-[#CC0000] text-white'}`}
      >
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-12 h-[72px] sm:h-[88px] grid grid-cols-[auto_1fr_auto] items-center gap-4">
          {/* Kiri: tombol grid + logo */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              className={`w-11 h-11 sm:w-14 sm:h-14 rounded-full flex items-center justify-center transition-all active:scale-90 focus:outline-none cursor-pointer ${circleBtn}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
              aria-expanded={menuOpen}
            >
              <GridDotsIcon isOpen={menuOpen} dark={isLightHeader} />
            </button>

            <Link
              href="/"
              className="flex items-center transition-transform hover:scale-105"
              onClick={() => setMenuOpen(false)}
            >
              <img
                src="/brand/logo.webp"
                alt="AWANG"
                className={`h-9 sm:h-12 w-auto object-contain transition-all duration-300 ${!isLightHeader ? 'brightness-0 invert' : ''
                  }`}
              />
            </Link>
          </div>

          {/* Tengah: navigasi */}
          <nav
            className={`${menuOpen ? 'hidden' : 'hidden lg:flex'} items-center justify-center space-x-6 xl:space-x-7`}
            aria-label="Main navigation"
          >
            {nav.map(([name, url]) => {
              const isActive = isActivePath(url)
              return (
                <Link
                  key={name}
                  href={url}
                  className="relative py-2 text-[13px] xl:text-sm font-bold tracking-wide transition-opacity duration-200 hover:opacity-70 whitespace-nowrap"
                >
                  {name}
                  {isActive && (
                    <span
                      className={`absolute left-1/2 -bottom-1 -translate-x-1/2 w-1 h-1 rounded-full ${!isLightHeader ? 'bg-white' : 'bg-[#540B26]'
                        }`}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Kanan: search produk & resep */}
          <div className="flex items-center justify-end col-start-3 relative">
            {/* Desktop: kolom search live search */}
            <div ref={desktopSearchRef} className="hidden lg:block relative">
              <form
                onSubmit={handleSearchSubmit}
                className={`flex items-center w-[270px] xl:w-[320px] h-12 pl-5 pr-4 rounded-full transition-colors ${!isLightHeader
                  ? 'bg-black/15 focus-within:bg-black/25 text-white'
                  : 'bg-[#540B26]/10 focus-within:bg-[#540B26]/15 text-[#540B26]'
                  }`}
                role="search"
              >
                <input
                  type="text"
                  value={query}
                  onFocus={() => setShowDropdown(true)}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setShowDropdown(true)
                  }}
                  placeholder="Search..."
                  aria-label="Cari produk atau resep"
                  className={`flex-1 min-w-0 bg-transparent text-sm font-bold outline-none ${!isLightHeader
                    ? 'text-white placeholder:text-white/70'
                    : 'text-[#540B26] placeholder:text-[#540B26]/60'
                    }`}
                />
                {isSearching ? (
                  <Loader2 size={18} className="animate-spin opacity-80 shrink-0 ml-1" />
                ) : query ? (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('')
                      setShowDropdown(false)
                    }}
                    className="p-1 hover:opacity-80 shrink-0"
                    aria-label="Hapus pencarian"
                  >
                    <X size={16} />
                  </button>
                ) : (
                  <Search size={18} strokeWidth={2.4} className="shrink-0 opacity-80" />
                )}
              </form>

              {/* Dropdown Hasil Pencarian Persis Gaya Heinz (Gambar Referensi) */}
              {showDropdown && query.trim().length > 0 && (
                <div className="absolute top-full right-0 mt-3 w-[460px] xl:w-[500px] bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150 text-stone-900">
                  <div className="p-4 sm:p-5">
                    <h3 className="text-sm font-bold text-stone-900 mb-3 tracking-tight">
                      Top Suggestions
                    </h3>

                    <div className="max-h-[380px] overflow-y-auto pr-1 space-y-2.5 scrollbar-thin">
                      {searchResults.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectResult(item.url)}
                          className="w-full flex items-center gap-3.5 p-1 rounded-xl hover:bg-stone-50 transition-colors text-left group cursor-pointer"
                        >
                          {/* Kotak Gambar Abu-abu Terang Sudut Membulat Halus */}
                          <div className="w-14 h-14 rounded-lg bg-[#EFEFEF] flex items-center justify-center shrink-0 overflow-hidden p-1">
                            <img
                              src={item.image || '/placeholder-product.jpg'}
                              alt={item.title}
                              className={`w-full h-full object-contain ${item.kind === 'Recipe' ? 'object-cover rounded-md' : ''
                                }`}
                            />
                          </div>

                          {/* Teks Judul & Subtitle "Awang Product" / "Awang Recipe" */}
                          <div className="min-w-0 flex-1">
                            <h4 className="text-sm font-bold text-stone-900 leading-snug truncate">
                              {item.title}
                            </h4>
                            <p className="text-xs text-stone-800 font-semibold mt-1">
                              <span>Awang</span>
                              <span className="ml-4 font-normal text-stone-700">{item.kind}</span>
                            </p>
                          </div>
                        </button>
                      ))}

                      {/* Not Found */}
                      {!isSearching && searchResults.length === 0 && (
                        <div className="py-8 text-center text-stone-500">
                          <p className="text-sm font-medium">
                            No suggestions found for &ldquo;{query}&rdquo;
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile/tablet: tombol search + tombol hamburger 3 garis */}
            <div className="flex items-center gap-2 lg:hidden">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  setMobileNavOpen(false)
                  setIsMobileSearchOpen(true)
                }}
                aria-label="Cari produk atau resep"
                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all active:scale-90 ${circleBtn}`}
              >
                <Search size={20} strokeWidth={2.2} />
              </button>

              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  setIsMobileSearchOpen(false)
                  setMobileNavOpen((v) => !v)
                }}
                aria-label={mobileNavOpen ? 'Tutup navigasi' : 'Buka navigasi'}
                aria-expanded={mobileNavOpen}
                className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all active:scale-90 ${circleBtn}`}
              >
                {mobileNavOpen ? <X size={21} strokeWidth={2.4} /> : <Menu size={21} strokeWidth={2.2} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MODAL SEARCH MOBILE PERSIS GAYA HEINZ */}
      {isMobileSearchOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm lg:hidden flex flex-col justify-start animate-in fade-in duration-200">
          <div className="w-full bg-white p-4 sm:p-6 shadow-2xl rounded-b-3xl">
            <div className="flex items-center justify-between pb-3 border-b border-stone-200">
              <span className="font-bold text-sm text-stone-900">
                Top Suggestions
              </span>
              <button
                type="button"
                onClick={() => setIsMobileSearchOpen(false)}
                className="p-1.5 rounded-full hover:bg-stone-100 text-stone-700 transition-colors"
                aria-label="Tutup pencarian"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleSearchSubmit} className="mt-4 relative flex items-center">
              <input
                ref={mobileInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                className="w-full h-12 pl-11 pr-10 rounded-full bg-stone-100 border border-stone-200 text-stone-900 font-bold text-sm outline-none focus:border-[#CC0000] focus:bg-white"
              />
              <Search size={18} className="absolute left-4 text-stone-400 pointer-events-none" />
              {isSearching ? (
                <Loader2 size={18} className="absolute right-4 animate-spin text-stone-500" />
              ) : query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-4 text-stone-400 hover:text-stone-600"
                >
                  <X size={18} />
                </button>
              ) : null}
            </form>

            {/* List Suggestions Mobile */}
            <div className="mt-4 max-h-[60vh] overflow-y-auto space-y-2.5">
              {searchResults.map((item) => (
                <button
                  key={`m-${item.id}`}
                  type="button"
                  onClick={() => handleSelectResult(item.url)}
                  className="w-full flex items-center gap-3.5 p-1 rounded-xl hover:bg-stone-50 transition-colors text-left"
                >
                  <div className="w-14 h-14 rounded-lg bg-[#EFEFEF] flex items-center justify-center shrink-0 overflow-hidden p-1">
                    <img
                      src={item.image || '/placeholder-product.jpg'}
                      alt={item.title}
                      className={`w-full h-full object-contain ${item.kind === 'Recipe' ? 'object-cover rounded-md' : ''
                        }`}
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold text-stone-900 leading-snug truncate">
                      {item.title}
                    </h4>
                    <p className="text-xs text-stone-800 font-semibold mt-1">
                      <span>Awang</span>
                      <span className="ml-4 font-normal text-stone-700">{item.kind}</span>
                    </p>
                  </div>
                </button>
              ))}

              {!isSearching && query.trim().length > 0 && searchResults.length === 0 && (
                <div className="py-8 text-center text-stone-500">
                  <p className="text-sm font-medium">No suggestions found for &ldquo;{query}&rdquo;</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* DRAWER NAVIGASI MOBILE (dibuka lewat hamburger garis 3 di kanan) */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={() => setMobileNavOpen(false)}
          />
          <nav
            className="fixed top-0 right-0 bottom-0 w-4/5 max-w-xs bg-[#CC0000] text-white p-6 flex flex-col justify-between shadow-2xl animate-in slide-in-from-right duration-200"
            aria-label="Mobile navigation"
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/20">
                <span className="font-black text-lg tracking-wider uppercase font-heinz">MENU</span>
                <button
                  type="button"
                  onClick={() => setMobileNavOpen(false)}
                  aria-label="Tutup navigasi"
                  className="p-2 text-white/85 hover:text-white rounded-full"
                >
                  <X size={22} strokeWidth={2.5} />
                </button>
              </div>

              <ul className="mt-6 space-y-2">
                {nav.map(([name, url]) => {
                  const isActive = isActivePath(url)
                  return (
                    <li key={name}>
                      <Link
                        href={url}
                        onClick={() => setMobileNavOpen(false)}
                        className={`flex items-center justify-between px-4 py-3.5 rounded-xl transition-all ${
                          isActive
                            ? 'bg-white !text-[#CC0000] font-black shadow-md'
                            : 'hover:bg-white/10 !text-white font-bold'
                        }`}
                      >
                        <span className={`text-base tracking-wide ${isActive ? '!text-[#CC0000]' : '!text-white'}`}>{name}</span>
                        <ChevronRight
                          size={18}
                          strokeWidth={isActive ? 3 : 2.2}
                          className={isActive ? 'text-[#CC0000]' : 'text-white/60'}
                        />
                      </Link>
                    </li>
                  )
                })}
              </ul>
            </div>

            <div className="pt-6 border-t border-white/20 text-center text-xs text-white/80 font-medium">
              <p className="font-bold text-white">AWANG Brand Malaysia</p>
            </div>
          </nav>
        </div>
      )}

      {/* Full-screen Recipes Overlay ala Heinz (dibuka lewat tombol grid 9-titik — khusus Recipes) */}
      <div
        className={`fixed inset-0 z-50 bg-white overflow-y-auto transition-all duration-300 ${
          menuOpen
            ? 'opacity-100 pointer-events-auto translate-y-0'
            : 'opacity-0 pointer-events-none -translate-y-2'
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="max-w-4xl mx-auto px-6 sm:px-8 pt-[96px] sm:pt-[120px] pb-16">

          {/* Header Bar: Judul + Link See All Recipes */}
          <div className="flex items-baseline justify-between gap-4 mb-8 sm:mb-10">
            <h2 className="text-xl sm:text-2xl font-black text-[#540B26] tracking-tight">
              More Awang Brand Recipes
            </h2>
            <Link
              href="/recipes"
              onClick={() => setMenuOpen(false)}
              className="text-sm sm:text-base font-extrabold text-[#CC0000] underline underline-offset-4 hover:opacity-75 transition-opacity shrink-0"
            >
              See Our Recipes
            </Link>
          </div>

          {/* Grid Resep Bulat ala Heinz */}
          {loadingMenuRecipes ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-6 gap-y-8">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="flex flex-col items-center">
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-stone-100 animate-pulse" />
                  <div className="mt-3 h-3.5 w-20 rounded bg-stone-100 animate-pulse" />
                </div>
              ))}
            </div>
          ) : menuRecipes.length === 0 ? (
            <div className="py-12 text-center text-stone-500 text-sm font-medium">
              Belum ada resep yang dipublikasikan.
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-x-6 gap-y-8">
              {menuRecipes.map((recipe) => (
                <Link
                  key={recipe.id}
                  href={`/recipes/${recipe.slug}`}
                  onClick={() => setMenuOpen(false)}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden bg-[#FAF6ED] shadow-xs ring-2 ring-transparent group-hover:ring-[#CC0000] group-hover:scale-105 transition-all duration-300">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={recipe.main_image || '/placeholder-recipe.jpg'}
                      alt={recipe.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="mt-3 text-xs sm:text-sm font-bold text-[#540B26] group-hover:text-[#CC0000] transition-colors line-clamp-2 leading-snug">
                    {recipe.title}
                  </span>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  )
}
