import { useEffect, useRef, useState } from 'react'
import './CreativeCompanion.css'

type MotionMode = 'pending' | 'follow' | 'static'

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

export default function CreativeCompanion() {
  const companionRef = useRef<HTMLDivElement>(null)
  const reactionTimer = useRef<number | null>(null)
  const [mode, setMode] = useState<MotionMode>('pending')
  const [reactionId, setReactionId] = useState(0)
  const [bubbleVisible, setBubbleVisible] = useState(false)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const coarsePointer = window.matchMedia('(hover: none), (pointer: coarse)')

    const updateMode = () => {
      setMode(reducedMotion.matches || coarsePointer.matches ? 'static' : 'follow')
    }

    updateMode()
    reducedMotion.addEventListener('change', updateMode)
    coarsePointer.addEventListener('change', updateMode)

    return () => {
      reducedMotion.removeEventListener('change', updateMode)
      coarsePointer.removeEventListener('change', updateMode)
    }
  }, [])

  useEffect(() => {
    if (mode !== 'follow') return

    const element = companionRef.current
    if (!element) return

    const current = {
      x: Math.max(12, window.innerWidth - 122),
      y: Math.max(90, window.innerHeight * 0.55),
    }
    const target = { ...current }
    const velocity = { x: 0, y: 0 }
    let frame = 0
    let hasPointer = false
    let moving = false

    const moveTarget = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return

      hasPointer = true
      const offsetX = event.clientX > window.innerWidth * 0.72 ? -104 : 34
      const offsetY = event.clientY > window.innerHeight * 0.72 ? -118 : 28

      target.x = clamp(event.clientX + offsetX, 10, window.innerWidth - 108)
      target.y = clamp(event.clientY + offsetY, 74, window.innerHeight - 130)
    }

    const keepInViewport = () => {
      target.x = clamp(target.x, 10, window.innerWidth - 108)
      target.y = clamp(target.y, 74, window.innerHeight - 130)
    }

    const animate = () => {
      const pull = hasPointer ? 0.075 : 0.035
      velocity.x = (velocity.x + (target.x - current.x) * pull) * 0.76
      velocity.y = (velocity.y + (target.y - current.y) * pull) * 0.76
      current.x += velocity.x
      current.y += velocity.y

      const tilt = clamp(velocity.x * 0.65, -9, 9)
      const headTilt = clamp(velocity.x * 0.9, -10, 10)
      const bodyShift = clamp(velocity.y * 0.12, -2.5, 2.5)
      const eyeX = clamp((target.x - current.x) * 0.035, -2.3, 2.3)
      const eyeY = clamp((target.y - current.y) * 0.025, -1.6, 1.6)
      const isMoving = Math.hypot(velocity.x, velocity.y) > 0.42

      element.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`
      element.style.setProperty('--companion-tilt', `${tilt}deg`)
      element.style.setProperty('--head-tilt', `${headTilt}deg`)
      element.style.setProperty('--body-shift', `${bodyShift}px`)
      element.style.setProperty('--eye-x', `${eyeX}px`)
      element.style.setProperty('--eye-y', `${eyeY}px`)
      element.dataset.bubbleSide = current.x < 190 ? 'right' : 'left'
      if (moving !== isMoving) {
        moving = isMoving
        element.dataset.moving = String(isMoving)
      }

      frame = requestAnimationFrame(animate)
    }

    window.addEventListener('pointermove', moveTarget, { passive: true })
    window.addEventListener('resize', keepInViewport)
    frame = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', moveTarget)
      window.removeEventListener('resize', keepInViewport)
    }
  }, [mode])

  useEffect(() => {
    const reactToClick = () => {
      if (reactionTimer.current) window.clearTimeout(reactionTimer.current)
      setReactionId(id => id + 1)
      setBubbleVisible(true)
      reactionTimer.current = window.setTimeout(() => {
        setBubbleVisible(false)
      }, 1650)
    }

    document.addEventListener('click', reactToClick, true)
    return () => {
      document.removeEventListener('click', reactToClick, true)
      if (reactionTimer.current) window.clearTimeout(reactionTimer.current)
    }
  }, [])

  return (
    <div
      ref={companionRef}
      className={`creative-companion companion-${mode}`}
      aria-hidden={!bubbleVisible}
    >
      {bubbleVisible && (
        <div className="companion-bubble" key={`bubble-${reactionId}`} role="status">
          Ooo, this one!
        </div>
      )}

      <div
        className={`companion-character ${reactionId > 0 ? 'is-reacting' : ''}`}
        key={`character-${reactionId}`}
      >
        <svg
          viewBox="0 0 96 122"
          aria-label="A curious illustrated young girl creative companion"
          role="img"
        >
          <g className="companion-shadow">
            <ellipse cx="48" cy="116" rx="24" ry="4" />
          </g>

          <g className="companion-legs">
            <g className="companion-leg companion-leg-left">
              <path d="M39 106 Q38 113 35 117" />
              <path className="companion-shoe" d="M35 117 Q29 117 28 120 Q34 122 39 119" />
            </g>
            <g className="companion-leg companion-leg-right">
              <path d="M57 106 Q58 113 61 117" />
              <path className="companion-shoe" d="M61 117 Q67 117 69 120 Q62 122 57 119" />
            </g>
          </g>

          <g className="companion-body-rig">
            <g className="companion-body">
              <path
                className="companion-smock"
                d="M34 65 C29 75 25 96 25 110 C37 116 59 116 71 109 C70 93 66 74 59 65 Z"
              />
              <path className="companion-pocket" d="M41 91 Q48 96 55 91 L54 105 Q48 109 42 105 Z" />
              <path className="companion-scarf" d="M37 65 Q48 75 60 64 L57 76 L48 72 L40 77 Z" />
              <path className="companion-collar" d="M36 67 Q41 74 48 70 Q54 74 61 66" />
              <path className="companion-waist" d="M29 88 Q48 92 68 87" />
              <path className="companion-pleats" d="M35 91 L33 108 M48 92 L48 111 M61 91 L65 107" />
            </g>
          </g>

          <g className="companion-head-rig">
            <g className="companion-head">
              <path
                className="companion-hair-back"
                d="M27 31 C19 42 20 63 29 75 C35 79 39 74 39 67 C31 62 29 53 30 43 C31 31 27 31 27 31 Z M67 29 C77 39 77 60 67 74 C61 79 57 73 58 65 C66 58 68 48 66 39 Z"
              />
              <g className="companion-ponytail">
                <path d="M67 25 C78 18 87 24 84 34 C82 42 73 45 68 37 C73 35 75 29 67 25 Z" />
                <g className="companion-hair-bow">
                  <path d="M68 25 C63 20 59 23 61 28 C64 31 67 29 69 27 Z" />
                  <path d="M69 25 C74 20 78 23 76 28 C73 31 70 29 68 27 Z" />
                  <circle cx="68.5" cy="26.5" r="2" />
                </g>
              </g>
              <path
                className="companion-face"
                d="M27 37 C28 19 39 11 53 13 C68 15 75 30 70 47 C67 60 58 68 46 68 C33 67 25 55 27 37 Z"
              />
              <path className="companion-ear" d="M25 42 C18 39 18 51 26 52" />
              <path className="companion-ear" d="M70 40 C77 38 77 50 69 51" />
              <path className="companion-hair" d="M27 39 C27 21 39 12 53 14 C67 15 73 26 71 39 C62 36 56 29 52 22 C47 31 38 37 27 39 Z" />
            </g>

            <g className="companion-beret">
              <path d="M28 22 C32 6 59 1 70 16 C58 19 43 23 28 22 Z" />
              <path d="M49 7 C48 2 54 1 56 6" />
            </g>

            <g className="companion-brows">
              <path d="M34 36 Q39 33 43 35" />
              <path d="M52 35 Q57 32 61 35" />
            </g>

            <g className="companion-eyes">
              <g className="companion-eye">
                <path d="M34 42 Q39 37 44 42" />
                <circle cx="39" cy="42" r="2.2" />
              </g>
              <g className="companion-eye">
                <path d="M51 42 Q56 37 61 42" />
                <circle cx="56" cy="42" r="2.2" />
              </g>
            </g>

            <g className="companion-lashes">
              <path d="M34 40 L31 38 M43 40 L46 38" />
              <path d="M52 40 L49 38 M61 40 L64 38" />
            </g>
            <path className="companion-nose" d="M48 43 L46 49 L50 49" />
            <path className="companion-mouth" d="M41 54 Q48 61 56 53 Q49 64 41 54 Z" />
            <path className="companion-cheek" d="M31 51 L37 50 M59 51 L66 50" />
            <ellipse className="companion-blush" cx="34" cy="52" rx="4" ry="2" />
            <ellipse className="companion-blush" cx="63" cy="52" rx="4" ry="2" />
          </g>

          <g className="companion-arm companion-arm-left">
            <path d="M33 74 Q20 79 19 94" />
            <path d="M19 94 Q17 100 22 103" />
          </g>
          <g className="companion-arm companion-arm-right">
            <path d="M62 74 Q73 78 75 90" />
            <path className="companion-pencil" d="M74 92 L88 69" />
            <path className="companion-pencil-tip" d="M88 69 L91 64 L87 67 Z" />
          </g>

          <g className="companion-sparkles">
            <path d="M82 45 L84 50 L89 52 L84 54 L82 60 L80 54 L75 52 L80 50 Z" />
            <circle cx="84" cy="37" r="1.7" />
          </g>
        </svg>
      </div>
    </div>
  )
}
