import { flushSync } from 'react-dom'
import { useState, useEffect } from 'react'
import SplitPortrait from '@/components/SplitPortrait'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import UIUXPage from './pages/UIUXpage'
import DeveloperPage from './pages/DeveloperPage'
import kunwarikaHome from './imports/project-images/kunwarika-home.png'
import kunwarikaHover from './imports/project-images/kunwarika-hover.png'
import noirHome from './imports/project-images/noir-home.png'
import noirHover from './imports/project-images/noir-hover.png'
import KunwarikaCaseStudy from './pages/KunwarikaCaseStudy'
import CreativeCompanion from './components/CreativeCompanion'

// ─── Tokens ──────────────────────────────────────────────────────────────────
const BG      = '#F4EFE8'
const INK     = '#141210'
const INK2    = '#7A736C'
const INK3    = '#A8A09A'
const SURFACE = '#EDE8E0'
const RULE    = '#D5CEC5'
const ACCENT  = '#C85A3F'
const serif   = 'Fraunces, Georgia, serif'
const sans    = 'Inter, system-ui, sans-serif'
const mono    = 'JetBrains Mono, monospace'

// ─── Pattern definitions ──────────────────────────────────────────────────────
const PLUS_GRID = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='28' height='28'%3E%3Cline x1='14' y1='7' x2='14' y2='21' stroke='%23C8BFB4' stroke-width='0.9'/%3E%3Cline x1='7' y1='14' x2='21' y2='14' stroke='%23C8BFB4' stroke-width='0.9'/%3E%3C/svg%3E")`

const DOT_GRID = `radial-gradient(circle, ${RULE} 1.3px, transparent 1.3px)`

const DIAG = `repeating-linear-gradient(-45deg, transparent, transparent 5px, ${RULE} 5px, ${RULE} 5.7px)`

// ─── Identity motif system ───────────────────────────────────────────────────
function OrangeLine({ w = 28 }: { w?: number }) {
  return (
    <div
      style={{
        width: w,
        height: 2,
        background: ACCENT,
        flexShrink: 0,
      }}
    />
  )
}

function Cross({
  size = 11,
  muted,
}: {
  size?: number
  muted?: boolean
}) {
  return (
    <span
      style={{
        fontFamily: mono,
        fontSize: size,
        lineHeight: 1,
        color: muted ? INK3 : ACCENT,
        userSelect: 'none',
        letterSpacing: 0,
      }}
    >
      ×
    </span>
  )
}

function CoordLabel({
  n,
  label,
  light,
}: {
  n: string
  label: string
  light?: boolean
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
      }}
    >
      <OrangeLine />

      <span
        style={{
          fontFamily: mono,
          fontSize: 10,
          letterSpacing: '0.18em',
          textTransform: 'uppercase',
          color: light ? INK3 : INK2,
          whiteSpace: 'nowrap',
        }}
      >
        {n}&thinsp;/&thinsp;{label}
      </span>
    </div>
  )
}

// ─── Projects ─────────────────────────────────────────────────────────────────

const PROJECTS = [
  {
    id: 'kunwarika',
    index: '01',
    name: 'Kunwarika',
    tagline:
      'A digital heritage experience celebrating the timeless elegance of Rajputi Poshak.',
    sub: 'UI/UX Design · Branding · E-Commerce',
    role: 'UI/UX Designer',
    year: '2025',
    tools: 'Figma · FigJam · React',
    // Kunwarika
img: kunwarikaHome,
hoverImg: kunwarikaHover,

  },
  {
    id: 'noir-oak',
    index: '02',
    name: 'NOIR & OAK',
    tagline:
      'A luxury fragrance and gifting experience crafted through thoughtful digital design.',
    sub: 'UI/UX Design · E-Commerce · Visual Design',
    role: 'UI/UX Designer',
    year: '2026',
    tools: 'Figma · UI Design',
   // NOIR & OAK
img: noirHome,
hoverImg: noirHover,
  },
]


// ─── HEADER ───────────────────────────────────────────────────────────────────

