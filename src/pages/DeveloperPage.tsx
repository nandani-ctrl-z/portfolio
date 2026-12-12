import { flushSync } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import SplitPortrait from '../components/SplitPortrait'
import BeyondDesign from '../components/BeyondDesign'

export default function DeveloperPage() {
  const navigate = useNavigate()

  return (
    <main
      className="portfolio-subpage developer-page"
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
        className="portfolio-subpage-hero developer-hero"
        style={{
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: '430px 1fr',
          alignItems: 'center',
          minHeight: '80vh',
          gap: '60px',
        }}
      >
        {/* LEFT — PORTRAIT */}
        <div
          className="hero-portrait portfolio-subpage-portrait developer-portrait"
          style={{
            viewTransitionName: 'portfolio-portrait',
            transform: 'translateX(-35px)',
          }}
        >
          <SplitPortrait split={0} />
        </div>    

        {/* RIGHT — TEXT */}
        <div
          className="portfolio-subpage-copy developer-copy"
          style={{  
            width: 'min(100%, 680px)',
            justifySelf: 'end',
          }}
        >
          <p
            style={{
              color: '#C85A3F',
              letterSpacing: '3px',
              fontSize: 12,
            }}
          >
            02 / FRONTEND DEVELOPMENT
          </p>

          <h1
            style={{
              fontFamily: 'Fraunces, Georgia, serif',
              fontSize: 'clamp(60px, 8vw, 110px)',
              fontWeight: 400,
              lineHeight: 0.95,
            }}
          >
            Building<br />
            thoughtful<br />
            experiences.
          </h1>

          <p
            style={{
              maxWidth: 500,
              lineHeight: 1.8,
              color: '#7A736C',
              fontSize: 16,
            }}
          >
            I bring creative ideas to life through
            clean, responsive and user-focused
            frontend development.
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
      </div>
      <BeyondDesign />
    </main>
  )
}
