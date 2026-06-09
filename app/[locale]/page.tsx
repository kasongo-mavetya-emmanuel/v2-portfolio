'use client'

import React, { useEffect, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { useRouter, usePathname } from '@/i18n/routing'
import SpotlightLayout from '@/components/SpotlightLayout'

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  const unwrappedParams = React.use(params)
  const locale = useLocale()
  const t = useTranslations('Portfolio')
  const { theme, setTheme } = useTheme()
  const router = useRouter()
  const pathname = usePathname()

  const [activeSection, setActiveSection] = useState('about')
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // ScrollSpy observer
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0,
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id)
        }
      })
    }, observerOptions)

    sections.forEach((section) => observer.observe(section))
    return () => sections.forEach((section) => observer.unobserve(section))
  }, [])

  const handleLanguageChange = (newLang: string) => {
    router.replace(pathname, { locale: newLang })
  }

  const EXPERIENCE = [
    {
      id: 'exp-1',
      duration: '2025 — PRESENT',
      role: t('exp1Role'),
      company: t('exp1Company'),
      link: 'https://apps.apple.com/us/app/yapp-sailing-course/id1576346097',
      description: t('exp1Desc'),
      tags: ['Flutter', 'Vue.js', 'C#', '.NET', 'Flame Engine', 'REST APIs'],
    },
    {
      id: 'exp-2',
      duration: '05/2024 — 12/2024',
      role: t('exp2Role'),
      company: t('exp2Company'),
      link: 'https://play.google.com/store/apps',
      description: t('exp2Desc'),
      tags: ['Flutter', 'Firebase', 'RFID API', 'FCM', 'Dart'],
    },
    {
      id: 'exp-3',
      duration: '07/2023 — 02/2024',
      role: t('exp3Role'),
      company: t('exp3Company'),
      link: 'https://github.com/kasongo-mavetya-emmanuel',
      description: t('exp3Desc'),
      tags: ['Flutter Web', 'Bloc', 'REST APIs', 'Dart', 'Team Leadership'],
    },
    {
      id: 'exp-4',
      duration: '06/2022 — 12/2022',
      role: t('exp4Role'),
      company: t('exp4Company'),
      link: 'https://github.com/kasongo-mavetya-emmanuel',
      description: t('exp4Desc'),
      tags: ['Android', 'Java', 'Kotlin', 'SQLite', 'Clean Architecture'],
    },
  ]

  const PROJECTS = [
    {
      id: 'proj-1',
      title: t('proj1Title'),
      description: t('proj1Desc'),
      tags: ['Python', 'PyTorch', 'BGE Embeddings', 'Docker', 'Caddy', 'AdMob', 'Flutter'],
      image: '/project-notebook-ai.png',
      links: {
        web: 'https://notebooktranscriberai.kasmael.com',
        appstore: 'https://apps.apple.com/us/app/notebook-transcriber-ai/id6758603148',
        playstore: 'https://play.google.com/store/apps/details?id=com.kasmael.notebooktranscriberai'
      }
    },
    {
      id: 'proj-2',
      title: t('proj2Title'),
      description: t('proj2Desc'),
      tags: ['Flutter', 'Hive', 'Shared Preferences', 'Local Push Notifications', 'Cloud Sync'],
      image: '/project-dailyhabit.png',
      links: {
        web: 'https://habitstracker.kasmael.com',
        appstore: 'https://apps.apple.com/us/app/dailyhabits-routine-tracker/id6762809013',
        playstore: 'https://play.google.com/store/apps/details?id=com.kasmael.habitstracker'
      }
    },
    {
      id: 'proj-3',
      title: t('proj3Title'),
      description: t('proj3Desc'),
      tags: ['Flutter', 'OpenAI API', 'Flame Engine', 'Video Integration', 'App Store Connect'],
      image: '/project-yapp.png',
      links: {
        appstore: 'https://apps.apple.com/us/app/yapp-sailing-course/id1576346097',
        playstore: 'https://play.google.com/store/apps/details?id=com.yacht.yapp'
      }
    }
  ]

  return (
    <SpotlightLayout>
      {/* Floating Preferences Bar */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-slate-100/90 dark:bg-slate-800/90 backdrop-blur px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 shadow-md">
        <select 
          value={locale}
          onChange={(e) => handleLanguageChange(e.target.value)}
          className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-300 outline-none cursor-pointer"
        >
          <option value="en" className="bg-slate-50 dark:bg-slate-900">EN</option>
          <option value="fr" className="bg-slate-50 dark:bg-slate-900">FR</option>
        </select>

        <div className="h-4 w-px bg-slate-300 dark:bg-slate-600" />

        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
          className="text-slate-700 dark:text-slate-300 hover:text-teal-500 focus:outline-none p-1 transition-colors min-h-[24px] min-w-[24px] flex items-center justify-center" 
          aria-label="Toggle theme"
        >
          {!mounted ? (
            <span className="h-4 w-4 rounded-full border border-slate-300 dark:border-slate-600 opacity-30 block" />
          ) : theme === 'dark' ? (
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="5"/>
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
            </svg>
          ) : (
            <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
            </svg>
          )}
        </button>
      </div>

      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
        <div className="lg:flex lg:justify-between lg:gap-4">
          
          {/* LEFT PANEL */}
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-200 sm:text-5xl">
                <a href="/">{t('title')}</a>
              </h1>
              <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-800 dark:text-slate-200 sm:text-xl">
                {t('role')}
              </h2>
              <p className="mt-4 max-w-xs leading-normal text-slate-600 dark:text-slate-400 text-sm md:text-base">
                {t('tagline')}
              </p>

              <nav className="nav hidden lg:block" aria-label="In-page jump links">
                <ul className="mt-16 w-max">
                  {['about', 'experience', 'projects'].map((id) => {
                    const isActive = activeSection === id
                    return (
                      <li key={id}>
                        <a href={`#${id}`} className="group flex items-center py-3">
                          <span className={`mr-4 h-px transition-all duration-300 ${
                            isActive 
                              ? 'w-16 bg-slate-950 dark:bg-slate-200' 
                              : 'w-8 bg-slate-400 dark:bg-slate-600 group-hover:w-16 group-hover:bg-slate-950 dark:group-hover:bg-slate-200'
                          }`} />
                          <span className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
                            isActive 
                              ? 'text-slate-950 dark:text-slate-200' 
                              : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-950 dark:group-hover:text-slate-200'
                          }`}>
                            {t(id)}
                          </span>
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </nav>
            </div>

            <ul className="ml-1 mt-8 flex items-center gap-5" aria-label="Social links">
              <li>
                <a href="https://github.com/kasongo-mavetya-emmanuel" target="_blank" rel="noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 transition-colors" aria-label="GitHub">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z\"/></svg>
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/in/kasongo-mavetya-emmanuel-67087015b" target="_blank" rel="noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 transition-colors" aria-label="LinkedIn">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z\"/></svg>
                </a>
              </li>
            </ul>
          </header>

          {/* RIGHT PANEL */}
          <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
            
            {/* ABOUT */}
            <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="About">
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-50/75 dark:bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-0 lg:w-auto lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200 lg:sr-only">{t('about')}</h2>
              </div>
              <div className="space-y-4 leading-relaxed text-slate-600 dark:text-slate-400 text-sm md:text-base">
                <p>{t('aboutP1')}</p>
                <p>{t('aboutP2')}</p>
              </div>
            </section>

            {/* EXPERIENCE */}
            <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Experience">
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-50/75 dark:bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-0 lg:w-auto lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200 lg:sr-only">{t('experience')}</h2>
              </div>
              
              <div className="space-y-12">
                {EXPERIENCE.map((exp) => (
                  <div
                    key={exp.id}
                    onMouseEnter={() => setHoveredCardId(exp.id)}
                    onMouseLeave={() => setHoveredCardId(null)}
                    className={`group relative grid grid-cols-1 sm:grid-cols-8 gap-4 transition-all duration-300 ${
                      hoveredCardId !== null && hoveredCardId !== exp.id ? 'lg:opacity-50' : 'lg:opacity-100'
                    }`}
                  >
                    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-200/40 lg:dark:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                    
                    <header className="z-10 sm:col-span-2 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
                      {exp.duration}
                    </header>
                    <div className="z-10 sm:col-span-6">
                      <h3 className="font-medium leading-snug text-slate-900 dark:text-slate-200">
                        <a 
                          href={exp.link} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="inline-flex items-baseline font-medium leading-tight text-slate-900 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-300 group/link text-base"
                        >
                          <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 lg:block" />
                          <span>
                            {exp.role} · <span className="inline-block">{exp.company}
                              <svg className="inline-block h-3.5 w-3.5 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 ml-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                              </svg>
                            </span>
                          </span>
                        </a>
                      </h3>
                      <p className="mt-2 text-sm leading-normal text-slate-600 dark:text-slate-400">
                        {exp.description}
                      </p>
                      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
                        {exp.tags.map((tag) => (
                          <li key={tag}>
                            <div className="flex items-center rounded-full bg-teal-400/10 dark:bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-800 dark:text-teal-300">
                              {tag}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <a 
                  href="/kasmaelResume.pdf" 
                  target="_blank" 
                  rel="noreferrer"
                  className="inline-flex items-center font-semibold text-slate-950 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-300 transition-colors duration-200 group text-sm md:text-base"
                >
                  <span className="border-b border-transparent group-hover:border-teal-600 dark:group-hover:border-teal-300 transition-all">
                    {t('viewResume')}
                  </span>
                  <svg className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                  </svg>
                </a>
              </div>
            </section>

            {/* PROJECTS */}
            <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Projects">
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-50/75 dark:bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-0 lg:w-auto lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200 lg:sr-only">{t('projects')}</h2>
              </div>

              <div className="space-y-12">
                {PROJECTS.map((proj) => (
                  <div
                    key={proj.id}
                    onMouseEnter={() => setHoveredCardId(proj.id)}
                    onMouseLeave={() => setHoveredCardId(null)}
                    className={`group relative grid grid-cols-1 sm:grid-cols-8 gap-4 transition-all duration-300 ${
                      hoveredCardId !== null && hoveredCardId !== proj.id ? 'lg:opacity-50' : 'lg:opacity-100'
                    }`}
                  >
                    <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-200/40 lg:dark:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                    
                    <div className="z-10 sm:col-span-2">
                      <img 
                        src={proj.image} 
                        alt={proj.title}
                        className="rounded border-2 border-slate-200/10 dark:border-slate-200/10 transition group-hover:border-slate-300/30 sm:order-1 sm:col-span-2 sm:translate-y-1 w-full max-h-24 object-cover" 
                      />
                    </div>
                    <div className="z-10 sm:col-span-6">
                      <h3 className="font-medium leading-snug text-slate-900 dark:text-slate-200">
                        <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 lg:block" />
                        <span className="font-semibold text-slate-950 dark:text-slate-200">{proj.title}</span>
                      </h3>
                      <p className="mt-2 text-sm leading-normal text-slate-600 dark:text-slate-400">
                        {proj.description}
                      </p>

                      {/* Store Links Grid */}
                      <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 z-20 relative text-xs text-teal-600 dark:text-teal-300 font-semibold">
                        {proj.links.web && (
                          <a href={proj.links.web} target="_blank" rel="noreferrer" className="hover:underline inline-flex items-center">
                            Web <svg className="ml-0.5 h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
                          </a>
                        )}
                        {proj.links.appstore && (
                          <a href={proj.links.appstore} target="_blank" rel="noreferrer" className="hover:underline inline-flex items-center">
                            App Store <svg className="ml-0.5 h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
                          </a>
                        )}
                        {proj.links.playstore && (
                          <a href={proj.links.playstore} target="_blank" rel="noreferrer" className="hover:underline inline-flex items-center">
                            Play Store <svg className="ml-0.5 h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>
                          </a>
                        )}
                      </div>

                      <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
                        {proj.tags.map((tag) => (
                          <li key={tag}>
                            <div className="flex items-center rounded-full bg-teal-400/10 dark:bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-800 dark:text-teal-300">
                              {tag}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>

              {/* <div className="mt-12">
                <a 
                  href="/archive"
                  className="inline-flex items-center font-semibold text-slate-950 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-300 transition-colors duration-200 group text-sm md:text-base"
                >
                  <span className="border-b border-transparent group-hover:border-teal-600 dark:group-hover:border-teal-300 transition-all">
                    {t('viewArchive')}
                  </span>
                  <svg className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                    <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                  </svg>
                </a>
              </div> */}
            </section>

            <footer className="max-w-md pb-16 text-xs text-slate-500 sm:pb-0">
              <p>{t('footerCredit')}</p>
            </footer>

          </main>
        </div>
      </div>
    </SpotlightLayout>
  )
}



// 'use client'

// import React,{ useEffect, useState } from 'react'
// import { useLocale, useTranslations } from 'next-intl'
// import { useTheme } from 'next-themes'
// import { useRouter, usePathname } from '@/i18n/routing'
// import SpotlightLayout from '@/components/SpotlightLayout'

// export default function Home({ params }: { params: Promise<{ locale: string }> }) {
//   // 2. Unwrap the Promise using React.use()
//   // const { locale } = React.use(params)
//   const locale = useLocale();

  
//   const t = useTranslations('Portfolio')
//   const { theme, setTheme } = useTheme()
//   const router = useRouter()
//   const pathname = usePathname()

//   const [activeSection, setActiveSection] = useState('about')
//   const [hoveredCardId, setHoveredCardId] = useState<string | null>(null)
//   const [mounted, setMounted] = useState(false)
//   // Prevent hydration mismatch for components that depend on themes
//   useEffect(() => {
//     setMounted(true)
//   }, [])

  
//   useEffect(() => {
//     const sections = document.querySelectorAll('section[id]')
//     const observerOptions = {
//       root: null,
//       rootMargin: '-20% 0px -60% 0px',
//       threshold: 0,
//     }

//     const observer = new IntersectionObserver((entries) => {
//       entries.forEach((entry) => {
//         if (entry.isIntersecting) {
//           setActiveSection(entry.target.id)
//         }
//       })
//     }, observerOptions)

//     sections.forEach((section) => observer.observe(section))
//     return () => sections.forEach((section) => observer.unobserve(section))
//   }, [])


//   const handleLanguageChange = (newLang: string) => {
//     router.replace(pathname, { locale: newLang })
//   }

//   // Construct Localized Data Elements
//   const EXPERIENCE = [
//     {
//       id: 'exp-1',
//       duration: '2024 — PRESENT',
//       role: t('exp1Role'),
//       company: 'Upstatement',
//       link: 'https://upstatement.com',
//       description: t('exp1Desc'),
//       tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GraphQL'],
//     },
//     {
//       id: 'exp-2',
//       duration: '2022 — 2024',
//       role: t('exp2Role'),
//       company: 'Studio Medium',
//       link: 'https://studiomedium.com',
//       description: t('exp2Desc'),
//       tags: ['React', 'Gatsby', 'JavaScript', 'CSS Modules', 'Figma'],
//     },

//     {
//       id: 'exp-3',
//       duration: '2021 — 2023',
//       role: t('exp2Role'),
//       company: 'Studio Medium',
//       link: 'https://studiomedium.com',
//       description: t('exp2Desc'),
//       tags: ['React', 'Gatsby', 'JavaScript', 'CSS Modules', 'Figma'],
//     },

//      {
//       id: 'exp-4',
//       duration: '2018 — 2020',
//       role: t('exp2Role'),
//       company: 'Studio Medium',
//       link: 'https://studiomedium.com',
//       description: t('exp2Desc'),
//       tags: ['React', 'Gatsby', 'JavaScript', 'CSS Modules', 'Figma'],
//     },
//   ]

//   const PROJECTS = [
//     {
//       id: 'proj-1',
//       title: t('proj1Title'),
//       link: 'https://github.com',
//       image: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=300&auto=format&fit=crop&q=60',
//       description: t('proj1Desc'),
//       tags: ['Next.js', 'Express', 'Spotify API', 'Chart.js', 'Tailwind'],
//     },
//     {
//       id: 'proj-2',
//       title: t('proj2Title'),
//       link: 'https://github.com',
//       image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=300&auto=format&fit=crop&q=60',
//       description: t('proj2Desc'),
//       tags: ['VS Code Extension', 'JSON', 'TypeScript'],
//     },
//      {
//       id: 'proj-3',
//       title: t('proj1Title'),
//       link: 'https://github.com',
//       image: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=300&auto=format&fit=crop&q=60',
//       description: t('proj1Desc'),
//       tags: ['Next.js', 'Express', 'Spotify API', 'Chart.js', 'Tailwind'],
//     },
//     {
//       id: 'proj-4',
//       title: t('proj2Title'),
//       link: 'https://github.com',
//       image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=300&auto=format&fit=crop&q=60',
//       description: t('proj2Desc'),
//       tags: ['VS Code Extension', 'JSON', 'TypeScript'],
//     },
//      {
//       id: 'proj-5',
//       title: t('proj1Title'),
//       link: 'https://github.com',
//       image: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=300&auto=format&fit=crop&q=60',
//       description: t('proj1Desc'),
//       tags: ['Next.js', 'Express', 'Spotify API', 'Chart.js', 'Tailwind'],
//     },
//     {
//       id: 'proj-6',
//       title: t('proj2Title'),
//       link: 'https://github.com',
//       image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=300&auto=format&fit=crop&q=60',
//       description: t('proj2Desc'),
//       tags: ['VS Code Extension', 'JSON', 'TypeScript'],
//     },
//   ]

//   return (
//     <SpotlightLayout>
//       {/* Configuration Controller Panel */}
//       <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-slate-100/90 dark:bg-slate-800/90 backdrop-blur px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 shadow-md">
//         <select 
//           value={locale} // Change params.locale to locale
//           onChange={(e) => handleLanguageChange(e.target.value)}
//           className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-300 outline-none cursor-pointer"
//         >
//           <option value="en" className="bg-slate-50 dark:bg-slate-900">EN</option>
//           <option value="fr" className="bg-slate-50 dark:bg-slate-900">FR</option>
//           <option value="es" className="bg-slate-50 dark:bg-slate-900">ES</option>
//           <option value="de" className="bg-slate-50 dark:bg-slate-900">DE</option>
//           <option value="hi" className="bg-slate-50 dark:bg-slate-900">HI</option>
//           <option value="zh" className="bg-slate-50 dark:bg-slate-900">ZH</option>
//           <option value="ar" className="bg-slate-50 dark:bg-slate-900">AR</option>
//         </select>

//         <div className="h-4 w-px bg-slate-300 dark:bg-slate-600" />

//         {/* Theme Toggle Button */}
//         <button 
//           onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
//           className="text-slate-700 dark:text-slate-300 hover:text-teal-500 focus:outline-none p-1 transition-colors min-h-[24px] min-w-[24px] flex items-center justify-center" 
//           aria-label="Toggle theme"
//         >
//           {/* Prevent hydration mismatches by showing a placeholder icon until client-side mount is complete */}
//           {!mounted ? (
//             <span className="h-4 w-4 rounded-full border border-slate-300 dark:border-slate-600 opacity-30 block" />
//           ) : theme === 'dark' ? (
//             <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//               <circle cx="12" cy="12" r="5"/>
//               <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
//             </svg>
//           ) : (
//             <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//               <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
//             </svg>
//           )}
//         </button>
//       </div>

//       <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
//         <div className="lg:flex lg:justify-between lg:gap-4">
          
//           <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
//             <div>
//               <h1 className="text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-200 sm:text-5xl">
//                 <a href="/">{t('title')}</a>
//               </h1>
//               <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-800 dark:text-slate-200 sm:text-xl">
//                 {t('role')}
//               </h2>
//               <p className="mt-4 max-w-xs leading-normal text-slate-600 dark:text-slate-400 text-sm md:text-base">
//                 {t('tagline')}
//               </p>

//               <nav className="nav hidden lg:block" aria-label="In-page jump links">
//                 <ul className="mt-16 w-max">
//                   {['about', 'experience', 'projects'].map((id) => {
//                     const isActive = activeSection === id
//                     return (
//                       <li key={id}>
//                         <a href={`#${id}`} className="group flex items-center py-3">
//                           <span className={`mr-4 h-px transition-all duration-300 ${
//                             isActive 
//                               ? 'w-16 bg-slate-950 dark:bg-slate-200' 
//                               : 'w-8 bg-slate-400 dark:bg-slate-600 group-hover:w-16 group-hover:bg-slate-950 dark:group-hover:bg-slate-200'
//                           }`} />
//                           <span className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
//                             isActive 
//                               ? 'text-slate-950 dark:text-slate-200' 
//                               : 'text-slate-400 dark:text-slate-500 group-hover:text-slate-950 dark:group-hover:text-slate-200'
//                           }`}>
//                             {t(id)}
//                           </span>
//                         </a>
//                       </li>
//                     )
//                   })}
//                 </ul>
//               </nav>
//             </div>

//             <ul className="ml-1 mt-8 flex items-center gap-5" aria-label="Social links">
//               <li>
//                 <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 transition-colors" aria-label="GitHub">
//                   <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z\"/></svg>
//                 </a>
//               </li>
//               <li>
//                 <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 transition-colors" aria-label="LinkedIn">
//                   <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z\"/></svg>
//                 </a>
//               </li>
//             </ul>
//           </header>

//           <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
            
//             <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="About">
//               <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-50/75 dark:bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-0 lg:w-auto lg:px-0 lg:py-0 lg:opacity-0">
//                 <h2 className="text-sm font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200 lg:sr-only">{t('about')}</h2>
//               </div>
//               <div className="space-y-4 leading-relaxed text-slate-600 dark:text-slate-400 text-sm md:text-base">
//                 <p>{t('aboutP1')}</p>
//                 <p>{t('aboutP2')}</p>
//               </div>
//             </section>

//             <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Experience">
//               <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-50/75 dark:bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-0 lg:w-auto lg:px-0 lg:py-0 lg:opacity-0">
//                 <h2 className="text-sm font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200 lg:sr-only">{t('experience')}</h2>
//               </div>
              
//               <div className="space-y-12">
//                 {EXPERIENCE.map((exp) => (
//                   <div
//                     key={exp.id}
//                     onMouseEnter={() => setHoveredCardId(exp.id)}
//                     onMouseLeave={() => setHoveredCardId(null)}
//                     className={`group relative grid grid-cols-1 sm:grid-cols-8 gap-4 transition-all duration-300 ${
//                       hoveredCardId !== null && hoveredCardId !== exp.id ? 'lg:opacity-50' : 'lg:opacity-100'
//                     }`}
//                   >
//                     <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-200/40 lg:dark:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                    
//                     <header className="z-10 sm:col-span-2 text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
//                       {exp.duration}
//                     </header>
//                     <div className="z-10 sm:col-span-6">
//                       <h3 className="font-medium leading-snug text-slate-900 dark:text-slate-200">
//                         <a 
//                           href={exp.link} 
//                           target="_blank" 
//                           rel="noreferrer" 
//                           className="inline-flex items-baseline font-medium leading-tight text-slate-900 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-300 group/link text-base"
//                         >
//                           <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 lg:block" />
//                           <span>
//                             {exp.role} · <span className="inline-block">{exp.company}
//                               <svg className="inline-block h-3.5 w-3.5 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 ml-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//                                 <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
//                               </svg>
//                             </span>
//                           </span>
//                         </a>
//                       </h3>
//                       <p className="mt-2 text-sm leading-normal text-slate-600 dark:text-slate-400">
//                         {exp.description}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-12">
//                 <a 
//                   href="/resume.pdf" 
//                   target="_blank" 
//                   rel="noreferrer"
//                   className="inline-flex items-center font-semibold text-slate-950 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-300 transition-colors duration-200 group text-sm md:text-base"
//                 >
//                   <span className="border-b border-transparent group-hover:border-teal-600 dark:group-hover:border-teal-300 transition-all">
//                     {t('viewResume')}
//                   </span>
//                   <svg className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//                     <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
//                   </svg>
//                 </a>
//               </div>
//             </section>

//             <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Projects">
//               <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-50/75 dark:bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-0 lg:w-auto lg:px-0 lg:py-0 lg:opacity-0">
//                 <h2 className="text-sm font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200 lg:sr-only">{t('projects')}</h2>
//               </div>

//               <div className="space-y-12">
//                 {PROJECTS.map((proj) => (
//                   <div
//                     key={proj.id}
//                     onMouseEnter={() => setHoveredCardId(proj.id)}
//                     onMouseLeave={() => setHoveredCardId(null)}
//                     className={`group relative grid grid-cols-1 sm:grid-cols-8 gap-4 transition-all duration-300 ${
//                       hoveredCardId !== null && hoveredCardId !== proj.id ? 'lg:opacity-50' : 'lg:opacity-100'
//                     }`}
//                   >
//                     <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-200/40 lg:dark:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                    
//                     <div className="z-10 sm:col-span-2">
//                       <img 
//                         src={proj.image} 
//                         alt={proj.title}
//                         className="rounded border-2 border-slate-200/10 dark:border-slate-200/10 transition group-hover:border-slate-300/30 sm:order-1 sm:col-span-2 sm:translate-y-1 w-full max-h-24 object-cover" 
//                       />
//                     </div>
//                     <div className="z-10 sm:col-span-6">
//                       <h3 className="font-medium leading-snug text-slate-900 dark:text-slate-200">
//                         <a 
//                           href={proj.link} 
//                           target="_blank" 
//                           rel="noreferrer" 
//                           className="inline-flex items-baseline font-medium leading-tight text-slate-900 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-300 group/link text-base"
//                         >
//                           <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 lg:block" />
//                           <span>
//                             {proj.title}
//                             <svg className="inline-block h-3.5 w-3.5 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 ml-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//                               <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
//                             </svg>
//                           </span>
//                         </a>
//                       </h3>
//                       <p className="mt-2 text-sm leading-normal text-slate-600 dark:text-slate-400">
//                         {proj.description}
//                       </p>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               <div className="mt-12">
//                 <a 
//                   href="/archive"
//                   className="inline-flex items-center font-semibold text-slate-950 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-300 transition-colors duration-200 group text-sm md:text-base"
//                 >
//                   <span className="border-b border-transparent group-hover:border-teal-600 dark:group-hover:border-teal-300 transition-all">
//                     {t('viewArchive')}
//                   </span>
//                   <svg className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//                     <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
//                   </svg>
//                 </a>
//               </div>
//             </section>

//             <footer className="max-w-md pb-16 text-xs text-slate-500 sm:pb-0">
//               <p>{t('footerCredit')}</p>
//             </footer>

//           </main>
//         </div>
//       </div>
//     </SpotlightLayout>
//   )
// }



