'use client'

import React,{ useEffect, useState } from 'react'
import { useLocale, useTranslations } from 'next-intl'
import { useTheme } from 'next-themes'
import { useRouter, usePathname } from '@/i18n/routing'
import SpotlightLayout from '@/components/SpotlightLayout'

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  // 2. Unwrap the Promise using React.use()
  // const { locale } = React.use(params)
  const locale = useLocale();

  
  const t = useTranslations('Portfolio')
  const { theme, setTheme } = useTheme()
  const router = useRouter()
  const pathname = usePathname()

  const [activeSection, setActiveSection] = useState('about')
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null)
  const [mounted, setMounted] = useState(false)
  // Prevent hydration mismatch for components that depend on themes
  useEffect(() => {
    setMounted(true)
  }, [])

  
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

  // Construct Localized Data Elements
  const EXPERIENCE = [
    {
      id: 'exp-1',
      duration: '2024 — PRESENT',
      role: t('exp1Role'),
      company: 'Upstatement',
      link: 'https://upstatement.com',
      description: t('exp1Desc'),
      tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GraphQL'],
    },
    {
      id: 'exp-2',
      duration: '2022 — 2024',
      role: t('exp2Role'),
      company: 'Studio Medium',
      link: 'https://studiomedium.com',
      description: t('exp2Desc'),
      tags: ['React', 'Gatsby', 'JavaScript', 'CSS Modules', 'Figma'],
    },

    {
      id: 'exp-3',
      duration: '2021 — 2023',
      role: t('exp2Role'),
      company: 'Studio Medium',
      link: 'https://studiomedium.com',
      description: t('exp2Desc'),
      tags: ['React', 'Gatsby', 'JavaScript', 'CSS Modules', 'Figma'],
    },

     {
      id: 'exp-4',
      duration: '2018 — 2020',
      role: t('exp2Role'),
      company: 'Studio Medium',
      link: 'https://studiomedium.com',
      description: t('exp2Desc'),
      tags: ['React', 'Gatsby', 'JavaScript', 'CSS Modules', 'Figma'],
    },
  ]

  const PROJECTS = [
    {
      id: 'proj-1',
      title: t('proj1Title'),
      link: 'https://github.com',
      image: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=300&auto=format&fit=crop&q=60',
      description: t('proj1Desc'),
      tags: ['Next.js', 'Express', 'Spotify API', 'Chart.js', 'Tailwind'],
    },
    {
      id: 'proj-2',
      title: t('proj2Title'),
      link: 'https://github.com',
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=300&auto=format&fit=crop&q=60',
      description: t('proj2Desc'),
      tags: ['VS Code Extension', 'JSON', 'TypeScript'],
    },
     {
      id: 'proj-3',
      title: t('proj1Title'),
      link: 'https://github.com',
      image: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=300&auto=format&fit=crop&q=60',
      description: t('proj1Desc'),
      tags: ['Next.js', 'Express', 'Spotify API', 'Chart.js', 'Tailwind'],
    },
    {
      id: 'proj-4',
      title: t('proj2Title'),
      link: 'https://github.com',
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=300&auto=format&fit=crop&q=60',
      description: t('proj2Desc'),
      tags: ['VS Code Extension', 'JSON', 'TypeScript'],
    },
     {
      id: 'proj-5',
      title: t('proj1Title'),
      link: 'https://github.com',
      image: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=300&auto=format&fit=crop&q=60',
      description: t('proj1Desc'),
      tags: ['Next.js', 'Express', 'Spotify API', 'Chart.js', 'Tailwind'],
    },
    {
      id: 'proj-6',
      title: t('proj2Title'),
      link: 'https://github.com',
      image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=300&auto=format&fit=crop&q=60',
      description: t('proj2Desc'),
      tags: ['VS Code Extension', 'JSON', 'TypeScript'],
    },
  ]

  return (
    <SpotlightLayout>
      {/* Configuration Controller Panel */}
      <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-slate-100/90 dark:bg-slate-800/90 backdrop-blur px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 shadow-md">
        <select 
          value={locale} // Change params.locale to locale
          onChange={(e) => handleLanguageChange(e.target.value)}
          className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-300 outline-none cursor-pointer"
        >
          <option value="en" className="bg-slate-50 dark:bg-slate-900">EN</option>
          <option value="fr" className="bg-slate-50 dark:bg-slate-900">FR</option>
          <option value="es" className="bg-slate-50 dark:bg-slate-900">ES</option>
          <option value="de" className="bg-slate-50 dark:bg-slate-900">DE</option>
          <option value="hi" className="bg-slate-50 dark:bg-slate-900">HI</option>
          <option value="zh" className="bg-slate-50 dark:bg-slate-900">ZH</option>
          <option value="ar" className="bg-slate-50 dark:bg-slate-900">AR</option>
        </select>

        <div className="h-4 w-px bg-slate-300 dark:bg-slate-600" />

        {/* Theme Toggle Button */}
        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} 
          className="text-slate-700 dark:text-slate-300 hover:text-teal-500 focus:outline-none p-1 transition-colors min-h-[24px] min-w-[24px] flex items-center justify-center" 
          aria-label="Toggle theme"
        >
          {/* Prevent hydration mismatches by showing a placeholder icon until client-side mount is complete */}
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
                <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 transition-colors" aria-label="GitHub">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.17 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.167 22 16.418 22 12c0-5.523-4.477-10-10-10z\"/></svg>
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 transition-colors" aria-label="LinkedIn">
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24"><path fillRule="evenodd" clipRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z\"/></svg>
                </a>
              </li>
            </ul>
          </header>

          <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
            
            <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="About">
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-50/75 dark:bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-0 lg:w-auto lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200 lg:sr-only">{t('about')}</h2>
              </div>
              <div className="space-y-4 leading-relaxed text-slate-600 dark:text-slate-400 text-sm md:text-base">
                <p>{t('aboutP1')}</p>
                <p>{t('aboutP2')}</p>
              </div>
            </section>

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
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12">
                <a 
                  href="/resume.pdf" 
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
                        <a 
                          href={proj.link} 
                          target="_blank" 
                          rel="noreferrer" 
                          className="inline-flex items-baseline font-medium leading-tight text-slate-900 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-300 group/link text-base"
                        >
                          <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 lg:block" />
                          <span>
                            {proj.title}
                            <svg className="inline-block h-3.5 w-3.5 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 ml-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                              <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
                            </svg>
                          </span>
                        </a>
                      </h3>
                      <p className="mt-2 text-sm leading-normal text-slate-600 dark:text-slate-400">
                        {proj.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-12">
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
              </div>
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

// import { useEffect, useState } from 'react'
// import SpotlightLayout from '@/components/SpotlightLayout'

// type Lang = 'en' | 'fr' | 'es' | 'de' | 'hi' | 'zh' | 'ar'

// const DICTIONARY: Record<Lang, Record<string, string>> = {
//   en: {
//     title: "Your Name",
//     role: "Senior Frontend Engineer",
//     tagline: "I build accessible, pixel-perfect digital experiences for the web.",
//     about: "About",
//     experience: "Experience",
//     projects: "Projects",
//     aboutP1: "Back in 2012, I decided to try editing custom Tumblr themes and tumbled headfirst into the world of web design and programming. Today, I build software for agencies, start-ups, and established enterprises.",
//     aboutP2: "My focus is building accessible, inclusive products and experiences. I enjoy bridging the gap between design and engineering—integrating clean aesthetics with robust technical foundations.",
//     viewResume: "View Full Résumé",
//     viewArchive: "View Full Project Archive",
//     footerCredit: "Built with Next.js and Tailwind CSS. Inspired by Brittany Chiang.",
//     exp1Role: "Senior Frontend Engineer",
//     exp1Desc: "Lead development and architecture of technical solutions. Deliver production-ready code for a diverse array of client projects.",
//     exp2Role: "Frontend Engineer",
//     exp2Desc: "Designed and built interactive web experiences. Worked closely with clients to scale platforms and optimize for performance.",
//     proj1Title: "Spotify Profile Analyzer",
//     proj1Desc: "A web app for visualizing personalized Spotify data. View top tracks, artists, and audio features compiled in reactive graphs.",
//     proj2Title: "Minimalist VS Code Theme",
//     proj2Desc: "A deep blue workspace theme customized for minimal distractions. Optimized for accessibility and clean color-coded syntax."
//   },
//   fr: {
//     title: "Votre Nom",
//     role: "Ingénieur Frontend Senior",
//     tagline: "Je conçois des expériences numériques accessibles et soignées pour le web.",
//     about: "À propos",
//     experience: "Expérience",
//     projects: "Projets",
//     aboutP1: "En 2012, j'ai commencé à modifier des thèmes Tumblr personnalisés et je me suis passionné pour le web design. Aujourd'hui, je développe des logiciels pour des agences, des start-ups et de grandes entreprises.",
//     aboutP2: "Mon objectif principal est de concevoir des produits et des expériences numériques accessibles et inclusifs. J'aime lier design et ingénierie.",
//     viewResume: "Voir le CV Complet",
//     viewArchive: "Voir l'Archive des Projets",
//     footerCredit: "Conçu avec Next.js et Tailwind CSS. Inspiré par Brittany Chiang.",
//     exp1Role: "Ingénieur Frontend Senior",
//     exp1Desc: "Diriger le développement et l'architecture de solutions techniques. Livrer du code de production de haute qualité.",
//     exp2Role: "Ingénieur Frontend",
//     exp2Desc: "Conception et création d'expériences web interactives. Optimisation de plateformes pour une vitesse de chargement accrue.",
//     proj1Title: "Analyseur de Profil Spotify",
//     proj1Desc: "Une application web pour visualiser les données Spotify via des graphiques interactifs.",
//     proj2Title: "Thème VS Code Minimaliste",
//     proj2Desc: "Un thème bleu profond configuré pour minimiser les distractions visuelles au quotidien."
//   },
//   es: {
//     title: "Su Nombre",
//     role: "Ingeniero Frontend Senior",
//     tagline: "Construyo experiencias digitales accesibles y perfectas para la web.",
//     about: "Sobre mí",
//     experience: "Experiencia",
//     projects: "Proyectos",
//     aboutP1: "En 2012 comencé a editar temas de Tumblr y me sumergí en el desarrollo web. Hoy en día, tengo el privilegio de crear software para agencias, empresas emergentes y corporaciones.",
//     aboutP2: "Mi enfoque actual es construir productos accesibles e inclusivos. Disfruto uniendo la brecha entre el diseño y la ingeniería de software.",
//     viewResume: "Ver Currículum Completo",
//     viewArchive: "Ver Archivo de Proyectos",
//     footerCredit: "Construido con Next.js y Tailwind CSS. Inspirado en Brittany Chiang.",
//     exp1Role: "Ingeniero Frontend Senior",
//     exp1Desc: "Liderar el desarrollo y la arquitectura de soluciones técnicas. Entrega de código de producción de alta calidad.",
//     exp2Role: "Ingeniero Frontend",
//     exp2Desc: "Diseño y desarrollo de experiencias web interactivas. Optimización de aplicaciones para mejorar la velocidad.",
//     proj1Title: "Analizador de Spotify",
//     proj1Desc: "Una aplicación web para visualizar datos personalizados de Spotify mediante gráficos reactivos.",
//     proj2Title: "Tema VS Code Minimalista",
//     proj2Desc: "Un tema azul profundo diseñado para reducir las distracciones visuales en el editor."
//   },
//   de: {
//     title: "Ihr Name",
//     role: "Senior Frontend-Entwickler",
//     tagline: "Ich erstelle barrierefreie und pixelgenaue digitale Erlebnisse für das Web.",
//     about: "Über mich",
//     experience: "Erfahrung",
//     projects: "Projekte",
//     aboutP1: "Im Jahr 2012 begann ich mit dem Bearbeiten von Tumblr-Themes und verfiel schnell der Webentwicklung. Heute entwickle ich Software für Agenturen und Unternehmen.",
//     aboutP2: "Mein Fokus liegt auf barrierefreien Produkten. Ich schließe die Lücke zwischen Design und sauberer Softwareentwicklung.",
//     viewResume: "Vollständigen Lebenslauf ansehen",
//     viewArchive: "Projektarchiv ansehen",
//     footerCredit: "Erstellt mit Next.js und Tailwind CSS. Inspiriert von Brittany Chiang.",
//     exp1Role: "Senior Frontend-Entwickler",
//     exp1Desc: "Leitung der Entwicklung und Architektur technischer Lösungen. Bereitstellung von hochwertigem Produktionscode.",
//     exp2Role: "Frontend-Entwickler",
//     exp2Desc: "Konzeption und Erstellung interaktiver Weberlebnisse. Optimierung von Anwendungen für maximale Ladegeschwindigkeit.",
//     proj1Title: "Spotify-Profilanalyse",
//     proj1Desc: "Eine Web-App zur Visualisierung personalisierter Spotify-Daten mit interaktiven Diagrammen.",
//     proj2Title: "Minimalistisches VS Code Theme",
//     proj2Desc: "Ein tiefblaues Workspace-Theme, optimiert für ablenkungsfreies Arbeiten im Editor."
//   },
//   hi: {
//     title: "आपका नाम",
//     role: "वरिष्ठ फ्रंटएंड इंजीनियर",
//     tagline: "मैं वेब के लिए सुलभ और सटीक डिजिटल अनुभव बनाता हूँ।",
//     about: "परिचय",
//     experience: "अनुभव",
//     projects: "परियोजनाएं",
//     aboutP1: "2012 में, मैंने कस्टम टम्बलर थीम को संपादित करने का प्रयास किया और वेब डिज़ाइन में कदम रखा। आज, मुझे विभिन्न विज्ञापन एजेंसियों और स्टार्ट-अप्स के लिए सॉफ़्टवेयर बनाने का सौभाग्य प्राप्त है।",
//     aboutP2: "इन दिनों मेरा मुख्य ध्यान सुलभ और समावेशी उत्पादों के निर्माण पर है। मैं डिज़ाइन और इंजीनियरिंग के बीच के अंतर को कम करने का आनंद लेता हूँ।",
//     viewResume: "पूर्ण बायोडाटा देखें",
//     viewArchive: "परियोजना संग्रह देखें",
//     footerCredit: "Next.js और Tailwind CSS द्वारा निर्मित। ब्रिटनी च्यांग से प्रेरित डिज़ाइन।",
//     exp1Role: "वरिष्ठ फ्रंटएंड इंजीनियर",
//     exp1Desc: "तकनीकी समाधानों के विकास और वास्तुकला का नेतृत्व करना। उच्च गुणवत्ता वाले कोड वितरित करना।",
//     exp2Role: "फ्रंटएंड इंजीनियर",
//     exp2Desc: "इंटरैक्टिव वेब अनुभव डिज़ाइन करना। प्रदर्शन और गति को अनुकूलित करने के लिए ग्राहकों के साथ काम करना।",
//     proj1Title: "स्पॉटिफ़ाई प्रोफाइल विश्लेषक",
//     proj1Desc: "व्यक्तिगत स्पॉटिफ़ाई डेटा को विज़ुअलाइज़ करने के लिए एक वेब ऐप।",
//     proj2Title: "न्यूनतम वीएस कोड थीम",
//     proj2Desc: "ध्यान भटकाने से बचने के लिए अनुकूलित एक न्यूनतम डार्क ब्लू वीएस कोड थीम।"
//   },
//   zh: {
//     title: "您的名字",
//     role: "资深前端工程师",
//     tagline: "我致力于构建无障碍且追求极致的网页数字化体验。",
//     about: "关于我",
//     experience: "工作经历",
//     projects: "个人项目",
//     aboutP1: "2012年，我尝试修改Tumblr主题，从此便一脚踏入了网页代码的世界。如今，我有幸为广告公司、创业公司以及成熟企业构建应用软件。",
//     aboutP2: "目前，我的主要工作重心在于构建具有包容性的无障碍产品。我热衷于消除设计与工程开发之间的隔阂。",
//     viewResume: "查看完整简历",
//     viewArchive: "查看完整项目归档",
//     footerCredit: "基于 Next.js 与 Tailwind CSS 构建。设计灵感源于 Brittany Chiang。",
//     exp1Role: "资深前端工程师",
//     exp1Desc: "主导技术方案的开发与架构。为多样化的客户项目交付高质量生产环境代码。",
//     exp2Role: "前端工程师",
//     exp2Desc: "设计并构建交互式网页体验。与客户紧密配合以优化应用加载速度。",
//     proj1Title: "Spotify数据分析器",
//     proj1Desc: "用于可视化展示个人 Spotify 音乐数据的网页应用。",
//     proj2Title: "极简 VS Code 主题",
//     proj2Desc: "专为减少视觉干扰而定制的深蓝色极简 VS Code 工作区主题。"
//   },
//   ar: {
//     title: "اسمك الكريم",
//     role: "مهندس واجهات أمامية محترف",
//     tagline: "أقوم ببناء تجارب رقمية سهلة الاستخدام ودقيقة لمواقع الويب.",
//     about: "من أنا",
//     experience: "الخبرة المهنيه",
//     projects: "المشاريع",
//     aboutP1: "في عام 2012، قررت تجربة تعديل قوالب تمبلر المخصصة وبدأت رحلتي في البرمجة وتصميم الويب. اليوم، أحظى بفرصة تطوير البرمجيات للشركات الناشئة والمؤسسات الكبرى.",
//     aboutP2: "ينصب تركيزي الرئيسي هذه الأيام على تصميم منتجات رقمية شاملة وسهلة الوصول للجميع. أستمتع بردم الفجوة بين التصميم والهندسة.",
//     viewResume: "عرض السيرة الذاتية الكاملة",
//     viewArchive: "عرض أرشيف المشاريع الكامل",
//     footerCredit: "تم التطوير باستخدام Next.js و Tailwind CSS. التصميم مستوحى من بريتاني شيانغ.",
//     exp1Role: "مهندس واجهات أمامية محترف",
//     exp1Desc: "قيادة التطوير وبنية الحلول التقنية. تقديم برمجيات عالية الجودة لمشاريع عملاء متنوعة.",
//     exp2Role: "مهندس واجهات أمامية",
//     exp2Desc: "تطوير وبناء تجارب ويب تفاعلية. العمل عن كثب مع العملاء لتحسين سرعة التطبيقات.",
//     proj1Title: "محلل حساب سبوتيفاي",
//     proj1Desc: "تطبيق ويب لتحليل البيانات الشخصية لحساب سبوتيفاي وعرضها عبر رسوم بيانية تفاعلية.",
//     proj2Title: "سمة هادئة لمحرر الكود",
//     proj2Desc: "سمة هادئة باللون الأزرق الداكن لمحرر التعليمات البرمجية لتقليل التشتت البصري."
//   }
// }

// export default function Home() {
//   const [activeSection, setActiveSection] = useState('about')
//   const [hoveredCardId, setHoveredCardId] = useState<string | null>(null)
//   const [lang, setLang] = useState<Lang>('en')
//   const [theme, setTheme] = useState<'light' | 'dark'>('dark')

//   // Theme Initializer and Synchronization (respects user settings & localStorage)
//   useEffect(() => {
//     const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null
//     const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
//     const activeTheme = savedTheme || (prefersDark ? 'dark' : 'light')
    
//     setTheme(activeTheme)
//     if (activeTheme === 'dark') {
//       document.documentElement.classList.remove('light')
//     } else {
//       document.documentElement.classList.add('light')
//     }
//   }, [])

//   const toggleTheme = () => {
//     const nextTheme = theme === 'dark' ? 'light' : 'dark'
//     setTheme(nextTheme)
//     localStorage.setItem('theme', nextTheme)
//     if (nextTheme === 'dark') {
//       document.documentElement.classList.remove('light')
//     } else {
//       document.documentElement.classList.add('light')
//     }
//   }

//   // ScrollSpy observer initialization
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

//   const t = DICTIONARY[lang]

//   const EXPERIENCE = [
//     {
//       id: 'exp-1',
//       duration: '2024 — PRESENT',
//       role: t.exp1Role,
//       company: 'Upstatement',
//       link: 'https://upstatement.com',
//       description: t.exp1Desc,
//       tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GraphQL'],
//     },
//     {
//       id: 'exp-2',
//       duration: '2022 — 2024',
//       role: t.exp2Role,
//       company: 'Studio Medium',
//       link: 'https://studiomedium.com',
//       description: t.exp2Desc,
//       tags: ['React', 'Gatsby', 'JavaScript', 'CSS Modules', 'Figma'],
//     },
//   ]

//   const PROJECTS = [
//     {
//       id: 'proj-1',
//       title: t.proj1Title,
//       link: 'https://github.com',
//       image: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=300&auto=format&fit=crop&q=60',
//       description: t.proj1Desc,
//       tags: ['Next.js', 'Express', 'Spotify API', 'Chart.js', 'Tailwind'],
//     },
//     {
//       id: 'proj-2',
//       title: t.proj2Title,
//       link: 'https://github.com',
//       image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=300&auto=format&fit=crop&q=60',
//       description: t.proj2Desc,
//       tags: ['VS Code Extension', 'JSON', 'TypeScript'],
//     },
//   ]

//   return (
//     <SpotlightLayout>
//       {/* Floating Preferences Controller Bar */}
//       <div className="fixed top-4 right-4 z-50 flex items-center gap-2 bg-slate-100/90 dark:bg-slate-800/90 backdrop-blur px-3 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 shadow-md">
//         <select 
//           value={lang}
//           onChange={(e) => setLang(e.target.value as Lang)}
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

//         <button 
//           onClick={toggleTheme} 
//           className="text-slate-700 dark:text-slate-300 hover:text-teal-500 focus:outline-none p-1 transition-colors" 
//           aria-label="Toggle theme"
//         >
//           {theme === 'dark' ? (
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
          
//           {/* LEFT COLUMN: Fixed Header & Navigation */}
//           <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
//             <div>
//               <h1 className="text-4xl font-bold tracking-tight text-slate-950 dark:text-slate-200 sm:text-5xl">
//                 <a href="/">{t.title}</a>
//               </h1>
//               <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-800 dark:text-slate-200 sm:text-xl">
//                 {t.role}
//               </h2>
//               <p className="mt-4 max-w-xs leading-normal text-slate-600 dark:text-slate-400 text-sm md:text-base">
//                 {t.tagline}
//               </p>

//               <nav className="nav hidden lg:block" aria-label="In-page navigation indicators">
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
//                             {t[id]}
//                           </span>
//                         </a>
//                       </li>
//                     )
//                   })}
//                 </ul>
//               </nav>
//             </div>

//             {/* Custom SVG Icons (to guarantee loading regardless of package version) */}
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
//               <li>
//                 <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 transition-colors" aria-label="Twitter">
//                   {/* <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24"><path d=\"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z\"/></svg> */}
//                 </a>
//               </li>
//               <li>
//                 <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-slate-200 transition-colors" aria-label="Instagram">
//                   {/* <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth=\"2\" viewBox="0 0 24 24\"><rect x=\"2\" y=\"2\" width=\"20\" height=\"20\" rx=\"5\" ry=\"5\"/><path d=\"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z\"/><line x1=\"17.5\" y1=\"6.5\" x2=\"17.51\" y2=\"6.5\"/></svg> */}
//                 </a>
//               </li>
//             </ul>
//           </header>

//           {/* RIGHT COLUMN: Interactive components and lists */}
//           <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
            
//             {/* ABOUT */}
//             <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="About">
//               <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-50/75 dark:bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-0 lg:w-auto lg:px-0 lg:py-0 lg:opacity-0">
//                 <h2 className="text-sm font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200 lg:sr-only">{t.about}</h2>
//               </div>
//               <div className="space-y-4 leading-relaxed text-slate-600 dark:text-slate-400 text-sm md:text-base">
//                 <p>{t.aboutP1}</p>
//                 <p>{t.aboutP2}</p>
//               </div>
//             </section>

//             {/* EXPERIENCE */}
//             <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Experience">
//               <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-50/75 dark:bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-0 lg:w-auto lg:px-0 lg:py-0 lg:opacity-0">
//                 <h2 className="text-sm font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200 lg:sr-only">{t.experience}</h2>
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
//                       <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
//                         {exp.tags.map((tag) => (
//                           <li key={tag}>
//                             <div className="flex items-center rounded-full bg-teal-400/10 dark:bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-800 dark:text-teal-300">
//                               {tag}
//                             </div>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* View Full Résumé Button (Links to local public folder PDF file) */}
//               <div className="mt-12">
//                 <a 
//                   href="/resume.pdf" 
//                   target="_blank" 
//                   rel="noreferrer"
//                   className="inline-flex items-center font-semibold text-slate-950 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-300 transition-colors duration-200 group text-sm md:text-base"
//                 >
//                   <span className="border-b border-transparent group-hover:border-teal-600 dark:group-hover:border-teal-300 transition-all">
//                     {t.viewResume}
//                   </span>
//                   <svg className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//                     <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
//                   </svg>
//                 </a>
//               </div>
//             </section>

//             {/* PROJECTS */}
//             <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Projects">
//               <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-50/75 dark:bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-0 lg:w-auto lg:px-0 lg:py-0 lg:opacity-0">
//                 <h2 className="text-sm font-bold uppercase tracking-widest text-slate-800 dark:text-slate-200 lg:sr-only">{t.projects}</h2>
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
//                       <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
//                         {proj.tags.map((tag) => (
//                           <li key={tag}>
//                             <div className="flex items-center rounded-full bg-teal-400/10 dark:bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-800 dark:text-teal-300">
//                               {tag}
//                             </div>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 ))}
//               </div>

//               {/* View Full Project Archive Link */}
//               <div className="mt-12">
//                 <a 
//                   href="/archive"
//                   className="inline-flex items-center font-semibold text-slate-950 dark:text-slate-200 hover:text-teal-600 dark:hover:text-teal-300 transition-colors duration-200 group text-sm md:text-base"
//                 >
//                   <span className="border-b border-transparent group-hover:border-teal-600 dark:group-hover:border-teal-300 transition-all">
//                     {t.viewArchive}
//                   </span>
//                   <svg className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
//                     <line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/>
//                   </svg>
//                 </a>
//               </div>
//             </section>

//             {/* FOOTER */}
//             <footer className="max-w-md pb-16 text-xs text-slate-500 sm:pb-0">
//               <p>{t.footerCredit}</p>
//             </footer>

//           </main>
//         </div>
//       </div>  
//     </SpotlightLayout>
//   )
// }


// 'use client'

// import { useEffect, useState } from 'react'
// // import { ArrowUpRight, Github, Linkedin, Twitter, Instagram } from 'lucide-react'
// import { ArrowUpRight} from 'lucide-react'
// import SpotlightLayout from '@/components/SpotlightLayout' // Adjust the import path if needed

// const NAV_ITEMS = [
//   { label: 'About', href: '#about' },
//   { label: 'Experience', href: '#experience' },
//   { label: 'Projects', href: '#projects' },
// ]

// const EXPERIENCE = [
//   {
//     id: 'exp-1',
//     duration: '2024 — PRESENT',
//     role: 'Senior Frontend Engineer',
//     company: 'Upstatement',
//     link: 'https://upstatement.com',
//     description: 'Lead development and architecture of technical solutions. Deliver high-quality production code for a diverse array of client projects. Collaborate with designers and project managers.',
//     tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'GraphQL'],
//   },
//   {
//     id: 'exp-2',
//     duration: '2022 — 2024',
//     role: 'Frontend Engineer',
//     company: 'Studio Medium',
//     link: 'https://studiomedium.com',
//     description: 'Designed and built interactive web experiences. Worked closely with clients to scale platforms and optimize client-side applications for peak visual fidelity and speed.',
//     tags: ['React', 'Gatsby', 'JavaScript', 'CSS Modules', 'Figma'],
//   },
// ]

// const PROJECTS = [
//   {
//     id: 'proj-1',
//     title: 'Spotify Profile Analyzer',
//     link: 'https://github.com',
//     image: 'https://images.unsplash.com/photo-1614149162883-504ce4d13909?w=300&auto=format&fit=crop&q=60',
//     description: 'A web app for visualizing personalized Spotify data. View top tracks, artists, and audio features compiled in reactive graphs.',
//     tags: ['Next.js', 'Express', 'Spotify API', 'Chart.js', 'Tailwind'],
//   },
//   {
//     id: 'proj-2',
//     title: 'Minimalist VS Code Theme',
//     link: 'https://github.com',
//     image: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=300&auto=format&fit=crop&q=60',
//     description: 'A deep blue workspace theme customized for minimal distractions. Optimized for accessibility and clean color-coded syntax.',
//     tags: ['VS Code Extension', 'JSON', 'TypeScript'],
//   },
// ]

// export default function Home() {
//   const [activeSection, setActiveSection] = useState('about')
//   const [hoveredCardId, setHoveredCardId] = useState<string | null>(null)

//   // ScrollSpy implementation to dynamically highlight left-side navigation based on active viewport section
//   useEffect(() => {
//     const sections = document.querySelectorAll('section[id]')
//     const observerOptions = {
//       root: null,
//       rootMargin: '-20% 0px -60% 0px', // Triggers when the section occupies the center of the viewport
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

//   return (
//     <SpotlightLayout>
//       <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-0">
//         <div className="lg:flex lg:justify-between lg:gap-4">
          
//           {/* LEFT COLUMN: Static Information and Navigation */}
//           <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-24">
//             <div>
//               <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
//                 <a href="/">Your Name</a>
//               </h1>
//               <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
//                 Senior Frontend Engineer
//               </h2>
//               <p className="mt-4 max-w-xs leading-normal text-slate-400">
//                 I build accessible, pixel-perfect digital experiences for the web.
//               </p>

//               {/* Navigation Menu */}
//               <nav className="nav hidden lg:block" aria-label="In-page jump links">
//                 <ul className="mt-16 w-max">
//                   {NAV_ITEMS.map((item) => {
//                     const isActive = activeSection === item.href.slice(1)
//                     return (
//                       <li key={item.href}>
//                         <a href={item.href} className="group flex items-center py-3">
//                           <span className={`mr-4 h-px transition-all duration-300 ${
//                             isActive 
//                               ? 'w-16 bg-slate-200' 
//                               : 'w-8 bg-slate-600 group-hover:w-16 group-hover:bg-slate-200'
//                           }`} />
//                           <span className={`text-xs font-bold uppercase tracking-widest transition-colors duration-300 ${
//                             isActive 
//                               ? 'text-slate-200' 
//                               : 'text-slate-500 group-hover:text-slate-200'
//                           }`}>
//                             {item.label}
//                           </span>
//                         </a>
//                       </li>
//                     )
//                   })}
//                 </ul>
//               </nav>
//             </div>

//             {/* Social Icons Footer */}
//             <ul className="ml-1 mt-8 flex items-center gap-5" aria-label="Social media links">
//               <li>
//                 <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-200" aria-label="GitHub">
//                   {/* <Github className="h-6 w-6" /> */}
//                 </a>
//               </li>
//               <li>
//                 <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-200" aria-label="LinkedIn">
//                   {/* <Linkedin className="h-6 w-6" /> */}
//                 </a>
//               </li>
//               <li>
//                 <a href="https://twitter.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-200" aria-label="Twitter">
//                   {/* <Twitter className="h-6 w-6" /> */}
//                 </a>
//               </li>
//               <li>
//                 <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-slate-200" aria-label="Instagram">
//                   {/* <Instagram className="h-6 w-6" /> */}
//                 </a>
//               </li>
//             </ul>
//           </header>

//           {/* RIGHT COLUMN: Scrolling Content */}
//           <main id="content" className="pt-24 lg:w-1/2 lg:py-24">
            
//             {/* ABOUT SECTION */}
//             <section id="about" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="About me">
//               <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-0 lg:w-auto lg:px-0 lg:py-0 lg:opacity-0">
//                 <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">About</h2>
//               </div>
//               <div className="space-y-4 leading-relaxed text-slate-400 text-sm md:text-base">
//                 <p>
//                   Back in 2012, I decided to try my hand at editing custom Tumblr themes and tumbled headfirst into the rabbit hole of coding and web design. Fast-forward to today, and I’ve had the privilege of building software for advertising agencies, start-ups, and established enterprises.
//                 </p>
//                 <p>
//                   My main focus these days is building accessible, inclusive products and digital experiences. I enjoy bridging the gap between design and engineering—integrating clean visual aesthetics with robust technical foundations.
//                 </p>
//               </div>
//             </section>

//             {/* EXPERIENCE SECTION */}
//             <section id="experience" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Work experience">
//               <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-0 lg:w-auto lg:px-0 lg:py-0 lg:opacity-0">
//                 <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">Experience</h2>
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
//                     {/* Hover background highlight */}
//                     <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                    
//                     <header className="z-10 sm:col-span-2 text-xs font-semibold uppercase tracking-wide text-slate-500" aria-label={exp.duration}>
//                       {exp.duration}
//                     </header>
//                     <div className="z-10 sm:col-span-6">
//                       <h3 className="font-medium leading-snug text-slate-200">
//                         <a 
//                           href={exp.link} 
//                           target="_blank" 
//                           rel="noreferrer" 
//                           className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
//                         >
//                           {/* Stretch link to make the entire card container clickable */}
//                           <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 lg:block" />
//                           <span>
//                             {exp.role} · <span className="inline-block">{exp.company}<ArrowUpRight className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 ml-1" /></span>
//                           </span>
//                         </a>
//                       </h3>
//                       <p className="mt-2 text-sm leading-normal text-slate-400">
//                         {exp.description}
//                       </p>
//                       <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
//                         {exp.tags.map((tag) => (
//                           <li key={tag}>
//                             <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
//                               {tag}
//                             </div>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </section>

//             {/* PROJECTS SECTION */}
//             <section id="projects" className="mb-16 scroll-mt-16 md:mb-24 lg:mb-36 lg:scroll-mt-24" aria-label="Selected projects">
//               <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-0 lg:w-auto lg:px-0 lg:py-0 lg:opacity-0">
//                 <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">Projects</h2>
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
//                     {/* Hover background highlight */}
//                     <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
                    
//                     <div className="z-10 sm:col-span-2">
//                       <img 
//                         src={proj.image} 
//                         alt={`${proj.title} thumbnail`} 
//                         className="rounded border-2 border-slate-200/10 transition group-hover:border-slate-200/30 sm:order-1 sm:col-span-2 sm:translate-y-1 w-full max-h-24 object-cover" 
//                       />
//                     </div>
//                     <div className="z-10 sm:col-span-6">
//                       <h3 className="font-medium leading-snug text-slate-200">
//                         <a 
//                           href={proj.link} 
//                           target="_blank" 
//                           rel="noreferrer" 
//                           className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
//                         >
//                           <span className="absolute -inset-x-4 -inset-y-4 hidden rounded md:-inset-x-6 lg:block" />
//                           <span>
//                             {proj.title}<ArrowUpRight className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 ml-1" />
//                           </span>
//                         </a>
//                       </h3>
//                       <p className="mt-2 text-sm leading-normal text-slate-400">
//                         {proj.description}
//                       </p>
//                       <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
//                         {proj.tags.map((tag) => (
//                           <li key={tag}>
//                             <div className="flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium leading-5 text-teal-300">
//                               {tag}
//                             </div>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </section>

//             {/* FOOTER */}
//             <footer className="max-w-md pb-16 text-xs text-slate-500 sm:pb-0">
//               <p>
//                 Built with{' '}
//                 <a href="https://nextjs.org" className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300">Next.js</a>{' '}
//                 and{' '}
//                 <a href="https://tailwindcss.com" className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300">Tailwind CSS</a>. 
//                 Design inspired by{' '}
//                 <a href="https://brittanychiang.com" className="font-medium text-slate-400 hover:text-teal-300 focus-visible:text-teal-300">Brittany Chiang</a>.
//               </p>
//             </footer>

//           </main>
//         </div>
//       </div>
//     </SpotlightLayout>
//   )
// }