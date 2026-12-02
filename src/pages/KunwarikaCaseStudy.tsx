
import { useNavigate } from 'react-router-dom'
import kunwarikaImage from '../imports/project-images/kunwarika-home.png'
import kunwarikaWireframe from '../imports/project-images/kunwarika-hover.png'

const BG = '#F4EFE8'
const INK = '#171512'
const MUTED = '#777069'
const RULE = '#D9D0C5'
const ACCENT = '#B6533E'
const NAVY = '#101F3C'
const GOLD = '#C7A568'

const serif = "'Fraunces', Georgia, serif"
const sans = "'Inter', system-ui, sans-serif"
const mono = "'JetBrains Mono', monospace"

const css = `
* { box-sizing: border-box; }

.ks-page {
  background: ${BG};
  color: ${INK};
  min-height: 100vh;
  overflow: hidden;
  padding: 0 5%;
}

.ks-inner {
  max-width: 1400px;
  margin: 0 auto;
}

.ks-topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24px 0;
  border-bottom: 1px solid ${RULE};
}

.ks-back {
  border: 0;
  background: none;
  color: ${INK};
  font: 10px ${mono};
  letter-spacing: .13em;
  cursor: pointer;
}

.ks-label {
  font: 10px ${mono};
  letter-spacing: .17em;
  color: ${ACCENT};
  text-transform: uppercase;
}

.ks-hero {
  min-height: 690px;
  display: grid;
  grid-template-columns: .9fr 1.1fr;
  gap: 6%;
  align-items: center;
  padding: 75px 0 95px;
}

.ks-hero-title {
  font: 400 clamp(65px, 8.5vw, 125px)/.91 ${serif};
  letter-spacing: -.065em;
  margin: 35px 0;
}

.ks-hero-title em {
  color: ${ACCENT};
  font-weight: 400;
}

.ks-hero-copy {
  font: 15px/1.8 ${sans};
  color: ${MUTED};
  max-width: 420px;
}

.ks-hero-image {
  position: relative;
  padding: 0 14px 14px 0;
}

.ks-hero-image:before {
  content: '';
  position: absolute;
  right: 0;
  top: -14px;
  width: 85px;
  height: 85px;
  border-top: 1px solid ${GOLD};
  border-right: 1px solid ${GOLD};
}

.ks-hero-image:after {
  content: '';
  position: absolute;
  left: -14px;
  bottom: 0;
  width: 85px;
  height: 85px;
  border-left: 1px solid ${GOLD};
  border-bottom: 1px solid ${GOLD};
  pointer-events: none;
}

.ks-hero-image img {
  width: 100%;
  display: block;
  position: relative;
  z-index: 1;
  object-fit: cover;
}

.ks-image-caption {
  position: absolute;
  z-index: 2;
  bottom: 28px;
  left: 15px;
  background: ${BG};
  padding: 12px 18px;
  font: 9px ${mono};
  letter-spacing: .12em;
}

.ks-meta {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  border-top: 1px solid ${RULE};
  border-bottom: 1px solid ${RULE};
  padding: 28px 0;
  gap: 20px;
}

.ks-meta strong {
  display: block;
  font: 14px ${sans};
  font-weight: 500;
  margin-top: 12px;
}

.ks-section {
  padding: 115px 0;
  border-bottom: 1px solid ${RULE};
}

.ks-section-heading {
  font: 400 clamp(43px, 6vw, 78px)/1.04 ${serif};
  letter-spacing: -.045em;
  margin: 28px 0;
}

.ks-section-heading em {
  color: ${ACCENT};
}

.ks-two-col {
  display: grid;
  grid-template-columns: .8fr 1.2fr;
  gap: 10%;
  align-items: start;
}

.ks-body {
  color: ${MUTED};
  font: 15px/1.9 ${sans};
  max-width: 650px;
}

.ks-brief-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
  margin-top: 60px;
}

.ks-brief-card {
  border-top: 1px solid ${RULE};
  padding-top: 20px;
}

.ks-brief-card h3 {
  font: 26px ${serif};
  font-weight: 400;
  margin: 18px 0 12px;
}

.ks-brief-card p {
  font: 13px/1.8 ${sans};
  color: ${MUTED};
}

.ks-challenge {
  background: ${INK};
  color: ${BG};
  margin: 0 -5.56%;
  padding: 110px 5.56%;
}

.ks-challenge .ks-body {
  color: #BDB4AA;
}

.ks-brand-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 35px;
  align-items: stretch;
  margin-top: 55px;
}

.ks-logo-panel {
  background: ${NAVY};
  min-height: 430px;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 35px;
}

.ks-logo-panel img {
  width: 100%;
  max-width: 390px;
  object-fit: contain;
}

.ks-brand-notes {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 26px;
}

.ks-brand-note {
  padding-bottom: 20px;
  border-bottom: 1px solid ${RULE};
}

.ks-brand-note h3 {
  font: 25px ${serif};
  font-weight: 400;
  margin: 0 0 10px;
}

.ks-brand-note p {
  color: ${MUTED};
  font: 13px/1.8 ${sans};
  margin: 0;
}

.ks-palette {
  display: flex;
  gap: 12px;
  margin-top: 15px;
}

.ks-swatch {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  border: 1px solid #D0C6B9;
}

.ks-wireframe {
  width: 100%;
  display: block;
  margin-top: 45px;
  border: 1px solid ${RULE};
}

.ks-process-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;
  margin-top: 55px;
}

.ks-process-card {
  padding: 25px 18px;
  border-top: 1px solid ${RULE};
  background: rgba(255,255,255,.24);
}

.ks-process-card h3 {
  font: 23px ${serif};
  font-weight: 400;
  margin: 30px 0 10px;
}

.ks-process-card p {
  color: ${MUTED};
  font: 12px/1.8 ${sans};
}

.ks-builder {
  background: #E9E0D5;
  padding: 65px;
  margin-top: 50px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
}

.ks-builder-title {
  font: 400 clamp(40px, 5vw, 68px)/1 ${serif};
  margin: 20px 0;
}

.ks-builder-title em { color: ${ACCENT}; }

.ks-builder-option {
  display: flex;
  justify-content: space-between;
  gap: 15px;
  padding: 18px 0;
  border-bottom: 1px solid #CFC4B6;
  font: 11px ${mono};
  letter-spacing: .06em;
}

.ks-builder-option span:last-child {
  color: ${ACCENT};
}

.ks-final-image {
  width: 100%;
  display: block;
  margin-top: 45px;
}

.ks-footer {
  padding: 45px 0;
  display: flex;
  justify-content: space-between;
  gap: 20px;
  font: 10px ${mono};
  letter-spacing: .1em;
  color: ${MUTED};
}

@media(max-width: 980px) {
  .ks-hero {
    min-height: auto;
    grid-template-columns: 1fr;
    gap: 55px;
    padding: 72px 0 82px;
  }

  .ks-hero > div:first-child {
    max-width: 720px;
  }

  .ks-hero-image {
    width: min(100%, 820px);
    margin: 0 auto;
  }

  .ks-two-col,
  .ks-brand-grid,
  .ks-builder {
    grid-template-columns: 1fr;
  }

  .ks-brief-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ks-process-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .ks-section {
    padding: 88px 0;
  }

  .ks-challenge {
    padding-top: 88px;
    padding-bottom: 88px;
  }

  .ks-builder {
    padding: 44px;
  }
}

.ks-logo-lockup {
  color: ${GOLD};
  text-align: center;
  font-family: ${serif};
}

.ks-logo-lockup span {
  display: block;
  margin-bottom: 14px;
  font: 18px ${mono};
  letter-spacing: .16em;
}

.ks-logo-lockup strong {
  display: block;
  font-size: clamp(42px, 6vw, 78px);
  font-weight: 400;
  letter-spacing: -.04em;
}

.ks-logo-lockup small {
  display: block;
  margin-top: 12px;
  font: 9px ${mono};
  letter-spacing: .22em;
}

@media(max-width: 760px) {
  .ks-page {
    padding-inline: 4.5%;
  }

  .ks-topbar {
    align-items: flex-start;
    gap: 18px;
  }

  .ks-topbar .ks-label {
    max-width: 145px;
    text-align: right;
    line-height: 1.5;
  }

  .ks-hero {
    grid-template-columns: 1fr;
    gap: 45px;
    padding: 65px 0;
  }

  .ks-hero-title { font-size: clamp(54px, 16vw, 88px); }
  .ks-meta { grid-template-columns: 1fr; gap: 25px; }
  .ks-two-col, .ks-brand-grid, .ks-builder { grid-template-columns: 1fr; }
  .ks-brief-grid { grid-template-columns: 1fr; }
  .ks-process-grid { grid-template-columns: 1fr 1fr; }
  .ks-section { padding: 75px 0; }
  .ks-challenge { padding: 75px 5.56%; }
  .ks-builder { padding: 28px 20px; }
  .ks-logo-panel { min-height: 300px; }
  .ks-footer { flex-direction: column; }

  .ks-image-caption {
    bottom: 18px;
    left: 8px;
    padding: 9px 12px;
  }

  .ks-challenge {
    margin-left: -4.72%;
    margin-right: -4.72%;
    padding-left: 4.72%;
    padding-right: 4.72%;
  }
}

@media(max-width: 420px) {
  .ks-process-grid { grid-template-columns: 1fr; }
  .ks-topbar { flex-direction: column; }
  .ks-topbar .ks-label { max-width: none; text-align: left; }
  .ks-section { padding: 62px 0; }
  .ks-challenge { padding-top: 62px; padding-bottom: 62px; }
  .ks-section-heading { font-size: clamp(38px, 12vw, 54px); }
  .ks-builder-option { align-items: flex-start; flex-direction: column; gap: 7px; }
  .ks-palette { flex-wrap: wrap; }
}
`