function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const navigate = useNavigate()

  const resume = `${import.meta.env.BASE_URL}resume.pdf`
  const rust = '#A8432A'
  const cream = '#FFFAF4'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const go = (id?: string) => {
    setOpen(false)
    navigate('/')
    setTimeout(() => {
      if (id) {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }, 100)
  }

  const link = {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    minHeight: 44,
    padding: '0 16px',
    fontFamily: sans,
    fontSize: 15,
    color: cream,
  }

  const button = {
    background: INK,
    color: BG,
    borderRadius: 999,
    padding: scrolled ? '10px 18px' : '13px 22px',
    fontFamily: sans,
    fontSize: 14,
    textDecoration: 'none',
    transition: 'all 400ms ease',
  }

  const links = ['Work', 'About', 'Contact'].map(item => (
    <button
      key={item}
      style={link}
      onClick={() => go(item.toLowerCase())}
    >
      {item}
    </button>
  ))

  const resumeLink = (
    <a href={resume} target="_blank" rel="noreferrer" style={button}>
      Résumé ↗
    </a>
  )

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        height: scrolled ? 56 : 80,
        padding: scrolled ? '8px 20px' : '0px',
        boxSizing: 'border-box',
        transition: 'height 450ms ease, padding 450ms ease',
        viewTransitionName: 'portfolio-header',
      }}
    >
      <div
        style={{
          maxWidth: scrolled ? 1000 : '100%',
          height: scrolled ? 56 : 80,
          margin: '0 auto',
          padding: scrolled ? '0 10px 0 28px' : '0 40px',
          boxSizing: 'border-box',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: rust,
          borderRadius: scrolled ? 40 : 0,
          boxShadow: scrolled
            ? '0 8px 24px rgba(37, 28, 20, 0.12)'
            : 'none',
          transition: 'all 450ms cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      >
        <button
          onClick={() => go()}
          style={{
            ...link,
            padding: 0,
            fontFamily: serif,
            fontSize: scrolled ? 20 : 22,
            transition: 'font-size 400ms ease',
          }}
        >
          Nandani.
        </button>

        <nav
          className="site-desktop-nav"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
          }}
        >
          {links}
        </nav>

        <div className="site-desktop-nav">
          {resumeLink}
        </div>

        <button
          className="site-menu-button"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
          style={{ ...link, fontSize: 22 }}
        >
          {open ? '×' : '☰'}
        </button>
      </div>

      {open && (
        <div
          style={{
            maxWidth: 1000,
            margin: '8px auto 0',
            padding: 12,
            borderRadius: 24,
            background: rust,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 4,
          }}
        >
          {links}
          {resumeLink}
        </div>
      )}
    </header>
  )
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function Hero() {
  const [side, setSide] = useState<
    'designer' | 'developer' | null
  >(null)

  const [wHov, setWHov] = useState(false)
  const navigate = useNavigate()

const handleDesignerClick = () => {
  const startTransition = (document as any).startViewTransition

  if (startTransition) {
    startTransition.call(document, () => {
      flushSync(() => {
        navigate('/ui-ux')
      })
    })
  } else {
    navigate('/ui-ux')
  }
}
const handleDeveloperClick = () => {
  const startTransition = (document as any).startViewTransition

  if (startTransition) {
    startTransition.call(document, () => {
      flushSync(() => {
        navigate('/developer')
      })
    })
  } else {
    navigate('/developer')
  }
}


  const split =
    side === 'designer'
      ? 100
      : side === 'developer'
        ? 0
        : 50

  const ease = '500ms cubic-bezier(0.4, 0, 0.2, 1)'

  return (
   <section
     className="hero-entry"
        style={{
          background: BG,
        minHeight: 'calc(100vh - 60px)',
        display: 'flex',
        flexDirection: 'column',
        borderBottom: `1px solid ${RULE}`,
      }}
    >
      {/* ── Three-column main area ── */}
      <div
        className="about-grid"
        style={{
          flex: 1,
          maxWidth: 1280,
          margin: '0 auto',
          padding: '0 40px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Columns */}
        <div
          style={{
            flex: 1,
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) 400px minmax(0, 1fr)',
            gap: 0,
            alignItems: 'center',

            /* Hero content moved upward */
            paddingTop: 8,
            paddingBottom: 40,
            transform: 'translateY(0px)',
          }}
        >
          {/* ── LEFT: UI/UX Designer ── */}
          <div
            className="hero-discipline hero-discipline--left"
           onClick={handleDesignerClick}
            onMouseEnter={() => setSide('designer')}
            onMouseLeave={() => setSide(null)}
            
            style={{
              paddingRight: 44,
              cursor: 'pointer',
              opacity: side === 'developer' ? 0.38 : 1,
              transition: `opacity ${ease}`,
              display: 'flex',
              flexDirection: 'column',
               gap: 0,
            }}
          >
            {/* Label */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 18,
              }}
            >
              <OrangeLine w={20} />

              <span
                style={{
                  fontFamily: mono,
                  fontSize: 10,
                  color: INK3,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                }}
              >
                Creative side
              </span>
            </div>

            {/* Heading */}
            <h2
              style={{
                fontFamily: serif,
                fontWeight: 600,
               fontSize: 'clamp(40px, 4.2vw, 64px)',
                letterSpacing: '-0.045em',
                lineHeight: 0.92,
                color: INK,
                margin: '0 0 24px',
                textTransform: 'uppercase',
              }}
            >
              UI/UX
              <br />
              DESIGNER
            </h2>

            {/* Supporting text */}
            <p
              style={{
                fontFamily: sans,
                fontSize: 14,
                lineHeight: 1.72,
                color: INK2,
                margin: '0 0 24px',
                maxWidth: 260,
              }}
            >
              I turn ideas into thoughtful digital experiences —
              research-led, visually considered, and user-centred.
            </p>

          

            {/* Hover cue */}
                    <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            border: `1px solid ${side === 'designer' ? ACCENT : RULE}`,
            background: BG,
            transition: 'all 300ms ease',
            width: 'fit-content',
          }}
        >
          <span
            style={{
              fontFamily: mono,
              fontSize: 10,
              letterSpacing: '0.14em',
              color: INK,
              padding: '12px 16px',
              textTransform: 'uppercase',
            }}
          >
            Explore 
          </span>

          <span
            style={{
              width: 38,
              height: 38,
              display: 'grid',
              placeItems: 'center',
              background: ACCENT,
              color: BG,
              fontSize: 19,
            }}
          >
            ↗
          </span>
        </div>
          </div>

          {/* ── CENTER: Split portrait ── */}
          <div
            className="hero-portrait-column"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
              zIndex: 2,
            }}
          >
            <div className="hero-portrait" 
              style={{ viewTransitionName: 'portfolio-portrait' }}  
                    >
              <SplitPortrait split={split} />
            </div>
          </div>          

          {/* ── RIGHT: Developer ── */}
          <div
            className="hero-discipline hero-discipline--right"
            onClick={handleDeveloperClick}
            onMouseEnter={() => setSide('developer')}
            onMouseLeave={() => setSide(null)}
            style={{
              paddingLeft: 44,
              cursor: 'default',
              textAlign: 'right', 
              opacity: side === 'designer' ? 0.38 : 1,
              transition: `opacity ${ease}`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: 0,
            }}
          >
            {/* Label */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                marginBottom: 18,
              }}
            >
              <span
                style={{
                  fontFamily: mono,
                  fontSize: 10,
                  color: INK3,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                }}
              >
                Technical side
              </span>

              <OrangeLine w={20} />
            </div>

            {/* Heading */}
            <h2
              style={{
                fontFamily: serif,
                fontWeight: 600,
                fontSize: 'clamp(40px, 4.2vw, 64px)',
                letterSpacing: '-0.045em',
                lineHeight: 0.92,
                color: INK,
                margin: '0 0 24px',
                textTransform: 'uppercase',
              }}
            >
              <span
                style={{
                  fontFamily: mono,
                  fontWeight: 400,
                  fontSize: '0.62em',
                  letterSpacing: '-0.04em',
                }}
              >
                &lt;CODE&gt;
              </span>

              <br />

              DEVELOPER
            </h2>

            {/* Supporting text */}
            <p
              style={{
                fontFamily: sans,
                fontSize: 14,
                lineHeight: 1.72,
                color: INK2,
                margin: '0 0 24px',
                maxWidth: 260,
              }}
            >
              I bring those experiences to life through clean,
              production-ready frontend code.
            </p>

           

            {/* Hover cue */}
                    <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              border: `1px solid ${side === 'designer' ? ACCENT : RULE}`,
              background: BG,
              transition: 'all 300ms ease',
              width: 'fit-content',
            }}
          >
            <span
              style={{
                fontFamily: mono,
                fontSize: 10,
                letterSpacing: '0.14em',
                color: INK,
                padding: '12px 16px',
                textTransform: 'uppercase',
              }}
            >
              Explore 
            </span>

            <span
              style={{
                width: 38,
                height: 38,
                display: 'grid',
                placeItems: 'center',
                background: ACCENT,
                color: BG,
                fontSize: 19,
              }}
            >
              ↗
            </span>
          </div>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div
          className="hero-bottom-bar"
          style={{
            borderTop: `1px solid ${RULE}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '18px 0',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <span
            style={{
              fontFamily: mono,
              fontSize: 11,
              color: INK2,
              letterSpacing: '0.1em',
            }}
          >
            designing pixels → building products
          </span>

          <div className="availability-note">
            <span className="availability-dot" />
            Available for internships &amp; freelance
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <a
              href="#work"
              onMouseEnter={() => setWHov(true)}
              onMouseLeave={() => setWHov(false)}
              style={{
                fontFamily: mono,
                fontSize: 11,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                color: BG,
                background: wHov ? INK : ACCENT,
                padding: '12px 26px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                transition: 'background 140ms',
                whiteSpace: 'nowrap',
              }}
            >
              View Work →
            </a>

            <a
              href="#contact"
              style={{
                fontFamily: mono,
                fontSize: 10,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                color: INK,
                paddingBottom: 2,
                borderBottom: `1px solid ${ACCENT}`,
                transition:
                  'color 120ms, border-color 120ms',
                whiteSpace: 'nowrap',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = ACCENT
                e.currentTarget.style.borderColor = ACCENT
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = INK
                e.currentTarget.style.borderColor = ACCENT
              }}
            >
              Let's Talk
            </a>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <Cross />

            <span
              style={{
                fontFamily: mono,
                fontSize: 10,
                color: INK3,
                letterSpacing: '0.16em',
                textTransform: 'uppercase',
              }}
            >
              Scroll ↓
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── DIAGONAL BREAK ───────────────────────────────────────────────────────────
function DiagBreak() {
  return (
    <div
      style={{
        height: 12,
        width: '100%',
        backgroundImage: DIAG,
        borderTop: `1px solid ${RULE}`,
        borderBottom: `1px solid ${RULE}`,
        opacity: 0.7,
      }}
    />
  )
}

// ─── SELECTED WORK ────────────────────────────────────────────────────────────

function WorkSection() {
  return (
    <section
      id="work"
      style={{
        paddingTop: 80,
        paddingBottom: 96,
      }}
    >
      <div
        className="disciplines-inner"
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '0 40px',
        }}
      >
        <div
          className="project-grid"
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: 52,
            paddingBottom: 20,
            borderBottom: `1px solid ${RULE}`,
            gap: 16,
          }}
        >
          <CoordLabel n="01" label="Selected Work" />

          <span
            style={{
              fontFamily: mono,
              fontSize: 10,
              color: INK3,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
            }}
          >
            2 Projects&thinsp;/&thinsp;2025–26
          </span>
        </div>

        <div
          className="disciplines-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
            gap: 28,
            alignItems: 'start',
          }}
        >
          <SecondaryCard
            project={PROJECTS[0]}
            aspect="5/4"
          />

          <SecondaryCard
            project={PROJECTS[1]}
            aspect="5/4"
          />
        </div>
      </div>
    </section>
  )
}
function SecondaryCard({
  project: p,
  aspect,
}: {
  project: typeof PROJECTS[0]
  aspect: string
}) {
  const [hov, setHov] = useState(false)
  const navigate = useNavigate()
  const hasCaseStudy = p.id === 'kunwarika'
  const openProject = () => {
    if (hasCaseStudy) navigate('/case-study/kunwarika')
  }

  return (
  <article
  onClick={openProject}
  onKeyDown={event => {
    if (hasCaseStudy && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault()
      openProject()
    }
  }}
  tabIndex={hasCaseStudy ? 0 : undefined}
  aria-label={hasCaseStudy ? `View ${p.name} case study` : undefined}
  onMouseEnter={() => setHov(true)}
  onMouseLeave={() => setHov(false)}
     style={{
  cursor: hasCaseStudy ? 'pointer' : 'default',
  background: BG,
  border: `1.5px solid ${hov ? ACCENT : '#C9BDB1'}`,
  boxShadow: hov ? '0 18px 45px rgba(37, 28, 20, 0.09)' : '0 4px 18px rgba(37, 28, 20, 0.03)',
  transform: hov ? 'translateY(-4px)' : 'translateY(0)',
  transition: 'border-color 250ms ease, box-shadow 250ms ease, transform 250ms ease',
}}
    >
      <div style={{
        overflow: 'hidden',
        aspectRatio: aspect,
        background: SURFACE,
      }}>
       <div style={{ position: 'relative', width: '100%', height: '100%' }}>
 <img
  src={
    p.img.startsWith('/') && !p.img.startsWith(import.meta.env.BASE_URL)
      ? import.meta.env.BASE_URL + p.img.slice(1)
      : p.img
  }
  alt={p.name}
  // style waisa hi rehne do
    style={{
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
      opacity: hov ? 0 : 1,
      transition: 'opacity 400ms ease',
    }}
  />

  <img
    src={p.hoverImg}
    alt={`${p.name} alternate view`}
    style={{
      position: 'absolute',
      inset: 0,
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      display: 'block',
      opacity: hov ? 1 : 0,
      transition: 'opacity 400ms ease',
    }}
  />
</div>
      </div>

      <div style={{
        padding: '22px 22px 20px',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        borderTop: `1px solid ${hov ? INK : RULE}`,
      }}>
        <span style={{
          fontFamily: mono,
          fontSize: 10,
          color: ACCENT,
          fontWeight: 600,
        }}>
          {p.index} / {p.sub}
        </span>

        <h3 style={{
          fontFamily: serif,
          fontSize: 32,
          fontWeight: 500,
          color: INK,
          margin: 0,
        }}>
          {p.name}
        </h3>

        <p style={{
          fontFamily: sans,
          fontSize: 14,
          color: INK2,
          lineHeight: 1.6,
          margin: 0,
        }}>
          {p.tagline}
        </p>

        <div className="project-meta">
          <span><b>Role</b>{p.role}</span>
          <span><b>Year</b>{p.year}</span>
          <span><b>Tools</b>{p.tools}</span>
        </div>

        <span style={{
          fontFamily: mono,
          fontSize: 10,
          color: hasCaseStudy ? ACCENT : INK3,
          fontWeight: 600,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          marginTop: 4,
        }}>
          {hasCaseStudy ? 'View case study →' : 'Case study coming soon'}
        </span>
      </div>
    </article>
  )
}


// ─── ABOUT SNAPSHOT ───────────────────────────────────────────────────────────
function AboutSnapshot() {
  return (
    <section
      id="about"
      style={{
        borderTop: `1px solid ${RULE}`,
        padding: '88px 0',
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '0 40px',
          display: 'grid',
          gridTemplateColumns:
            'minmax(0,1fr) minmax(0,2fr)',
          gap: 80,
          alignItems: 'start',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
          }}
        >
          <CoordLabel n="02" label="About" />

          <h2
            style={{
              fontFamily: serif,
              fontSize: 'clamp(28px, 3.5vw, 44px)',
              fontWeight: 300,
              fontStyle: 'italic',
              letterSpacing: '-0.03em',
              lineHeight: 1.08,
              color: INK,
              margin: 0,
            }}
          >
            Designer
            <br />
            who codes.
          </h2>
        </div>

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          <p
            style={{
              fontFamily: sans,
              fontSize: 16,
              lineHeight: 1.75,
              color: INK2,
              margin: 0,
            }}
          >
            I'm Nandani — a BCA graduate and first-year MCA
            student building a practice at the intersection of
            design and frontend development. I research users,
            design in Figma, and write the React code that ships it.
          </p>

          <p
            style={{
              fontFamily: sans,
              fontSize: 15,
              lineHeight: 1.7,
              color: INK2,
              margin: 0,
            }}
          >
            My focus is building work that is both
            well-considered and well-executed — not just visually
            strong, but structurally sound when it reaches
            production.
          </p>

          <a
            href="#"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              alignSelf: 'flex-start',
              fontFamily: mono,
              fontSize: 10,
              letterSpacing: '0.16em',
              textTransform: 'uppercase',
              color: INK,
              textDecoration: 'none',
              paddingBottom: 2,
              borderBottom: `1px solid ${RULE}`,
              transition:
                'color 120ms, border-color 120ms',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.color = ACCENT
              e.currentTarget.style.borderColor = ACCENT
            }}
            onMouseLeave={e => {
              e.currentTarget.style.color = INK
              e.currentTarget.style.borderColor = RULE
            }}
          >
            More about me →
          </a>
        </div>
      </div>
    </section>
  )
}

// ─── DESIGNER + DEVELOPER ─────────────────────────────────────────────────────
function Disciplines() {
  return (
    <section
      style={{
        borderTop: `1px solid ${RULE}`,
        background: SURFACE,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          width: '50%',
          height: '100%',
          backgroundImage: DOT_GRID,
          backgroundSize: '20px 20px',
          opacity: 0.65,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          maxWidth: 1280,
          margin: '0 auto',
          padding: '80px 40px 88px',
        }}
      >
        <div style={{ marginBottom: 52 }}>
          <CoordLabel n="03" label="Design + Code" />
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns:
              'minmax(0,1fr) minmax(0,1.1fr)',
            gap: 80,
            borderTop: `1px solid ${RULE}`,
            paddingTop: 52,
            alignItems: 'start',
          }}
        >
          <div>
            <h2
              style={{
                fontFamily: serif,
                fontSize: 'clamp(40px, 5.5vw, 72px)',
                fontWeight: 300,
                letterSpacing: '-0.04em',
                lineHeight: 1,
                color: INK,
                margin: 0,
              }}
            >
              Designer
              <br />
              <em style={{ fontStyle: 'italic' }}>
                who codes.
              </em>
            </h2>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                margin: '20px 0 24px',
                paddingTop: 18,
                borderTop: `1px solid ${RULE}`,
              }}
            >
              <OrangeLine w={16} />

              <span
                style={{
                  fontFamily: mono,
                  fontSize: 10,
                  color: INK3,
                  letterSpacing: '0.16em',
                  textTransform: 'uppercase',
                }}
              >
                Design → System → Code
              </span>
            </div>

            <p
              style={{
                fontFamily: sans,
                fontSize: 15,
                lineHeight: 1.72,
                color: INK2,
                margin: '0 0 28px',
                maxWidth: 340,
              }}
            >
              I design interfaces in Figma and bring them to
              life in the browser — writing the HTML, CSS, and
              React that turns a prototype into a working
              product.
            </p>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Cross muted />

              <span
                style={{
                  fontFamily: mono,
                  fontSize: 10,
                  color: INK3,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                }}
              >
                figma&thinsp;↔&thinsp;vscode&thinsp;↔&thinsp;browser
              </span>
            </div>
          </div>

          <div
            className="disciplines-skills"
            style={{
              borderLeft: `1px solid ${RULE}`,
              paddingLeft: 56,
            }}
          >
            <div
              className="disciplines-skills-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 0,
              }}
            >
              {[
                {
                  code: 'UI + UX',
                  n: '01',
                  sub: 'research / flows / UI / systems',
                  items: [
                    'Research',
                    'User Flow',
                    'Wireframes',
                    'Prototyping',
                    'Visual Design',
                  ],
                },
                {
                  code: 'Frontend',
                  n: '02',
                  sub: 'HTML / CSS / JS / React',
                  items: [
                    'HTML',
                    'CSS',
                    'JavaScript',
                    'React',
                  ],
                },
              ].map((col, i) => (
                <div
                  className={`discipline-column discipline-column-${i + 1}`}
                  key={col.code}
                  style={{
                    borderLeft:
                      i === 1
                        ? `1px solid ${RULE}`
                        : 'none',
                    paddingLeft: i === 1 ? 32 : 0,
                    paddingRight: i === 0 ? 28 : 0,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      marginBottom: 6,
                    }}
                  >
                    <OrangeLine w={14} />

                    <span
                      style={{
                        fontFamily: mono,
                        fontSize: 11,
                        color: INK3,
                        letterSpacing: '0.18em',
                        textTransform: 'uppercase',
                      }}
                    >
                      {col.n}
                    </span>
                  </div>

                  <span
                    style={{
                      fontFamily: mono,
                      fontSize: 16,
                      fontWeight: 600,
                      color: INK,
                      letterSpacing: '0.04em',
                      display: 'block',
                      marginBottom: 4,
                    }}
                  >
                    {col.code}
                  </span>

                  <span
                    style={{
                      fontFamily: mono,
                      fontSize: 10,
                      color: INK3,
                      letterSpacing: '0.1em',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: 16,
                    }}
                  >
                    {col.sub}
                  </span>

                  <div
                    style={{
                      height: 1,
                      background: RULE,
                      marginBottom: 16,
                    }}
                  />

                  <ul
                    style={{
                      margin: 0,
                      padding: 0,
                      listStyle: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 11,
                    }}
                  >
                    {col.items.map(s => (
                      <li
                        key={s}
                        style={{
                          fontFamily: sans,
                          fontSize: 16,
                          color: INK2,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 10,
                        }}
                      >
                        <span
                          style={{
                            width: 3,
                            height: 3,
                            background: ACCENT,
                            display: 'block',
                            flexShrink: 0,
                          }}
                        />

                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── FINAL CTA ────────────────────────────────────────────────────────────────
function CTA() {
  const [hov, setHov] = useState(false)

  return (
    <section
      id="contact"
      style={{
        borderTop: `1px solid ${RULE}`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        className="contact-grid"
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: PLUS_GRID,
          backgroundSize: '28px 28px',
          opacity: 0.5,
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          maxWidth: 1280,
          margin: '0 auto',
          padding: '96px 40px 88px',
          display: 'grid',
          gridTemplateColumns:
            'minmax(0,1.3fr) minmax(0,1fr)',
          gap: 80,
          alignItems: 'end',
        }}
      >
        <div>
          <div style={{ marginBottom: 44 }}>
            <CoordLabel
              n="04"
              label="Let's Work Together"
            />
          </div>

          <h2
            style={{
              fontFamily: serif,
              fontSize: 'clamp(48px, 8vw, 104px)',
              fontWeight: 300,
              letterSpacing: '-0.045em',
              lineHeight: 0.94,
              color: INK,
              margin: 0,
            }}
          >
            Have a
            <br />
            <em
              style={{
                fontStyle: 'italic',
                color: ACCENT,
              }}
            >
              project
            </em>
            <br />
            in mind?
          </h2>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              marginTop: 28,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Cross muted />

              <span
                style={{
                  fontFamily: mono,
                  fontSize: 10,
                  color: INK3,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                }}
              >
                Let's make something good
              </span>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
              }}
            >
              <Cross muted />

              <span
                style={{
                  fontFamily: mono,
                  fontSize: 10,
                  color: INK3,
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                }}
              >
                Open to creative collaborations&thinsp;/&thinsp;2026
              </span>
            </div>
          </div>
        </div>

        <div
          className="contact-details"
          style={{
            borderLeft: `1px solid ${RULE}`,
            paddingLeft: 48,
            display: 'flex',
            flexDirection: 'column',
            gap: 32,
          }}
        >
          <p
            style={{
              fontFamily: sans,
              fontSize: 16,
              lineHeight: 1.72,
              color: INK2,
              margin: 0,
            }}
          >
            Let's create something thoughtful — designed with
            care, built with precision.
          </p>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              alignItems: 'flex-start',
            }}
          >
            <a
        href="mailto:nandanisharma082005@gmail.com"
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => setHov(false)}
             
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 12,
                fontFamily: mono,
                fontSize: 11,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                textDecoration: 'none',
                color: BG,
                background: hov ? ACCENT : INK,
                padding: '14px 30px',
                transition: 'background 140ms',
              }}
            >
              Let's Talk →
            </a>

            <span
                    style={{
          fontFamily: mono,
          fontSize: 13,
          fontWeight: 500,
          color: INK,
          letterSpacing: '0.04em',
          textDecoration: 'none',
          borderBottom: `1px solid ${ACCENT}`,
          paddingBottom: 2,
          transition: 'color 120ms',
        }}
            >
             
              nandanisharma082005@gmail.com
 
            </span>
          </div>

          <div
            style={{
              paddingTop: 20,
              borderTop: `1px solid ${RULE}`,
              display: 'flex',
              gap: 24,
              flexWrap: 'wrap',
            }}
          >
           {[
           
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/APNA_USERNAME' },
            { label: 'GitHub', href: 'https://github.com/APNA_USERNAME' },
          ].map(s => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                fontFamily: mono,
                fontSize: 11,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: INK2,
                textDecoration: 'none',
                paddingBottom: 2,
                borderBottom: '1px solid transparent',
                transition: 'color 120ms, border-color 120ms',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.color = ACCENT
                e.currentTarget.style.borderColor = ACCENT
              }}
              onMouseLeave={e => {
                e.currentTarget.style.color = INK2
                e.currentTarget.style.borderColor = 'transparent'
              }}
            >
              {s.label}
            </a>
          ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer
      style={{
        borderTop: `2px solid ${ACCENT}`,
      }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: '20px 40px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Cross />

          <span
            style={{
              fontFamily: serif,
              fontSize: 14,
              color: INK2,
              letterSpacing: '-0.01em',
            }}
          >
            Nandani Sharma
          </span>
        </div>

        <span
          style={{
            fontFamily: mono,
            fontSize: 10,
            color: INK3,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          UI/UX · Frontend · 2026
        </span>

        <span
          style={{
            fontFamily: mono,
            fontSize: 10,
            color: INK3,
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
          }}
        >
          © 2026
        </span>
      </div>
    </footer>
  )
}

// ─── APP ─────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <CreativeCompanion />
     
<Routes>
  <Route
  path="/developer"
  element={
    <div style={{ background: BG, minHeight: '100vh' }}>
      <Header />
      <DeveloperPage />
    </div>
  }
/>
  <Route
    path="/"
    element={
      <div style={{ background: BG, minHeight: '100vh' }}>
        <Header />
        <Hero />
        <DiagBreak />
        <WorkSection />
        <AboutSnapshot />
        <Disciplines />
        <CTA />
        <Footer />
      </div>
    }
  />

  <Route
    path="/ui-ux"
    element={
      <div style={{ background: BG, minHeight: '100vh' }}>
        <Header />
        <UIUXPage />
      </div>
    }
  />
  <Route
  path="/case-study/kunwarika"
  element={
    <div style={{ background: BG, minHeight: '100vh' }}>
      <Header />
      <KunwarikaCaseStudy />
      <Footer />
    </div>
  }
/>
</Routes>

    </BrowserRouter>
  )
}