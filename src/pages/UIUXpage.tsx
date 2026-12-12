
import { useNavigate } from 'react-router-dom'
import { flushSync } from 'react-dom'
import SplitPortrait from '../components/SplitPortrait'
import FocusRing from '../components/FocusRing'
import SelectedProjects from '../components/SelectedProjects'
import TheWayICreate from '../components/TheWayICreate'

export default function UIUXPage() {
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
      <style>{`
        .designer-hero {
          position: relative;
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 500px);
          align-items: center;
          min-height: 80vh;
          gap: 40px;
        }

        .designer-copy {
          position: relative;
          padding-top: 75px;
        }

        .designer-copy h1 {
          font-family: Fraunces, Georgia, serif;
          font-size: clamp(60px, 8vw, 110px);
          font-weight: 400;
          margin: 25px 0 28px;
          line-height: 1.02;
          letter-spacing: -3px;
        }

        .designer-copy p.description {
          max-width: 500px;
          line-height: 1.8;
          color: #7A736C;
          font-size: 16px;
        }

        .designer-back {
          position: absolute;
          top: 26px;
          left: 0;
          z-index: 5;
          width: 178px;
          height: 40px;
          background: transparent;
          border: 2px solid #141210;
          color: #141210;
          font-family: Inter, sans-serif;
          font-size: 13px;
          letter-spacing: .08em;
          cursor: pointer;
          transition: all 300ms ease;
        }

        .designer-back:hover {
          background: #141210;
          color: #F4EFE8;
        }

        .designer-portrait-area {
          position: relative;
          width: 100%;
          max-width: 500px;
          margin: 0 auto;
          transform: translate(-25px, 12px);
        }

        .designer-portrait-frame {
          width: 95%;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .designer-portrait-frame > * {
          width: 100%;
        }

        .designer-tools {
          position: absolute;
          inset: 0;
          z-index: 3;
          pointer-events: none;
        }

        .designer-figma-logo {
          position: absolute;
          top: 5%;
          right: 3%;
          width: 27px;
          height: 42px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          grid-template-rows: repeat(3, 1fr);
          animation: designerFloat 5s ease-in-out infinite;
        }

        .designer-figma-logo span:nth-child(1) {
          background: #F24E1E;
          border-radius: 8px 0 0 8px;
        }

        .designer-figma-logo span:nth-child(2) {
          background: #A259FF;
          border-radius: 0 8px 8px 0;
        }

        .designer-figma-logo span:nth-child(3) {
          background: #1ABCFE;
          border-radius: 8px 0 0 8px;
        }

        .designer-figma-logo span:nth-child(4) {
          background: #0ACF83;
          border-radius: 8px 0 8px 8px;
        }

        .designer-figma-logo span:nth-child(5) {
          background: #FFCD45;
          border-radius: 50%;
        }

        .designer-toolbar {
          position: absolute;
          left: -4%;
          top: 34%;
          display: flex;
          flex-direction: column;
          gap: 5px;
          padding: 8px;
          background: rgba(255,255,255,.94);
          border: 1px solid rgba(20,18,16,.09);
          border-radius: 9px;
          box-shadow: 0 12px 30px rgba(20,18,16,.08);
          animation: designerToolbarFloat 6s ease-in-out infinite;
        }

        .designer-tool {
          width: 29px;
          height: 29px;
          display: grid;
          place-items: center;
          color: #625B55;
          border-radius: 5px;
          font-size: 17px;
        }

        .designer-tool.active {
          background: #F8E8E1;
          color: #C85A3F;
        }

        .designer-tool svg {
          width: 16px;
          height: 16px;
          fill: none;
          stroke: currentColor;
          stroke-width: 1.7;
          stroke-linecap: round;
          stroke-linejoin: round;
        }

        .designer-selection {
          position: absolute;
          top: 13%;
          right: 5%;
          width: 72%;
          height: 69%;
          border: 1px dashed rgba(200,90,63,.8);
          animation: designerSelection 4s ease-in-out infinite;
        }

        .designer-selection-label {
          position: absolute;
          top: -22px;
          left: 0;
          background: #C85A3F;
          color: white;
          font-size: 8px;
          letter-spacing: 1px;
          padding: 5px 8px;
        }

        .designer-corner {
          position: absolute;
          width: 8px;
          height: 8px;
          background: #F4EFE8;
          border: 1px solid #C85A3F;
        }

        .designer-corner.tl { top: -4px; left: -4px; }
        .designer-corner.tr { top: -4px; right: -4px; }
        .designer-corner.bl { bottom: -4px; left: -4px; }
        .designer-corner.br { bottom: -4px; right: -4px; }

        .designer-palette {
          position: absolute;
          left: -3%;
          bottom: 12%;
          padding: 12px 14px;
          background: rgba(255,255,255,.95);
          border: 1px solid rgba(20,18,16,.08);
          border-radius: 8px;
          box-shadow: 0 12px 30px rgba(20,18,16,.07);
          animation: designerFloat 6s ease-in-out infinite;
          animation-delay: -2s;
        }

        .designer-palette small {
          display: block;
          color: #817970;
          font-size: 8px;
          letter-spacing: 1.4px;
          margin-bottom: 9px;
        }

        .designer-swatches {
          display: flex;
          gap: 7px;
        }

        .designer-swatches span {
          width: 17px;
          height: 17px;
          border-radius: 50%;
          border: 1px solid rgba(0,0,0,.08);
        }

        .designer-prototype {
          position: absolute;
          right: -3%;
          bottom: 24%;
          display: flex;
          align-items: center;
          gap: 9px;
          padding: 11px 13px;
          background: rgba(255,255,255,.96);
          border: 1px solid rgba(20,18,16,.08);
          border-radius: 8px;
          box-shadow: 0 12px 30px rgba(20,18,16,.07);
          animation: designerFloat 5s ease-in-out infinite;
        }

        .designer-prototype-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #0ACF83;
        }

        .designer-prototype strong,
        .designer-prototype small {
          display: block;
        }

        .designer-prototype strong {
          font-size: 10px;
        }

        .designer-prototype small {
          font-size: 8px;
          color: #817970;
          margin-top: 3px;
        }

        .designer-cursor {
          position: absolute;
          top: 53%;
          right: 17%;
          display: flex;
          align-items: flex-start;
          animation: designerCursorMove 7s ease-in-out infinite;
        }

        .designer-cursor svg {
          width: 20px;
          height: 25px;
          fill: #C85A3F;
          stroke: white;
          stroke-width: 1.2;
        }

        .designer-cursor span {
          margin: 17px 0 0 3px;
          background: #C85A3F;
          color: white;
          padding: 4px 8px;
          font-size: 8px;
          border-radius: 3px;
        }

        .designer-focus-wrap {
          width: 100%;
          display: flex;
          justify-content: center;
          margin-top: 40px;
        }

        @keyframes designerFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }

        @keyframes designerToolbarFloat {
          0%, 100% { transform: translateY(0) rotate(-1deg); }
          50% { transform: translateY(-8px) rotate(1deg); }
        }

        @keyframes designerSelection {
          0%, 100% { opacity: .65; }
          50% { opacity: 1; }
        }

        @keyframes designerCursorMove {
          0%, 100% { transform: translate(0, 0); }
          35% { transform: translate(-10px, -12px); }
          70% { transform: translate(8px, 5px); }
        }

        @media (max-width: 900px) {
          .designer-hero {
            grid-template-columns: minmax(0, 1fr) minmax(0, 390px);
            gap: 20px;
          }

          .designer-copy h1 {
            font-size: clamp(52px, 7vw, 75px);
          }

          .designer-portrait-area {
            transform: translate(-10px, 15px);
          }
        }

        @media (max-width: 700px) {
          .designer-hero {
            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 10px;
            padding-top: 70px;
          }

          .designer-copy {
            padding-top: 25px;
          }

          .designer-copy h1 {
            font-size: clamp(58px, 13vw, 78px);
            letter-spacing: -2px;
          }

          .designer-copy p.description {
            font-size: 14px;
          }

          .designer-back {
            top: 18px;
          }

          .designer-portrait-area {
            width: 100%;
            max-width: 460px;
            margin: 0 auto;
            transform: translateY(5px);
          }

          .designer-portrait-frame {
            width: 95%;
          }

          .designer-toolbar {
            left: -1%;
            top: 32%;
            padding: 6px;
          }

          .designer-tool {
            width: 25px;
            height: 25px;
          }

          .designer-palette {
            left: 0;
            bottom: 9%;
          }

          .designer-prototype {
            right: 0;
          }

          .designer-selection {
            top: 13%;
            height: 68%;
          }

          .designer-focus-wrap {
            margin-top: 30px;
          }
        }

        @media (max-width: 390px) {
          .designer-page {
            padding-left: 5%;
            padding-right: 5%;
          }

          .designer-portrait-area {
            max-width: 360px;
          }

          .designer-palette {
            padding: 9px 10px;
          }

          .designer-swatches span {
            width: 14px;
            height: 14px;
          }

          .designer-prototype {
            padding: 8px 9px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .designer-tools * {
            animation: none !important;
          }
        }
      `}</style>

      <div className="portfolio-subpage-hero designer-hero">

        {/* LEFT — INTRODUCTION */}
        <div className="portfolio-subpage-copy designer-copy">

          <p
            style={{
              color: '#C85A3F',
              letterSpacing: '3px',
              fontSize: 12,
            }}
          >
            01 / UI & UX DESIGN
          </p>

          <h1>
            Designing<br />
            beyond the<br />
            screen.
          </h1>

          <p className="description">
            I create thoughtful digital experiences
            by combining user research, creative thinking
            and visual design.
          </p>

          
<button
  className="designer-prototype-back"
  onClick={goHome}
  aria-label="Return to homepage"
>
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
    <span className="prototype-back-title">
      EXPLORE HOMEPAGE
    </span>
    <span className="prototype-back-subtitle">
      Return to main portfolio
    </span>
  </span>

  <span className="prototype-back-arrow">↗</span>
</button>

        </div>

        {/* RIGHT — PORTRAIT + FIGMA DETAILS */}
        <div
          className="hero-portrait portfolio-subpage-portrait designer-portrait-area"
          style={{
            viewTransitionName: 'portfolio-portrait',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          <div className="designer-portrait-frame">
            <SplitPortrait split={100} />
          </div>

          {/* FIGMA STYLE ELEMENTS */}
          <div className="designer-tools">

            <div className="designer-figma-logo">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

            {/* TOOLBAR */}
            <div className="designer-toolbar">
              <div className="designer-tool active">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2v20M2 12h20M12 2l-3 3m3-3 3 3" />
                </svg>
              </div>

              <div className="designer-tool">
                <svg viewBox="0 0 24 24">
                  <rect x="4" y="4" width="16" height="16" />
                </svg>
              </div>

              <div className="designer-tool">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="8" />
                </svg>
              </div>

              <div className="designer-tool">
                <svg viewBox="0 0 24 24">
                  <path d="m4 20 4-1 11-11-3-3L5 16l-1 4Z" />
                </svg>
              </div>

              <div className="designer-tool">T</div>

              <div className="designer-tool">
                <svg viewBox="0 0 24 24">
                  <path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 9 9 0 0 1-4-.9L4 20l1.5-3.5A7 7 0 0 1 4 11.5 7.5 7.5 0 0 1 12 4a7.5 7.5 0 0 1 8 7.5Z" />
                </svg>
              </div>
            </div>

            {/* SELECTION FRAME */}
            <div className="designer-selection">
              <span className="designer-selection-label">
                Portrait / 01
              </span>
              <span className="designer-corner tl" />
              <span className="designer-corner tr" />
              <span className="designer-corner bl" />
              <span className="designer-corner br" />
            </div>

            {/* COLOUR PALETTE */}
            <div className="designer-palette">
              <small>COLOR STYLE</small>
              <div className="designer-swatches">
                <span style={{ background: '#C85A3F' }} />
                <span style={{ background: '#E8BDA8' }} />
                <span style={{ background: '#F4EFE8' }} />
                <span style={{ background: '#25211F' }} />
              </div>
            </div>

            {/* PROTOTYPE STATUS */}
            <div className="designer-prototype">
              <span className="designer-prototype-dot" />
              <div>
                <strong>Prototype</strong>
                <small>Interaction ready</small>
              </div>
              <span style={{ color: '#C85A3F' }}>↗</span>
            </div>

            {/* ANIMATED CURSOR */}
            <div className="designer-cursor">
              <svg viewBox="0 0 24 28">
                <path d="M3 2v21l5.5-5.5 4 8 3-1.5-4-8H20L3 2Z" />
              </svg>
              <span>Nandani</span>
            </div>

          </div>
        </div>
      </div>

      {/* FOCUS RING */}
      <div className="designer-focus-wrap">
        <FocusRing />
      </div>

      <TheWayICreate />
      <SelectedProjects />

    </main>
  )
}
