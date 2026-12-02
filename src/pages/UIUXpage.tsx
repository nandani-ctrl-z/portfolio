
import { useNavigate } from 'react-router-dom'
import { flushSync } from 'react-dom'
import SplitPortrait from '../components/SplitPortrait'
import FocusRing from '../components/FocusRing'
import SelectedProjects from '../components/SelectedProjects'
import TheWayICreate from '../components/TheWayICreate'
export default function UIUXPage() {
  const navigate = useNavigate()

  return (
    <main
      className="portfolio-subpage designer-page"
      style={{
        minHeight: '100vh',
        background: '#F4EFE8',
        color: '#141210',
        padding: '0px 6% 40px',
        fontFamily: 'Inter, sans-serif',
        overflow: 'hidden',
      }}
    >
      <div
        className="portfolio-subpage-hero designer-hero"
        style={{
          position: 'relative',
          display: 'grid',
         gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 430px)',
          alignItems: 'center',
          minHeight: '80vh',
          gap: '40px',
        }}
      >
        {/* LEFT — INTRODUCTION */}
        <div className="portfolio-subpage-copy">
          <p
            style={{
              color: '#C85A3F',
              letterSpacing: '3px',
              fontSize: 12,
            }}
          >
            01 / UI & UX DESIGN
          </p>

          <h1
            style={{
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: 'clamp(60px, 8vw, 110px)',
              fontWeight: 400,
             margin: '25px 0 28px',
             lineHeight: 1.02,
            }}
          >
            Designing<br />
            beyond the<br />
            the screen.
          </h1>

          <p
            style={{
              maxWidth: 500,
              lineHeight: 1.8,
              color: '#7A736C',
              fontSize: 16,
            }}
          >
            I create thoughtful digital experiences
            by combining user research, creative thinking
            and visual design.
          </p>

          <button
            className="portfolio-back-button"
            onClick={() => {
              const startTransition = document.startViewTransition

              if (startTransition) {
                startTransition.call(document, () => {
                  flushSync(() => {
                    navigate('/')
                  })
                })
              } else {
                navigate('/')
              }
            }}
            style={{
              position: 'absolute',
              top: 26,
              left: 0,
              zIndex: 3,
              width: 178,
              height: 40,
              background: 'transparent',
              border: '2px solid #141210',
              color: '#141210',
              fontFamily: 'Inter, sans-serif',
              fontSize: 13,
              letterSpacing: '0.08em',
              cursor: 'pointer',
              transition: 'all 300ms ease',
            }}
          >
            ← BACK TO HOME
          </button>
        </div>

        {/* RIGHT — PORTRAIT + 70/30 RING */}
        <div
          className="hero-portrait portfolio-subpage-portrait"
          style={{
            viewTransitionName: 'portfolio-portrait',
            transform: 'translateX(-35px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            width: '100%',
          }}
        >
 <div className="designer-portrait-frame" style={{ width: '85%', margin: '0 auto',transform: 'translateY(-30px)', }}>

  <SplitPortrait split={100} />
</div>
          
        </div>
      </div>
      {/* CENTERED FOCUS RING */}
<div
  className="designer-focus-wrap"
  style={{  
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    marginTop: 40,
  }}
>
  <FocusRing />
</div>
<TheWayICreate />
<SelectedProjects />
    </main>
    
  )
}
