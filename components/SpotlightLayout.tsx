
'use client'

import { useEffect, useRef, useState } from 'react' // <-- Import useState
import { useTheme } from 'next-themes'

export default function SpotlightLayout({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null)
  const { resolvedTheme } = useTheme()
  
  // 1. Add mounted state to this component
  const [mounted, setMounted] = useState(false)

  // 2. Set mounted to true only on the client
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      containerRef.current.style.setProperty('--mouse-x', `${e.clientX}px`)
      containerRef.current.style.setProperty('--mouse-y', `${e.clientY}px`)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const isDark = resolvedTheme === 'dark'
  const gradientColor = isDark
    ? 'rgba(29, 78, 216, 0.19)' 
    : 'rgba(15, 23, 42, 0.08)'

  return (
    <div className="relative min-h-screen bg-slate-50 text-slate-600 dark:bg-slate-900 dark:text-slate-400 selection:bg-teal-300 selection:text-teal-900 transition-colors duration-300 font-sans antialiased">
      <div 
        ref={containerRef}
        className="pointer-events-none fixed inset-0 z-30 transition duration-300" 
        // 3. Conditionally apply the style only after mount
        style={
          mounted ? {
            background: `radial-gradient(600px at var(--mouse-x, 0px) var(--mouse-y, 0px), ${gradientColor}, transparent 80%)`
          } : {}
        }
      />
      {children}
    </div>
  )
}


// 'use client'

// import { useEffect, useRef } from 'react'
// import { useTheme } from 'next-themes'

// export default function SpotlightLayout({ children }: { children: React.ReactNode }) {
//   const containerRef = useRef<HTMLDivElement>(null)
//   const { resolvedTheme } = useTheme()

//   useEffect(() => {
//     const handleMouseMove = (e: MouseEvent) => {
//       if (!containerRef.current) return
//       containerRef.current.style.setProperty('--mouse-x', `${e.clientX}px`)
//       containerRef.current.style.setProperty('--mouse-y', `${e.clientY}px`)
//     }

//     window.addEventListener('mousemove', handleMouseMove)
//     return () => window.removeEventListener('mousemove', handleMouseMove)
//   }, [])

//  const isDark = resolvedTheme === 'dark'

// const gradientColor = isDark
//   ? 'rgba(45, 212, 191, 0.18)'
//   : 'rgba(15, 23, 42, 0.08)'


//   return (
//     <div className="relative min-h-screen bg-slate-50 text-slate-600 dark:bg-slate-900 dark:text-slate-400 selection:bg-teal-300 selection:text-teal-900 transition-colors duration-300 font-sans antialiased">
//       <div 
//         ref={containerRef}
//         className="pointer-events-none fixed inset-0 z-30 transition duration-300" 
//         style={{
//           background: `radial-gradient(600px at var(--mouse-x, 0px) var(--mouse-y, 0px), ${gradientColor}, transparent 80%)`
//         }}
//       />
//       {children}
//     </div>
//   )
// }

// 'use client'

// import { useEffect, useRef, useState } from 'react'

// export default function SpotlightLayout({ children }: { children: React.ReactNode }) {
//   const containerRef = useRef<HTMLDivElement>(null)
//   const [isDark, setIsDark] = useState(true)

//   useEffect(() => {
//     const handleMouseMove = (e: MouseEvent) => {
//       if (!containerRef.current) return
//       containerRef.current.style.setProperty('--mouse-x', `${e.clientX}px`)
//       containerRef.current.style.setProperty('--mouse-y', `${e.clientY}px`)
//     }

//     // Observe changes to the html class list to toggle gradient colors automatically
//     const observer = new MutationObserver(() => {
//       setIsDark(!document.documentElement.classList.contains('light'))
//     })

//     observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
//     setIsDark(!document.documentElement.classList.contains('light'))

//     window.addEventListener('mousemove', handleMouseMove)
//     return () => {
//       window.removeEventListener('mousemove', handleMouseMove)
//       observer.disconnect()
//     }
//   }, [])

//   // Bright glow for dark mode, very subtle dark shadow glow for light mode
//   const gradientColor = isDark
//     ? 'rgba(29, 78, 216, 0.15)' 
//     : 'rgba(15, 23, 42, 0.04)'

//   return (
//     <div 
//       ref={containerRef} 
//       className="relative min-h-screen bg-slate-50 text-slate-600 dark:bg-slate-900 dark:text-slate-400 selection:bg-teal-300 selection:text-teal-900 transition-colors duration-300 font-sans antialiased"
//     >
//       <div 
//         className="pointer-events-none fixed inset-0 z-30 transition duration-300" 
//         style={{
//           background: `radial-gradient(600px at var(--mouse-x, 0px) var(--mouse-y, 0px), ${gradientColor}, transparent 80%)`
//         }}
//       />
//       {children}
//     </div>
//   )
// }



// 'use client'

// import { useEffect, useRef } from 'react'

// export default function SpotlightLayout({ children }: { children: React.ReactNode }) {
//   const containerRef = useRef<HTMLDivElement>(null)

//   useEffect(() => {
//     const handleMouseMove = (e: MouseEvent) => {
//       if (!containerRef.current) return
//       // Set the CSS variables for the mouse position relative to the screen
//       containerRef.current.style.setProperty('--mouse-x', `${e.clientX}px`)
//       containerRef.current.style.setProperty('--mouse-y', `${e.clientY}px`)
//     }

//     window.addEventListener('mousemove', handleMouseMove)
//     return () => window.removeEventListener('mousemove', handleMouseMove)
//   }, [])

//   return (
//     <div 
//       ref={containerRef} 
//       className="relative min-h-screen bg-slate-900 text-slate-400 selection:bg-teal-300 selection:text-teal-900 font-sans antialiased"
//     >
//       {/* Radial gradient background following the mouse coordinates */}
//       <div className="pointer-events-none fixed inset-0 z-30 transition duration-300 bg-[radial-gradient(600px_at_var(--mouse-x,_0px)_var(--mouse-y,_0px),rgba(29,78,216,0.15),transparent_80%)]" />
//       {children}
//     </div>
//   )
// }