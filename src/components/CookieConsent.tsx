'use client'

import { useState, useEffect, useCallback } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Cookie, X, Plus, Minus } from 'lucide-react'

export interface CookiePreferences {
  necessary: true
  functional: boolean
  targeting: boolean
  performance: boolean
  updatedAt: string
}

const COOKIE_NAME = 'awang_cookie_consent'
const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365

const DEFAULT_PREFS: CookiePreferences = {
  necessary: true,
  functional: true,
  targeting: true,
  performance: true,
  updatedAt: '',
}

function readConsentCookie(): CookiePreferences | null {
  if (typeof document === 'undefined') return null
  const match = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${COOKIE_NAME}=`))
  if (!match) return null
  try {
    const raw = decodeURIComponent(match.split('=').slice(1).join('='))
    const parsed = JSON.parse(raw)
    return {
      necessary: true,
      functional: Boolean(parsed.functional),
      targeting: Boolean(parsed.targeting),
      performance: Boolean(parsed.performance),
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : '',
    }
  } catch {
    return null
  }
}

function writeConsentCookie(prefs: CookiePreferences) {
  if (typeof document === 'undefined') return
  const payload: CookiePreferences = {
    ...prefs,
    necessary: true,
    updatedAt: new Date().toISOString(),
  }
  const encoded = encodeURIComponent(JSON.stringify(payload))
  const secureFlag = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : ''
  document.cookie = `${COOKIE_NAME}=${encoded}; path=/; max-age=${ONE_YEAR_SECONDS}; SameSite=Lax${secureFlag}`
  try {
    localStorage.setItem(COOKIE_NAME, JSON.stringify(payload))
  } catch {
    // ignore storage quota errors
  }
  window.dispatchEvent(new CustomEvent('awang:cookie-consent-updated', { detail: payload }))
}

interface CookieCategory {
  key: 'functional' | 'necessary' | 'targeting' | 'performance'
  title: string
  description: string
  alwaysActive?: boolean
}

const COOKIE_CATEGORIES: CookieCategory[] = [
  {
    key: 'functional',
    title: 'Functional Cookies',
    description:
      'These cookies enable the website to provide enhanced functionality and personalisation. They may be set by us or by third party providers whose services we have added to our pages. If you do not allow these cookies then some or all of these services may not function properly.',
  },
  {
    key: 'necessary',
    title: 'Strictly Necessary Cookies',
    alwaysActive: true,
    description:
      'These cookies are necessary for the website to function and cannot be switched off in our systems. They are usually only set in response to actions made by you which amount to a request for services, such as setting your privacy preferences, logging in or filling in forms. You can set your browser to block or alert you about these cookies, but some parts of the site will not then work. These cookies do not store any personally identifiable information.',
  },
  {
    key: 'targeting',
    title: 'Targeting Cookies',
    description:
      'These cookies may be set through our site by our advertising partners. They may be used by those companies to build a profile of your interests and show you relevant adverts on other sites. They do not store directly personal information, but are based on uniquely identifying your browser and internet device. If you do not allow these cookies, you will experience less targeted advertising.',
  },
  {
    key: 'performance',
    title: 'Performance Cookies',
    description:
      'These cookies allow us to count visits and traffic sources so we can measure and improve the performance of our site. They help us to know which pages are the most and least popular and see how visitors move around the site. All information these cookies collect is aggregated and therefore anonymous. If you do not allow these cookies we will not know when you have visited our site, and will not be able to monitor its performance.',
  },
]

export function CookieConsent() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [prefs, setPrefs] = useState<CookiePreferences>(DEFAULT_PREFS)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})

  useEffect(() => {
    const saved = readConsentCookie()
    if (saved) {
      setPrefs(saved)
    }
  }, [])

  useEffect(() => {
    const handleOpen = () => setOpen(true)
    window.addEventListener('awang:open-cookie-settings', handleOpen)
    return () => window.removeEventListener('awang:open-cookie-settings', handleOpen)
  }, [])

  useEffect(() => {
    if (!open) return
    const prevBodyOverflow = document.body.style.overflow
    const prevHtmlOverflow = document.documentElement.style.overflow
    document.body.style.overflow = 'hidden'
    document.documentElement.style.overflow = 'hidden'

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevBodyOverflow
      document.documentElement.style.overflow = prevHtmlOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  const toggleExpand = useCallback((key: string) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }))
  }, [])

  const togglePref = useCallback((key: 'functional' | 'targeting' | 'performance') => {
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }))
  }, [])

  const handleRejectAll = () => {
    const rejected: CookiePreferences = {
      necessary: true,
      functional: false,
      targeting: false,
      performance: false,
      updatedAt: new Date().toISOString(),
    }
    setPrefs(rejected)
    writeConsentCookie(rejected)
    setOpen(false)
  }

  const handleConfirm = () => {
    writeConsentCookie(prefs)
    setOpen(false)
  }

  if (pathname?.startsWith('/admin')) return null

  return (
    <>
      {/* Floating Cookie Settings Button (Bottom-Left) */}
      <div className="fixed bottom-5 left-5 z-[55] flex items-center group">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close Cookies Settings' : 'Cookies Settings'}
          className="w-12 h-12 rounded-full bg-[#FAF6ED] text-[#3B2A1A] border border-stone-300/80 shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer"
        >
          {open ? <X size={22} strokeWidth={2.2} /> : <Cookie size={24} strokeWidth={1.9} />}
        </button>

        {!open && (
          <div className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-200 ml-2.5 relative bg-[#2D2D2D] text-white text-xs font-medium px-3 py-1.5 rounded shadow-md whitespace-nowrap">
            <span
              aria-hidden="true"
              className="absolute -left-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-[#2D2D2D] rotate-45"
            />
            Cookies Settings
          </div>
        )}
      </div>

      {/* Privacy Preference Center Modal */}
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/55 backdrop-blur-[2px] animate-in fade-in duration-150"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cookie-modal-title"
        >
          <div
            className="bg-white w-full max-w-[560px] max-h-[88vh] rounded-md shadow-2xl flex flex-col overflow-hidden text-stone-800 font-sans"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-stone-200 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/logo.webp"
                alt="AWANG Brand"
                className="h-9 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close Privacy Preference Center"
                className="p-1.5 text-stone-500 hover:text-stone-900 rounded-md hover:bg-stone-100 transition-colors cursor-pointer"
              >
                <X size={20} strokeWidth={2.2} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-5 space-y-5 [scrollbar-width:thin] [scrollbar-color:#d4d4d8_transparent] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-stone-300 hover:[&::-webkit-scrollbar-thumb]:bg-stone-400 [&::-webkit-scrollbar-button]:hidden">
              <div className="space-y-2.5">
                <h2
                  id="cookie-modal-title"
                  className="text-base sm:text-lg font-bold text-stone-900"
                >
                  Privacy Preference Center
                </h2>
                <p className="text-xs sm:text-[13px] text-stone-600 leading-relaxed">
                  When you visit any website, it may store or retrieve information on your browser,
                  mostly in the form of cookies. This information might be about you, your
                  preferences, or your device, and is mostly used to make the site work as you
                  expect. The information does not usually identify you directly, but it can give
                  you a more personalized web experience. Because we respect your right to privacy,
                  you can choose not to allow some types of cookies. Click on the different
                  category headings to learn more and change our default settings. Blocking some
                  types of cookies may impact your experience of the site and the services we are
                  able to offer.
                </p>
                <div>
                  <Link
                    href="/privacy-policy"
                    onClick={() => setOpen(false)}
                    className="text-xs sm:text-[13px] font-semibold text-[#1D4ED8] hover:underline"
                  >
                    More information
                  </Link>
                </div>
              </div>

              {/* Manage Consent Preferences */}
              <div className="space-y-3">
                <h3 className="text-sm sm:text-base font-bold text-stone-900">
                  Manage Consent Preferences
                </h3>

                <div className="border border-stone-200 rounded-sm divide-y divide-stone-200">
                  {COOKIE_CATEGORIES.map((cat) => {
                    const isExpanded = Boolean(expanded[cat.key])
                    const isEnabled =
                      cat.key === 'necessary' ? true : Boolean(prefs[cat.key])

                    return (
                      <div key={cat.key} className="bg-white">
                        <div className="flex items-center justify-between gap-3 px-4 py-3.5">
                          <button
                            type="button"
                            onClick={() => toggleExpand(cat.key)}
                            aria-expanded={isExpanded}
                            className="flex items-center gap-3 text-left flex-1 min-w-0 cursor-pointer group"
                          >
                            <span className="text-stone-500 group-hover:text-stone-900 shrink-0">
                              {isExpanded ? <Minus size={16} /> : <Plus size={16} />}
                            </span>
                            <span className="text-xs sm:text-sm font-bold text-stone-800 group-hover:text-stone-950">
                              {cat.title}
                            </span>
                          </button>

                          {cat.alwaysActive ? (
                            <span className="text-xs font-bold text-[#1D4ED8] shrink-0">
                              Always Active
                            </span>
                          ) : (
                            <button
                              type="button"
                              role="switch"
                              aria-checked={isEnabled}
                              aria-label={`Toggle ${cat.title}`}
                              onClick={() =>
                                togglePref(
                                  cat.key as 'functional' | 'targeting' | 'performance'
                                )
                              }
                              className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors cursor-pointer ${
                                isEnabled ? 'bg-[#E58A98]' : 'bg-stone-300'
                              }`}
                            >
                              <span
                                className={`inline-block h-4 w-4 rounded-full transition-transform ${
                                  isEnabled
                                    ? 'translate-x-6 bg-[#A3132D]'
                                    : 'translate-x-1 bg-white shadow-xs'
                                }`}
                              />
                            </button>
                          )}
                        </div>

                        {isExpanded && (
                          <div className="px-4 pb-4 pt-2 bg-stone-50/70 border-t border-stone-100">
                            <p className="text-xs sm:text-[13px] text-stone-600 leading-relaxed pl-7">
                              {cat.description}
                            </p>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-stone-200 bg-white shrink-0">
              <button
                type="button"
                onClick={handleRejectAll}
                className="px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#A3132D] hover:bg-[#820E23] rounded-xs transition-colors cursor-pointer"
              >
                Reject All
              </button>
              <button
                type="button"
                onClick={handleConfirm}
                className="px-5 py-2.5 text-xs sm:text-sm font-bold text-white bg-[#A3132D] hover:bg-[#820E23] rounded-xs transition-colors cursor-pointer"
              >
                Confirm My Choices
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
