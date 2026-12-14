
import { useEffect, useRef, useState } from 'react'
import './FocusRing.css'

export default function FocusRing() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5

    setTilt({
      x: -y * 12,
      y: x * 12,
    })
  }

  return (
    <section
      ref={sectionRef}
      className={`focus-section ${visible ? 'is-visible' : ''}`}
    >
      <div className="focus-heading">
        <span>MY CREATIVE IDENTITY / 01</span>
        <span>DESIGN × DEVELOPMENT</span>
      </div>

      <div
        className="focus-scene"
        onMouseMove={handleMove}
        onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      >
        <div
          className="focus-object"
          style={{
            transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          }}
        >
          <div className="focus-ring">
            <div className="focus-ring-face" />

            <div className="focus-center">
              <span className="focus-small">MY FOCUS</span>
              <strong>70<span>/</span>30</strong>
              <span className="focus-center-bottom">DESIGN FIRST.</span>
            </div>
          </div>
        </div>

        <div className="focus-legend">
          <div className="focus-item">
            <span className="focus-dot design-dot" />
            <div>
              <strong>70% — UI/UX DESIGN</strong>
              <span>Primary specialization</span>
            </div>
          </div>

          <div className="focus-item">
            <span className="focus-dot dev-dot" />
            <div>
              <strong>30% — FRONTEND DEVELOPMENT</strong>
              <span>Supporting skill</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
