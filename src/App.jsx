import { useCallback, useEffect, useRef, useState } from 'react'
import { animate, stagger } from 'animejs'
import { AboutSection } from './components/AboutSection'
import { ActionModal } from './components/ActionModal'
import { BackgroundDecor } from './components/BackgroundDecor'
import { DownloadSection } from './components/DownloadSection'
import { FeaturesSection } from './components/FeaturesSection'
import { Footer } from './components/Footer'
import { HeroSection } from './components/HeroSection'
import { HowToUseSection } from './components/HowToUseSection'
import { Navbar } from './components/Navbar'
import { ScrollDownPill } from './components/ScrollDownPill'

const MODALS = {
  veracrypt: {
    badge: 'Engine Status',
    title: 'VeraCrypt Ready',
    description:
      'VeraCrypt encryption engine is initialized locally with AES-256 volume support and PIN-locked container mounting.',
  },
  admin: {
    badge: 'Elevation',
    title: 'Relaunch as Administrator',
    description:
      'Administrator privileges allow full hardware-level USB volume access, Defender policy scans, and raw VeraCrypt container mounting.',
  },
  scanner: {
    badge: 'Windows Defender',
    title: 'Real-Time Virus Scanner',
    description:
      'Uses native Microsoft Defender (MpCmdRun.exe) signatures to scan every attached USB drive before opening files or unlocking containers.',
  },
}

function App() {
  const containerRef = useRef(null)
  const [activeNav, setActiveNav] = useState('home')
  const [activeModal, setActiveModal] = useState(null)
  const [isScanning, setIsScanning] = useState(false)
  const [toastMessage, setToastMessage] = useState(null)

  useEffect(() => {
    const staggerTargets = containerRef.current?.querySelectorAll('.hero-stagger')
    if (!staggerTargets?.length) return

    const intro = animate(staggerTargets, {
      opacity: [0, 1],
      translateY: [10, 0],
      delay: stagger(40),
      duration: 360,
      ease: 'outQuad',
    })

    return () => intro.revert()
  }, [])

  useEffect(() => {
    const sectionIds = ['home', 'features', 'download', 'how-to-use', 'about']
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible?.target?.id) {
          setActiveNav(
            visible.target.id === 'download' ? 'workspace' : visible.target.id,
          )
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 },
    )

    sectionIds.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!toastMessage) return
    const timer = setTimeout(() => setToastMessage(null), 3200)
    return () => clearTimeout(timer)
  }, [toastMessage])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveModal(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const scrollToSection = useCallback((targetId) => {
    if (targetId === 'home') {
      setActiveNav('home')
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    const el = document.getElementById(targetId)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 20
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  }, [])

  const handleNavSelect = useCallback(
    (id) => {
      if (id === 'workspace') {
        setActiveNav('workspace')
        scrollToSection('download')
        return
      }
      setActiveNav(id)
      scrollToSection(id)
    },
    [scrollToSection],
  )

  const handleActionClick = useCallback(
    (action) => {
      if (action === 'scan-drives') {
        if (isScanning) return
        setIsScanning(true)
        setToastMessage(
          'Scanning USB bus for removable drives via Windows Defender...',
        )
        setTimeout(() => {
          setIsScanning(false)
          setToastMessage(
            'Drive check complete — plug in a USB pendrive to start scan.',
          )
        }, 1600)
        return
      }
      setActiveModal(MODALS[action] ?? null)
    },
    [isScanning],
  )

  const handleOpenWorkspace = useCallback(
    () => scrollToSection('download'),
    [scrollToSection],
  )
  const handleHowItWorks = useCallback(
    () => scrollToSection('how-to-use'),
    [scrollToSection],
  )
  const handleScrollDown = useCallback(
    () => scrollToSection('features'),
    [scrollToSection],
  )
  const handleBackToTop = useCallback(
    () => scrollToSection('home'),
    [scrollToSection],
  )
  const handleDownloadStarted = useCallback(
    () => setToastMessage('Downloading usb-guard.exe (6.29 MB)...'),
    [],
  )

  return (
    <div ref={containerRef} className="relative min-h-screen overflow-x-hidden bg-[#0b100f]">
      <BackgroundDecor />

      {/* Page 1: First Screen Viewport Frame */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-[1260px] flex-col justify-center px-3 py-3 sm:px-6 sm:py-4 lg:px-8">
        <div className="flex w-full flex-col gap-2.5">
          <Navbar
            activeNav={activeNav}
            onNavSelect={handleNavSelect}
            onActionClick={handleActionClick}
            isScanning={isScanning}
          />

          <main>
            <HeroSection
              onOpenWorkspace={handleOpenWorkspace}
              onHowItWorks={handleHowItWorks}
            />
          </main>

          <ScrollDownPill onClick={handleScrollDown} />
        </div>
      </div>

      {/* Pages 2, Middle (.exe Download), 3 (How to Use), and 4 (AAA isolutions) */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1260px] flex-col gap-8 px-3 pb-6 sm:px-6 lg:px-8">
        <FeaturesSection onJumpToSection={scrollToSection} />
        <DownloadSection onDownloadStarted={handleDownloadStarted} />
        <HowToUseSection />
        <AboutSection />
      </div>

      {/* Last Page Footer */}
      <Footer onNavSelect={handleNavSelect} onBackToTop={handleBackToTop} />

      {/* Subtle Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed right-5 bottom-5 z-40 rounded-xl border border-[#eab983]/35 bg-[#151e1c] px-4 py-2.5 text-[12.5px] font-medium text-[#f3efe7] shadow-[0_12px_30px_rgba(0,0,0,0.5)]"
        >
          {toastMessage}
        </div>
      )}

      <ActionModal modal={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  )
}

export default App
