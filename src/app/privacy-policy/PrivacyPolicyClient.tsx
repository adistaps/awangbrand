'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { OpenCookieSettingsButton } from '@/components/OpenCookieSettingsButton'

interface PolicySub {
  id: string
  title: string
  paragraphs?: string[]
  bullets?: string[]
  cookieButton?: boolean
}

interface PolicySection {
  id: string
  title: string
  subs: PolicySub[]
}

const LAST_UPDATED = '12/2/2026'

const SECTIONS: PolicySection[] = [
  {
    id: 'information-we-collect',
    title: '1. Information We Collect',
    subs: [
      {
        id: 'information-you-provide',
        title: '1.1 Information You Provide',
        paragraphs: [
          'We collect certain personal information from you when you choose to provide it to us. This may include when you use certain features on our Site, such as submitting our Contact Us form, requesting a wholesale or partnership quote, or sharing a review or feedback about our products.',
          'The personal information we collect may include your name, telephone number, e-mail address, company name, and the contents of the message you send to us. We do not require you to register or provide personal information to browse our products and recipes.',
        ],
      },
      {
        id: 'customer-reviews',
        title: '1.2 Customer Reviews & Feedback',
        paragraphs: [
          'If you submit a review, rating, or photo about an AWANG Brand product, we may publish the reviewer name, rating, comment, and any photo you provided on our Site. Please do not include sensitive personal information in your reviews.',
        ],
      },
      {
        id: 'automated-means',
        title: '1.3 Information Collected By Automated Means',
        paragraphs: [
          'When you visit our Site, we and our service providers may automatically collect certain technical information, such as your browser type, device information, operating system, pages viewed, referring pages, and the date and time of your visit.',
          'This information is collected using cookies and similar technologies, based on the preferences you set in our Cookies Settings.',
        ],
      },
    ],
  },
  {
    id: 'cookies-and-tracking',
    title: '2. Cookies & Tracking Technologies',
    subs: [
      {
        id: 'what-are-cookies',
        title: '2.1 What Are Cookies',
        paragraphs: [
          'Cookies are small text files placed on your browser or device when you visit a website. They help the website function, remember your preferences, and understand how visitors use the Site.',
        ],
      },
      {
        id: 'types-of-cookies',
        title: '2.2 Types of Cookies We Use',
        bullets: [
          'Strictly Necessary Cookies — essential for the Site to function. They are always active and cannot be switched off.',
          'Functional Cookies — enable enhanced functionality and personalisation across our pages.',
          'Performance Cookies — help us count visits and traffic sources so we can measure and improve the performance of our Site.',
          'Targeting Cookies — may be set by advertising partners to build a profile of your interests and show you relevant content.',
        ],
      },
      {
        id: 'manage-cookies',
        title: '2.3 Managing Your Cookie Preferences',
        paragraphs: [
          'You can change your cookie preferences at any time using the Cookies Settings button at the bottom left of every page, or by using the button below. You can also set your browser to block or alert you about cookies, but some parts of the Site may not work as a result.',
        ],
        cookieButton: true,
      },
    ],
  },
  {
    id: 'how-we-use',
    title: '3. How We Use Your Information',
    subs: [
      {
        id: 'purposes',
        title: '3.1 Purposes of Use',
        bullets: [
          'To respond to your inquiries, quote requests, and customer support messages.',
          'To operate, maintain, and improve our Site, products, and recipe content.',
          'To remember your cookie and privacy preferences.',
          'To protect the security of our Site and comply with legal obligations.',
        ],
      },
    ],
  },
  {
    id: 'how-we-disclose',
    title: '4. How We Disclose Your Information',
    subs: [
      {
        id: 'service-providers',
        title: '4.1 Service Providers',
        paragraphs: [
          'We do not sell your personal information. We may share information with trusted service providers who help us host, operate, and analyse our Site, such as cloud hosting, database, and analytics providers. They may only use the information to perform services for us.',
        ],
      },
      {
        id: 'legal-reasons',
        title: '4.2 Legal Requirements',
        paragraphs: [
          'We may disclose your information where required by law, regulation, or legal process, or to protect the rights, property, or safety of AWANG Brand, our customers, or others.',
        ],
      },
      {
        id: 'other-websites',
        title: '4.3 Links To Other Websites',
        paragraphs: [
          'Our Site may contain links to other websites that are not operated by us. We are not responsible for the privacy practices of those websites, and we encourage you to read their privacy notices.',
        ],
      },
    ],
  },
  {
    id: 'retention-security',
    title: '5. Data Retention & Security',
    subs: [
      {
        id: 'retention',
        title: '5.1 How Long We Keep Your Information',
        paragraphs: [
          'We retain personal information only for as long as necessary to fulfil the purposes described in this Privacy Notice, including satisfying legal, accounting, or reporting requirements.',
        ],
      },
      {
        id: 'security',
        title: '5.2 How We Protect Your Information',
        paragraphs: [
          'We apply reasonable technical and organisational measures to protect your information against unauthorised access, loss, or misuse. However, no method of transmission over the internet is completely secure.',
        ],
      },
    ],
  },
  {
    id: 'your-rights',
    title: '6. Your Choices & Rights',
    subs: [
      {
        id: 'access-correction',
        title: '6.1 Access, Correction & Deletion',
        paragraphs: [
          'Subject to applicable law, including the Personal Data Protection Act 2010 (PDPA) of Malaysia, you may request access to the personal information we hold about you, ask us to correct inaccurate information, or request that we delete your information.',
        ],
      },
      {
        id: 'withdraw-consent',
        title: '6.2 Withdrawing Consent',
        paragraphs: [
          'You may withdraw your consent for non-essential cookies at any time through our Cookies Settings. Withdrawing consent does not affect the lawfulness of processing carried out before the withdrawal.',
        ],
      },
    ],
  },
  {
    id: 'contact-changes',
    title: '7. Contact Us & Changes',
    subs: [
      {
        id: 'changes',
        title: '7.1 Changes To This Privacy Notice',
        paragraphs: [
          'We may update this Privacy Notice from time to time. When we do, we will post the updated notice on this page and revise the "Last Updated" date at the top.',
        ],
      },
      {
        id: 'contact',
        title: '7.2 How To Contact Us',
        paragraphs: [
          'If you have any questions or concerns about this Privacy Notice or how we handle your personal information, please contact us at support@awangbrand.com or through our Contact Us page.',
        ],
      },
    ],
  },
]

