import { flushSync } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import SplitPortrait from '../components/SplitPortrait'
import BeyondDesign from '../components/BeyondDesign'

export default function DeveloperPage() {
  const navigate = useNavigate()

  const goHome = () => {
    const startTransition = document.startViewTransition
    if (startTransition) {
      startTransition.call(document, () => {
        flushSync(() => navigate('/'))
      })
    } else {
      navigate('/')
    }
  }

  return (
    <main
      className="portfolio-subpage developer-page"
      style={{
        minHeight: '100vh',
        background: '#F4EFE8',
        color: '#141210',
        padding: '0px 6% 40px',
        fontFamily: 'Inter, sans-serif',
        overflowX: 'clip',
      }}
    >
      <style>{`
        /* Back button: right side, text ke upar */
        .dev-back {
          position: absolute;
          top: 24px;
          left: max(580px, calc(100% - 620px));
          width: 200px;
          height: 66px;
          z-index: 5;
        }
        .dev-back .designer-prototype-back {
          position: absolute !important;
          top: 0 !important;
          left: 0 !important;
          margin: 0 !important;
        }

        .dev-hero {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 500px) minmax(0, 1fr);
          align-items: center;
          gap: 80px;
          min-height: 80vh;
          padding-top: 24px;
        }

        .dev-portrait {
          position: relative;
          width: 100%;
          max-width: 460px;
          margin: 0 auto;
        }

        .dev-frame { width: 95%; margin: 0 auto; }
        .dev-frame > * { width: 100%; }

        .dev-copy { justify-self: end; width: min(100%, 620px); padding-top: 72px; }

        .dev-copy h1 {
          font-family: Fraunces, Georgia, serif;
          font-size: clamp(56px, 7vw, 104px);
          font-weight: 400;
          line-height: 1.06;
          letter-spacing: -3px;
          margin: 25px 0 32px;
        }

        .dev-copy .description {
          max-width: 500px;
          line-height: 1.8;
          color: #7A736C;
          font-size: 16px;
        }

        /* Photo ke upar developer elements */
        .dev-tools { position: absolute; inset: 0; z-index: 3; pointer-events: none; }

        .dev-card {
          position: absolute;
          border-radius: 9px;
          background: rgba(255, 255, 255, 0.96);
          border: 1px solid rgba(20, 18, 16, 0.08);
          box-shadow: 0 12px 30px rgba(20, 18, 16, 0.1);
          animation: devFloat 6s ease-in-out infinite;
        }

        .dev-code {
          left: -8%;
          bottom: 14%;
          padding: 12px 16px;
          background: #1D1A18;
          color: #F4EFE8;
          font: 11px/1.8 'JetBrains Mono', ui-monospace, monospace;
        }
        .dev-code b { color: #E8795C; font-weight: 500; }
        .dev-code em { color: #8FD6A8; font-style: normal; }

        .dev-react {
          right: -5%;
          top: 12%;
          padding: 9px 14px;
          font-size: 11px;
          font-weight: 600;
          animation-delay: -2s;
        }

        .dev-status {
          right: -7%;
          bottom: 25%;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 11px 14px;
          font-size: 10px;
          animation-delay: -4s;
        }
        .dev-status i { width: 8px; height: 8px; border-radius: 50%; background: #0ACF83; }
        .dev-status small { display: block; font-size: 8px; color: #817970; }

        .dev-selection {
          position: absolute;
          top: 9%;
          left: 10%;
          width: 80%;
          height: 70%;
          border: 1px dashed rgba(200, 90, 63, 0.8);
        }
        .dev-selection span {
          position: absolute;
          top: -22px;
          left: 0;
          padding: 4px 8px;
          background: #C85A3F;
          color: white;
          font-size: 9px;
          letter-spacing: 1px;
        }

        .dev-cursor {
          position: absolute;
          top: 56%;
          right: 12%;
          display: flex;
          align-items: flex-start;
          animation: devCursor 7s ease-in-out infinite;
        }
        .dev-cursor svg { width: 20px; height: 25px; fill: #C85A3F; stroke: white; }
        .dev-cursor span {
          margin-top: 17px;
          padding: 4px 8px;
          border-radius: 3px;
          background: #C85A3F;
          color: white;
          font-size: 9px;
        }

        @keyframes devFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @keyframes devCursor {
          0%, 100% { transform: translate(0, 0); }
          50% { transform: translate(-12px, -10px); }
        }

        @media (max-width: 900px) {
          .dev-hero { grid-template-columns: 1fr; gap: 40px; }
          .dev-back { position: relative; top: 0; left: 0; margin-bottom: -20px; }
          .dev-copy { justify-self: start; padding-top: 0; }
          .dev-portrait { max-width: 380px; }
        }

        @media (prefers-reduced-motion: reduce) {
          .dev-tools * { animation: none !important; }
        }
      `}</style>

      <div className="portfolio-subpage-hero dev-hero">
        {/* BACK BUTTON (Designing page jaisa) */}
        <div className="dev-back">
          <button className="designer-prototype-back" onClick={goHome} aria-label="Return to homepage">
            <span className="prototype-back-icon">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d="M19 12H5M5 12L11 6M5 12L11 18"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="prototype-back-copy">
              <span className="prototype-back-title">HOMEPAGE</span>
            </span>
          </button>
        </div>

        {/* LEFT: PORTRAIT */}
        <div
          className="hero-portrait portfolio-subpage-portrait dev-portrait"
          style={{ viewTransitionName: 'portfolio-portrait' }}
        >
          <div className="dev-frame">
            <SplitPortrait split={0} />
          </div>

          <div className="dev-tools" aria-hidden="true">
            <div className="dev-selection">
              <span>&lt;Portrait /&gt;</span>
            </div>

            <div className="dev-card dev-react">⚛ React · TSX</div>

            <div className="dev-card dev-code">
              <b>const</b> designer = {'{'}
              <br />
              &nbsp;&nbsp;name: <em>'Nandani'</em>,
              <br />
              &nbsp;&nbsp;builds: <em>'UI'</em>
              <br />
              {'}'}
            </div>

            <div className="dev-card dev-status">
              <i />
              <div>
                <strong>Build successful</strong>
                <small>Responsive ready</small>
              </div>
            </div>

            <div className="dev-cursor">
              <svg viewBox="0 0 24 28">
                <path d="M3 2v21l5.5-5.5 4 8 3-1.5-4-8H20L3 2Z" />
              </svg>
              <span>Nandani</span>
            </div>
          </div>
        </div>

        {/* RIGHT: TEXT */}
        <div className="portfolio-subpage-copy dev-copy">
          <p style={{ color: '#C85A3F', letterSpacing: '3px', fontSize: 12 }}>
            02 / FRONTEND DEVELOPMENT
          </p>

          <h1>
            Building<br />
            thoughtful<br />
            experiences.
          </h1>

          <p className="description">
            I bring creative ideas to life through clean, responsive and user-focused
            frontend development.
          </p>
        </div>
      </div>

      <BeyondDesign />
    </main>
  )
}