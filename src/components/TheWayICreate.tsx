
import './TheWayICreate.css'
import { useEffect, useRef } from 'react'
import discoverProcessImage from '@/imports/discover-process.png'
import defineProcessImage from '@/imports/define-process.png'
import exploreProcessImage from '@/imports/explore-process.png'
import createProcessImage from '@/imports/create-process.png'

const steps = [
  {
    number: '01',
    title: 'Discover',
    subtitle: 'Before designing, I understand the people.',
    description:
      'I explore their needs, behaviours and everyday challenges.',
     
    
  } ,
  {
    number: '02',
    title: 'Define',
    subtitle: 'Find the problem before the solution.',
    description:
      'I organise my research and identify what the design needs to solve.',
   
  },
  {
    number: '03',
    title: 'Explore',
    subtitle: 'Turn thoughts into ideas.',
    description:
      'I experiment with layouts, wireframes and different design directions.',
    
    
  },
  {
    number: '04',
    title: 'Create',
    subtitle: 'Bring the best idea to life.',
    description:
      'I transform ideas into polished interfaces and interactive prototypes.',
    
  }
]

function DiscoverVisual() {
  return (
    <div className="discover-scene">
      <div className="discover-image-frame">
        <img
          src={discoverProcessImage}
          alt="Designer interviewing a user and discussing research observations"
        />
      </div>
      <div className="discover-float-card discover-interview-card">
        <span>USER INTERVIEWS</span>
        <strong>06 conversations</strong>
        <small>Listening for patterns</small>
      </div>
      <div className="discover-float-card discover-insight-card">
        <span>KEY INSIGHT</span>
        <strong>Clarity builds confidence.</strong>
      </div>
      <div className="discover-float-card discover-focus-card">
        <span>RESEARCH FOCUS</span>
        <small>Needs · Behaviours · Context</small>
      </div>
      <div className="discover-caption">
        LISTEN · OBSERVE · UNDERSTAND
      </div>
    </div>
  )
}

function DefineVisual() {
  return (
    <div className="define-scene">
      <div className="define-image-frame">
        <img
          src={defineProcessImage}
          alt="Research synthesis board with affinity mapping, journey map and interview notes"
        />
      </div>
      <div className="define-float-card define-synthesis-card">
        <span>SYNTHESIS</span>
        <strong>24 notes clustered</strong>
        <small>Patterns across interviews</small>
      </div>
      <div className="define-float-card define-problem-card">
        <span>PROBLEM STATEMENT</span>
        <strong>Users need a simpler way to decide.</strong>
      </div>
      <div className="define-float-card define-direction-card">
        <span>DESIGN DIRECTION</span>
        <small>Simplify · Compare · Decide</small>
      </div>
      <div className="define-caption">
        THINK · ORGANISE · FIND CLARITY
      </div>
    </div>
  )
}

function ExploreVisual() {
  return (
    <div className="explore-scene">
      <div className="explore-image-frame">
        <img
          src={exploreProcessImage}
          alt="Interface concepts, wireframes and user-flow explorations across devices"
        />
      </div>
      <div className="explore-float-card explore-ideas-card">
        <span>IDEATION</span>
        <strong>03 directions explored</strong>
        <small>Different ways to solve it</small>
      </div>
      <div className="explore-float-card explore-wireframe-card">
        <span>WIREFRAME</span>
        <strong>Low-fidelity flow ready.</strong>
      </div>
      <div className="explore-float-card explore-flow-card">
        <span>USER FLOW</span>
        <small>Enter · Explore · Decide</small>
      </div>
      <div className="explore-tag">SKETCH · TEST · ITERATE</div>
    </div>
  )
}

function CreateVisual() {
  return (
    <div className="create-scene">
      <div className="create-image-frame">
        <img
          src={createProcessImage}
          alt="Polished high-fidelity fashion ecommerce interface"
        />
      </div>
      <div className="create-float-card create-visual-card">
        <span>VISUAL DESIGN</span>
        <strong>Polished interface</strong>
        <small>Clear, elegant and usable</small>
      </div>
      <div className="create-float-card create-system-card">
        <span>DESIGN SYSTEM</span>
        <strong>12 reusable components.</strong>
      </div>
      <div className="create-float-card create-prototype-card">
        <span>PROTOTYPE</span>
        <small>Refine · Connect · Validate</small>
      </div>
      <div className="create-caption">DESIGN · DETAIL · DELIVER</div>
    </div>
  )
}

