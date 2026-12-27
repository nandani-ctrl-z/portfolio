import { useEffect, useRef, useState } from 'react'
import './kunwarikaCaseStudy.css'

import heroImg from '@/imports/hero.webp'
import builderImg from '@/imports/builder.webp'
import collectionsImg from '@/imports/collections.webp'

const PARTS = ['Kanchli', 'Ghaghra', 'Odhni', 'Colour', 'Fit']
const FLOW = ['Homepage', 'Heritage story', 'Collections', 'Product detail', 'Poshak Builder', 'Review and order']
const COLOURS = [
  ['#F5EFE4', 'Ivory'], ['#071A38', 'Royal navy'], ['#C99A45', 'Antique gold'],
  ['#E7DCCB', 'Light sand'], ['#CBBFA8', 'Taupe'], ['#8A8175', 'Warm grey'],
]

const Shot = ({ src, cap }: { src: string; cap: string }) => (
  <figure className="art">
    <img src={src} alt={cap} />
    <figcaption>{cap}</figcaption>
  </figure>
)

/* Har section ka apna card: kram SECTIONS jaisa hi rakhein */
const SECTIONS = [
  {
    title: 'Overview',
    lead: 'Kunwarika brings Rajputi Poshak online for the modern woman.',
    points: [
      ['The brand', 'A heritage collection rooted in Rajasthan.'],
      ['The experience', 'Discover the story, browse collections and build a poshak.'],
    ],
    card: <Shot src={heroImg} cap="Homepage: the first impression" />,
  },
  {
    title: 'Problem',
    lead: 'A Rajputi Poshak is chosen in parts, but a single product listing hides those choices.',
    points: [
      ['Hard to picture', 'Shoppers cannot see how the pieces come together.'],
      ['Many decisions', 'Choosing everything at once can feel confusing.'],
    ],
    card: (
      <div className="art">
        <h4>One poshak, five choices</h4>
        <ol className="parts">{PARTS.map(p => <li key={p}>{p}</li>)}</ol>
      </div>
    ),
  },
  {
    title: 'Process',
    lead: 'I mapped the journey in FigJam, designed in Figma and built the site in React.',
    points: [
      ['Story first', 'Trust in the craft comes before choosing.'],
      ['Explore, then customise', 'Browsing leads into the builder and order review.'],
    ],
    card: (
      <div className="art">
        <h4>User journey</h4>
        <ol className="flow">{FLOW.map(f => <li key={f}>{f}</li>)}</ol>
      </div>
    ),
  },
  {
    title: 'Visual direction',
    lead: 'Royal, but contemporary: a calm base with restrained accents.',
    points: [
      ['Typography', 'Elegant serif headings with simple body text.'],
      ['Imagery', 'Warm light, natural texture and architectural framing.'],
      ['Motion', 'Gentle loading, scroll, hover and page transitions.'],
    ],
    card: (
      <div className="art">
        <h4>Colour palette</h4>
        <div className="swatches">
          {COLOURS.map(([hex, name]) => (
            <div key={hex}><i style={{ background: hex }} /><b>{name}</b><span>{hex}</span></div>
          ))}
        </div>
      </div>
    ),
  },
  {
    title: 'Collections',
    lead: 'Four collections organised around the occasion.',
    points: [
      ['Bridal', 'Ceremonial splendour.'],
      ['Festive', 'Occasion and celebration.'],
      ['Signature', 'The house canon.'],
      ['Everyday', 'Refined daily wear.'],
    ],
    card: <Shot src={collectionsImg} cap="Collections: arch frames and clear categories" />,
  },
  {
    title: 'Poshak Builder',
    lead: 'A guided builder that turns one big decision into five small ones.',
    points: [
      ['Visible progress', 'A step line shows where the shopper is.'],
      ['Visual choices', 'Each step offers photo options.'],
      ['Clear expectation', 'Delivery in 8 to 10 weeks is stated upfront.'],
    ],
    card: <Shot src={builderImg} cap="Poshak Builder: step-by-step customisation" />,
  },
]

/* collections.webp mein se teen photos ka hissa (naam, horizontal position) */
const ARCHES = [['Bridal', '15%'], ['Festive', '40.4%'], ['Signature', '62%']]

const clamp = (v: number) => Math.min(1, Math.max(0, v))

export default function KunwarikaCaseStudy() {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState(0)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      let next = 0
      ref.current?.querySelectorAll('.panel').forEach((el, i) => {
        if (i) next += clamp((vh * 0.8 - el.getBoundingClientRect().top) / (vh * 0.6))
      })
      setPos(next)
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  const n = Math.min(Math.floor(pos), SECTIONS.length - 2)
  const turn = pos - n
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const transform = still
    ? `rotateY(${turn > 0.5 ? 180 : 0}deg)`
    : `rotateZ(${3 - Math.sin(turn * Math.PI) * 7}deg) rotateY(${turn * 180}deg)`

  return (
    <div className="kw">
      <header className="hero">
        <div>
        <p>UI/UX design, branding and e-commerce</p>
        <h1>Kunwarika</h1>
        <p className="lead">A digital heritage experience celebrating the timeless elegance of Rajputi Poshak.</p>
        <dl>
          <div><dt>Role</dt><dd>UI/UX Designer</dd></div>
          <div><dt>Year</dt><dd>2025</dd></div>
          <div><dt>Tools</dt><dd>Figma, FigJam, React</dd></div>
        </dl>
        </div>
        <div className="arches">
          {ARCHES.map(([name, x]) => (
            <div key={name}>
              <i role="img" aria-label={`${name} collection`} style={{ backgroundImage: `url(${collectionsImg})`, backgroundPositionX: x }} />
              <span>{name}</span>
            </div>
          ))}
        </div>
      </header>

      <div className="journey" ref={ref}>
        <div>
          {SECTIONS.map((s, i) => (
            <section key={s.title} className="panel">
              <span className="no">0{i + 1}</span>
              <h2>{s.title}</h2>
              <p className="big">{s.lead}</p>
              <ul>{s.points.map(([t, d]) => <li key={t}><b>{t}</b>{d}</li>)}</ul>
              <div className="inline">{s.card}</div>
            </section>
          ))}
        </div>
        <div className="side" aria-hidden="true">
          <div className="card">
            <div className="flip" style={{ transform }}>
              <div className="face">{SECTIONS[n].card}</div>
              <div className="face back">{SECTIONS[n + 1].card}</div>
            </div>
          </div>
        </div>
      </div>

      <section className="end">
        <h2>Next steps</h2>
        <ol>
          <li>Test the builder with real shoppers.</li>
          <li>Add a live summary of selections.</li>
          <li>Guide measurements more clearly.</li>
        </ol>
      </section>
    </div>
  )
}