export default function KunwarikaCaseStudy() {
  const navigate = useNavigate()

  return (
    <main className="ks-page">
      <style>{css}</style>

      <div className="ks-inner">

        {/* TOP NAVIGATION */}
        <header className="ks-topbar">
          <button className="ks-back" onClick={() => navigate('/')}>
            ← BACK TO PORTFOLIO
          </button>
          <span className="ks-label">SELECTED PROJECT / 2026</span>
        </header>

        {/* 01 — OPENING */}
        <section className="ks-hero">
          <div>
            <p className="ks-label">01 / BRANDING × UI/UX DESIGN</p>

            <h1 className="ks-hero-title">
              A Royal
              <br />
              <em>Heritage,</em>
              <br />
              Reimagined.
            </h1>

            <p className="ks-hero-copy">
              Bringing the timeless elegance of traditional
              Rajputi Poshak into a refined digital experience.
              A brand identity and shopping journey created
              for Kunwarika.
            </p>

            <p className="ks-label" style={{ marginTop: 45 }}>
              BRAND IDENTITY · E-COMMERCE · CUSTOMISATION
            </p>
          </div>

          <div className="ks-hero-image">
            <img src={kunwarikaImage} alt="Kunwarika Rajputi Poshak website homepage" />
            <div className="ks-image-caption">
              THE WORLD OF KUNWARIKA
            </div>
          </div>
        </section>

        {/* PROJECT INFORMATION */}
        <section className="ks-meta">
          <div>
            <p className="ks-label">MY ROLE</p>
            <strong>UI/UX Designer & Brand Identity</strong>
          </div>
          <div>
            <p className="ks-label">PROJECT TYPE</p>
            <strong>Client Project</strong>
          </div>
          <div>
            <p className="ks-label">DELIVERABLES</p>
            <strong>Branding · Website · User Flow</strong>
          </div>
        </section>

        {/* 02 — CLIENT BRIEF */}
        <section className="ks-section">
          <div className="ks-two-col">
            <div>
              <p className="ks-label">02 / THE CLIENT BRIEF</p>
            </div>

            <div>
              <h2 className="ks-section-heading">
                A vision rooted in
                <br />
                <em>royal heritage.</em>
              </h2>

              <p className="ks-body">
                The client approached with a vision to establish
                Kunwarika as a premium digital destination for
                traditional Rajputi Poshak. The brief was to
                create a royal website experience and a distinctive
                brand identity that reflects the beauty of this
                traditional attire.
              </p>
            </div>
          </div>

          <div className="ks-brief-grid">
            <div className="ks-brief-card">
              <p className="ks-label">01 / BRAND</p>
              <h3>Royal Identity</h3>
              <p>
                Create a recognisable visual identity that
                communicates a premium and heritage-inspired brand.
              </p>
            </div>

            <div className="ks-brief-card">
              <p className="ks-label">02 / EXPERIENCE</p>
              <h3>Digital Presence</h3>
              <p>
                Design a refined website experience for discovering
                and exploring traditional Poshak.
              </p>
            </div>

            <div className="ks-brief-card">
              <p className="ks-label">03 / AUDIENCE</p>
              <h3>Poshak Customers</h3>
              <p>
                Create an experience for customers interested in
                traditional Rajputi Poshak.
              </p>
            </div>
          </div>
        </section>

        {/* 03 — CHALLENGE */}
        <section className="ks-challenge">
          <div className="ks-inner">
            <p className="ks-label">03 / THE DESIGN CHALLENGE</p>

            <h2 className="ks-section-heading">
              How might we bring
              <br />
              <em>tradition and personalisation</em>
              <br />
              into one digital experience?
            </h2>

            <p className="ks-body">
              The experience needed to do more than present
              traditional outfits. It also needed to make
              personalisation approachable through a guided
              Poshak Builder, where customers could make
              selections and preview their creation.
            </p>
          </div>
        </section>

        {/* 04 — BRAND IDENTITY */}
        <section className="ks-section">
          <p className="ks-label">04 / THE BRAND IDENTITY</p>

          <h2 className="ks-section-heading">
            Giving Kunwarika
            <br />
            its <em>royal identity.</em>
          </h2>

          <p className="ks-body">
            I created the logo and brand identity for Kunwarika,
            drawing the visual direction from royal heritage
            and the elegance of traditional Rajputi Poshak.
          </p>

          <div className="ks-brand-grid">
            <div className="ks-logo-panel">
              <div className="ks-logo-lockup" aria-label="Kunwarika brand logo">
                <span>×</span>
                <strong>Kunwarika</strong>
                <small>RAJPUTI POSHAK</small>
              </div>
            </div>

            <div className="ks-brand-notes">
              <div className="ks-brand-note">
                <p className="ks-label">01 / LOGO DESIGN</p>
                <h3>A distinctive royal mark.</h3>
                <p>
                  The identity brings together a decorative
                  monogram and the Kunwarika wordmark.
                </p>
              </div>

              <div className="ks-brand-note">
                <p className="ks-label">02 / VISUAL LANGUAGE</p>
                <h3>Heritage with refinement.</h3>
                <p>
                  Ornamental detailing and elegant typography
                  create the visual character of the brand.
                </p>
              </div>

              <div className="ks-brand-note">
                <p className="ks-label">03 / COLOUR DIRECTION</p>
                <h3>A royal colour expression.</h3>
                <div className="ks-palette">
                  <div className="ks-swatch" style={{ background: '#101F3C' }} />
                  <div className="ks-swatch" style={{ background: '#C7A568' }} />
                  <div className="ks-swatch" style={{ background: '#F4EFE8' }} />
                  <div className="ks-swatch" style={{ background: '#171512' }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 05 — UX STRATEGY */}
        <section className="ks-section">
          <p className="ks-label">05 / EXPERIENCE STRATEGY</p>

          <h2 className="ks-section-heading">
            Planning the
            <br />
            <em>customer journey.</em>
          </h2>

          <p className="ks-body">
            The homepage structure was planned to introduce
            the brand, help customers explore collections,
            discover Poshak and enter the customisation journey.
          </p>

          <img
            className="ks-wireframe"
            src={kunwarikaWireframe}
            alt="Kunwarika homepage wireframe"
          />

          <div className="ks-process-grid">
            {[
              ['01', 'Hero', 'Introduce the brand and its collection.'],
              ['02', 'Heritage', 'Communicate the story behind Kunwarika.'],
              ['03', 'Collections', 'Organise Poshak discovery.'],
              ['04', 'Builder', 'Introduce the customisation experience.'],
            ].map(([number, title, description]) => (
              <div className="ks-process-card" key={number}>
                <p className="ks-label">{number}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 06 — POSHAK BUILDER */}
        <section className="ks-section">
          <p className="ks-label">06 / THE SIGNATURE EXPERIENCE</p>

          <h2 className="ks-section-heading">
            Your Poshak.
            <br />
            <em>Your choices.</em>
          </h2>

          <p className="ks-body">
            The Poshak Builder introduces a guided, step-by-step
            customisation experience. Customers can explore
            different components, make selections and see their
            Poshak through a live preview.
          </p>

          <div className="ks-builder">
            <div>
              <p className="ks-label">THE POSHAK BUILDER</p>
              <h3 className="ks-builder-title">
                Create Your
                <br />
                <em>Poshak.</em>
              </h3>

              <p className="ks-body">
                A personalised journey that brings customer
                choices together into one visual experience.
              </p>
            </div>

            <div>
              {[
                ['01', 'KANCHLI', 'Choose a style'],
                ['02', 'GHAGHRA', 'Select a silhouette'],
                ['03', 'ODHNI', 'Explore drape styles'],
                ['04', 'COLOUR', 'Choose a colour'],
                ['05', 'FIT', 'Enter measurements'],
              ].map(([number, title, description]) => (
                <div className="ks-builder-option" key={number}>
                  <span>{number} / {title}</span>
                  <span>{description}</span>
                </div>
              ))}

              <p className="ks-label" style={{ marginTop: 25 }}>
                LIVE POSHAK PREVIEW
              </p>
            </div>
          </div>
        </section>

        {/* 07 — FINAL WEBSITE */}
        <section className="ks-section">
          <p className="ks-label">07 / THE FINAL DIGITAL EXPERIENCE</p>

          <h2 className="ks-section-heading">
            The world of
            <br />
            <em>Kunwarika.</em>
          </h2>

          <p className="ks-body">
            A complete digital experience bringing the brand
            identity, heritage storytelling, product discovery
            and Poshak customisation together.
          </p>

          <img
            className="ks-final-image"
            src={kunwarikaImage}
            alt="Kunwarika final website design"
          />
        </section>

        {/* 08 — REFLECTION */}
        <section className="ks-section">
          <p className="ks-label">08 / REFLECTION</p>

          <h2 className="ks-section-heading">
            More than a website.
            <br />
            <em>A digital identity.</em>
          </h2>

          <p className="ks-body">
            This project brought together brand identity and
            user experience design. It gave me the opportunity
            to explore how traditional fashion can be presented
            through a contemporary digital experience.
          </p>
        </section>

        <footer className="ks-footer">
          <span>KUNWARIKA — CASE STUDY</span>
          <button className="ks-back" onClick={() => navigate('/')}>
            BACK TO PORTFOLIO ↑
          </button>
        </footer>

      </div>
    </main>
  )
}