const ALL_IDS = SECTIONS.flatMap((s) => [s.id, ...s.subs.map((sub) => sub.id)])

const linkRed =
  'font-extrabold text-[#CC0000] underline underline-offset-2 hover:opacity-75 transition-opacity'

export function PrivacyPolicyClient() {
  const [activeId, setActiveId] = useState<string>(ALL_IDS[0])

  useEffect(() => {
    const elements = ALL_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => !!el
    )

    const onScroll = () => {
      const offset = 160
      let current = ALL_IDS[0]
      for (const el of elements) {
        if (el.getBoundingClientRect().top - offset <= 0) current = el.id
        else break
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollTo = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    history.replaceState(null, '', `#${id}`)
  }

  return (
    <main className="w-full bg-white font-sans text-[#3B0A1A]">
      {/* ===== HERO MERAH ===== */}
      <section className="relative w-full bg-[#CC0000] text-white pt-36 sm:pt-44 pb-12 sm:pb-16 px-4 text-center">
        <h1 className="font-heinz text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05]">
          AWANG Brand Site Privacy Notice
        </h1>
        <p className="mt-5 text-[11px] sm:text-xs font-semibold text-white/90">
          Last Updated: {LAST_UPDATED}
        </p>
      </section>

      {/* ===== KARTU PUTIH (menumpuk di atas hero merah) ===== */}
      <div className="relative w-full px-4 sm:px-6 lg:px-8 pb-20 sm:pb-28">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[260px] sm:h-[300px] bg-[#CC0000]"
        />

        <div className="relative z-10 max-w-[1080px] mx-auto bg-white rounded-xl sm:rounded-2xl px-6 sm:px-12 lg:px-[3.75rem] pt-10 sm:pt-14 pb-14 sm:pb-20">
          {/* Intro dua kolom */}
          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 md:gap-16 text-[12.5px] sm:text-[13px] leading-[1.75]">
            <div className="space-y-10 font-extrabold text-[#3B0A1A] md:pt-8">
              <p>
                AWANG Brand is operated by AWANG Brand Malaysia, details of which can be found{' '}
                <Link href="/about-us" className={linkRed}>
                  here
                </Link>
                .
              </p>
              <p>
                For more information about your cookie preferences, please click{' '}
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new Event('awang:open-cookie-settings'))}
                  className={`${linkRed} cursor-pointer`}
                >
                  here
                </button>{' '}
                or scroll down. To contact our team about your personal information, please click{' '}
                <Link href="/kitchen-partners#bulk-quote" className={linkRed}>
                  here
                </Link>
                .
              </p>
            </div>

            <div className="space-y-10 font-medium text-[#3B0A1A] md:pr-6">
              <p>
                Your privacy is important to us. At AWANG Brand Malaysia (&ldquo;AWANG Brand&rdquo;,
                &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo;), we recognise that
                visitors to our site may be concerned about the information they provide to us and
                how we handle that information. AWANG Brand is the controller, as defined by
                applicable law, and is responsible for this website. This Privacy Notice
                (&ldquo;Notice&rdquo;) describes the types of information we collect from and about
                you when you visit any of our websites where this Notice is posted (or the mobile
                optimised version of the website) (each a &ldquo;Site&rdquo;), or when you
                otherwise interact with us online or in person. This Privacy Notice also explains
                how we may use and disclose such information, as well as your choices regarding
                the collection, use and disclosure of your personal information. By using the
                Site, you agree to the collection, use, and disclosure of your personal information
                as described in this Privacy Notice. If you do not, please do not use the Site.
              </p>
              <p>
                This Notice applies to AWANG Brand Sites in Malaysia and any other regions where
                our products are offered. AWANG Brand Malaysia is responsible for processing
                personal information collected through our Sites. For information about how to
                contact us regarding the collection, use, and disclosure of your personal
                information, please see below.
              </p>
              <p>
                When we refer to &ldquo;applicable law&rdquo; in this Privacy Notice, we mean the
                laws and regulations that are relevant to our processing of your personal
                information, including the Personal Data Protection Act 2010 (PDPA) of Malaysia.
              </p>
            </div>
          </div>

          <hr className="my-14 sm:my-20 border-t border-[#CC0000]/25" />

          {/* Sidebar + konten */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] gap-10 lg:gap-0">
            {/* Sidebar "What's on this page" */}
            <aside className="lg:sticky lg:top-[112px] lg:self-start">
              <div className="flex">
                <div
                  className="w-full lg:max-h-[calc(100vh-140px)] overflow-y-auto pr-3 lg:pr-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  <h2 className="text-[13px] font-extrabold text-[#3B0A1A] mb-4">
                    What&apos;s on this page
                  </h2>
                  <nav aria-label="Privacy notice contents">
                    <ul>
                      {SECTIONS.map((section) => {
                        const sectionActive = activeId === section.id
                        return (
                          <li key={section.id}>
                            <a
                              href={`#${section.id}`}
                              onClick={scrollTo(section.id)}
                              className={`block border-l-[3px] py-3 pl-3.5 pr-2 text-[12.5px] leading-snug transition-colors ${
                                sectionActive
                                  ? 'border-[#CC0000] font-extrabold text-[#3B0A1A]'
                                  : 'border-transparent font-bold text-[#3B0A1A] hover:text-[#CC0000]'
                              }`}
                            >
                              {section.title}
                            </a>

                            <ul>
                              {section.subs.map((sub) => {
                                const subActive = activeId === sub.id
                                return (
                                  <li key={sub.id}>
                                    <a
                                      href={`#${sub.id}`}
                                      onClick={scrollTo(sub.id)}
                                      className={`block border-l-[3px] py-3.5 pl-10 pr-2 text-[11.5px] leading-snug transition-colors ${
                                        subActive
                                          ? 'border-[#CC0000] font-extrabold text-[#3B0A1A]'
                                          : 'border-transparent font-medium text-[#3B0A1A] hover:text-[#CC0000]'
                                      }`}
                                    >
                                      {sub.title}
                                    </a>
                                  </li>
                                )
                              })}
                            </ul>
                          </li>
                        )
                      })}
                    </ul>
                  </nav>
                </div>

                {/* Garis scrollbar abu-abu tipis seperti referensi */}
                <div
                  aria-hidden="true"
                  className="hidden lg:block w-[6px] shrink-0 self-stretch max-h-[calc(100vh-140px)] rounded-full bg-stone-300"
                />
              </div>
            </aside>

            {/* Konten kebijakan */}
            <div className="lg:pl-8 min-w-0">
              {SECTIONS.map((section, idx) => (
                <section
                  key={section.id}
                  id={section.id}
                  className={`scroll-mt-28 ${idx > 0 ? 'mt-14 sm:mt-16' : ''}`}
                >
                  <h2 className="font-heinz text-3xl sm:text-4xl lg:text-[2.75rem] font-black tracking-tight leading-[1.05] text-[#CC0000] mb-8">
                    {section.title}
                  </h2>

                  <div className="space-y-9">
                    {section.subs.map((sub) => (
                      <div key={sub.id} id={sub.id} className="scroll-mt-28">
                        <h3 className="text-[15px] sm:text-base font-extrabold text-[#3B0A1A] mb-3.5">
                          {sub.title}
                        </h3>

                        <div className="space-y-4 text-[12.5px] sm:text-[13px] leading-[1.8] font-medium text-[#3B0A1A]">
                          {sub.paragraphs?.map((p, i) => (
                            <p key={i}>{p}</p>
                          ))}

                          {sub.bullets && (
                            <ul className="list-disc pl-5 space-y-2">
                              {sub.bullets.map((b, i) => (
                                <li key={i}>{b}</li>
                              ))}
                            </ul>
                          )}

                          {sub.cookieButton && (
                            <div className="pt-1">
                              <OpenCookieSettingsButton />
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