const visuals = [
  DiscoverVisual,
  DefineVisual,
  ExploreVisual,
  CreateVisual
]

export default function TheWayICreate() {
  const journeyRef = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const lightRef = useRef<SVGCircleElement>(null)
  const glowRef = useRef<SVGCircleElement>(null)

  useEffect(() => {
    const journey = journeyRef.current
    const path = pathRef.current
    const light = lightRef.current
    const glow = glowRef.current

    if (!journey || !path || !light || !glow) return

    const updateLight = () => {
      const rect = journey.getBoundingClientRect()
      const viewportPoint = window.innerHeight * 0.52

      const progress = Math.max(
        0,
        Math.min(1, (viewportPoint - rect.top) / rect.height)
      )

      const pathLength = path.getTotalLength()
      const point = path.getPointAtLength(progress * pathLength)

      light.setAttribute('cx', String(point.x))
      light.setAttribute('cy', String(point.y))
      glow.setAttribute('cx', String(point.x))
      glow.setAttribute('cy', String(point.y))
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    const stepElements = journey.querySelectorAll('.way-step')
    stepElements.forEach((step) => observer.observe(step))

    let ticking = false

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateLight()
          ticking = false
        })
        ticking = true
      }
    }

    updateLight()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', updateLight)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', updateLight)
    }
  }, [])

  return (
    <section className="way-section">
      <div className="way-heading">
        <span>03 / THE WAY I CREATE</span>

        <h2>
          Every good design starts
          <br />
          <i>with a question.</i>
        </h2>

        <p>
          A closer look at my creative process, from understanding
          people to building a thoughtful digital experience.
        </p>
      </div>

      <div className="way-journey" ref={journeyRef}>
        <svg
          className="way-path"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="way-dot-halo">
              <stop offset="0%" stopColor="#F49A82" stopOpacity="0.78" />
              <stop offset="38%" stopColor="#E47B61" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#E47B61" stopOpacity="0" />
            </radialGradient>
          </defs>

          <path
            ref={pathRef}
            className="way-path-line"
            d="
              M 50 0
              C 90 7, 90 18, 50 25
              C 10 32, 10 43, 50 50
              C 90 57, 90 68, 50 75
              C 10 82, 10 93, 50 100
            "
          />

          <circle
            ref={glowRef}
            className="way-path-glow"
            cx="50"
            cy="0"
            r="4.2"
          />

          <circle
            ref={lightRef}
            className="way-path-light"
            cx="50"
            cy="0"
            r="0.58"
          />
        </svg>

        {steps.map((step, index) => {
          const Visual = visuals[index]

          return (
            <article
              className={`way-step ${index % 2 === 1 ? 'reverse' : ''}`}
              key={step.number}
            >
              <div className="way-step-visual">
                <div
                  className={`way-visual-panel ${
                    index === 0
                      ? 'discover-panel'
                      : index === 1
                        ? 'define-panel'
                        : index === 2
                          ? 'explore-panel'
                          : index === 3
                            ? 'create-panel'
                        : ''
                  }`}
                >
                  <span className="way-visual-index">
                    PROCESS / {step.number}
                  </span>
                  <Visual />
                </div>
              </div>

              <div className="way-step-content">
                <span className="way-step-label">
                  {step.number} / 
                </span>

                <h3>{step.title}</h3>
                <h4>{step.subtitle}</h4>
                <p>{step.description}</p>

                <span className="way-focus-title">
                  WHAT I FOCUS ON
                </span>

                
              </div>
            </article>
          )
        })}
      </div>

      <p className="way-footer">
        THINK DIFFERENTLY. DESIGN INTENTIONALLY.
      </p>
    </section>
  )
}
