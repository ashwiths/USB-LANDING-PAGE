import { useEffect, useRef, useState } from 'react'
import { animate, stagger } from 'animejs'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { ActionModal } from './components/ActionModal'
import { BackgroundDecor } from './components/BackgroundDecor'
import { HeroSection } from './components/HeroSection'
import { Navbar } from './components/Navbar'
import { ScrollDownPill } from './components/ScrollDownPill'

gsap.registerPlugin(ScrollTrigger)

const MODALS = {
  'how-it-works': {
    badge: 'Workflow',
    title: 'How USB Guard Protects Every Drive',
    description:
      'Every removable pendrive passes through an automated local security handshake before sensitive vaults become accessible.',
    items: [
      {
        title: 'Plug-In Permission Prompt',
        detail: 'Detects newly attached USB mass storage and requests scan approval.',
      },
      {
        title: 'Windows Defender Deep Check',
        detail: 'Runs MpCmdRun locally and alerts immediately if malware is found.',
      },
      {
        title: 'PIN-Protected VeraCrypt Unlock',
        detail: 'Mounts your AES-256 encrypted container 100% offline with zero cloud.',
      },
    ],
  },
  workspace: {
    badge: 'USB Workspace',
    title: 'USB Drives & VeraCrypt Vault Manager',
    description:
      'First landing view is active. The interactive USB Workspace & Vault Manager section sits right below once we build page two.',
    items: [
      {
        title: 'Live Drive Monitor',
        detail: 'Inspect mounted pendrives, drive letters, and scan history.',
      },
      {
        title: 'VeraCrypt Container Controls',
        detail: 'Create, mount, and dismount AES-256 encrypted vaults safely.',
      },
    ],
  },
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
      'Uses native Microsoft Defender signatures to scan every attached USB drive before opening files or unlocking containers.',
  },
}

function App() {
  const containerRef = useRef(null)
  const [activeNav, setActiveNav] = useState('home')
  const [activeModal, setActiveModal] = useState(null)
  const [isScanning, setIsScanning] = useState(false)
  const [toastMessage, setToastMessage] = useState(null)

  useEffect(() => {
    const lenis = new Lenis()
    lenis.on('scroll', ScrollTrigger.update)

    const updateLenis = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(updateLenis)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(updateLenis)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    const navTarget = containerRef.current?.querySelector('.nav-reveal')
    const staggerTargets = containerRef.current?.querySelectorAll('.hero-stagger')
    const artworkTarget = containerRef.current?.querySelector('.hero-artwork-reveal')

    const anims = []

    if (navTarget) {
      anims.push(
        animate(navTarget, {
          opacity: [0, 1],
          translateY: [-8, 0],
          duration: 420,
          ease: 'outExpo',
        }),
      )
    }

    if (staggerTargets?.length) {
      anims.push(
        animate(staggerTargets, {
          opacity: [0, 1],
          translateY: [14, 0],
          delay: stagger(55, { start: 80 }),
          duration: 500,
          ease: 'outExpo',
        }),
      )
    }

    if (artworkTarget) {
      anims.push(
        animate(artworkTarget, {
          opacity: [0, 1],
          scale: [0.985, 1],
          duration: 560,
          delay: 120,
          ease: 'outExpo',
        }),
      )
    }

    return () => {
      anims.forEach((a) => a.revert())
    }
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

  const handleNavSelect = (id) => {
    setActiveNav(id)
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    if (id === 'how-to-use') {
      setActiveModal(MODALS['how-it-works'])
      return
    }
    if (id === 'workspace') {
      setActiveModal(MODALS.workspace)
      return
    }
    setToastMessage(`"${id.charAt(0).toUpperCase() + id.slice(1)}" section can be added next — currently viewing the first page.`)
  }

  const handleActionClick = (action) => {
    if (action === 'scan-drives') {
      if (isScanning) return
      setIsScanning(true)
      setToastMessage('Scanning USB bus for removable drives via Windows Defender...')
      setTimeout(() => {
        setIsScanning(false)
        setToastMessage('Drive check complete — plug in a USB pendrive to start scan.')
      }, 1600)
      return
    }
    setActiveModal(MODALS[action] ?? null)
  }

  return (
    <div
      ref={containerRef}
      className="usb-page-bg relative flex min-h-screen flex-col justify-center overflow-x-hidden px-3 py-3 sm:px-6 sm:py-4 lg:px-8"
    >
      <BackgroundDecor />

      {/* Main Viewport-Framed First Page Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1260px] flex-col gap-3">
        <Navbar
          activeNav={activeNav}
          onNavSelect={handleNavSelect}
          onActionClick={handleActionClick}
          isScanning={isScanning}
        />

        <main>
          <HeroSection
            onOpenWorkspace={() => setActiveModal(MODALS.workspace)}
            onHowItWorks={() => setActiveModal(MODALS['how-it-works'])}
          />
        </main>

        <ScrollDownPill onClick={() => setActiveModal(MODALS.workspace)} />
      </div>

      {/* Subtle Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed right-5 bottom-5 z-40 rounded-xl border border-[#eab983]/35 bg-[#151e1c]/95 px-4 py-2.5 text-[12.5px] font-medium text-[#f3efe7] shadow-[0_12px_30px_rgba(0,0,0,0.5)] backdrop-blur-md"
        >
          {toastMessage}
        </div>
      )}

      <ActionModal modal={activeModal} onClose={() => setActiveModal(null)} />
    </div>
  )
}

export default App
