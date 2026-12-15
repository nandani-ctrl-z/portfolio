import artisticPortrait from '@/imports/artistic.png'
import naturalPortrait from '@/imports/natural.png'

type SplitPortraitProps = {
  split: number
}

export default function SplitPortrait({ split }: SplitPortraitProps) {
  const BG = '#F4EFE8'
  const mono = 'JetBrains Mono, monospace'

  const transition = '500ms cubic-bezier(0.4, 0, 0.2, 1)'

  return (

<div
  className="split-portrait"
  style={{
    position: 'relative',
    width: '112%',
    maxWidth: 'none',
    aspectRatio: '407 / 613',
    margin: '0',
    left: '40%',
    transform: 'translate(-45%, 10px)',
    filter: 'drop-shadow(0 22px 28px rgba(42, 31, 23, 0.14))',
  }}
>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          background: BG,
          border: '1px solid rgba(20, 18, 16, 0.12)',
        }}
      >
        {/* REAL PHOTO — RIGHT SIDE */}
        <img
          src={naturalPortrait}
          alt="Nandani Sharma"
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center top',
            display: 'block',
          }}  
        />

        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 4,
            background:
              'linear-gradient(180deg, transparent 66%, rgba(20, 18, 16, 0.34) 100%)',
            pointerEvents: 'none',
          }}
        />

        {/* ARTISTIC PORTRAIT — LEFT SIDE */}
        <div
          style={{
            position: 'absolute',
            inset: 0, 
            overflow: 'hidden',
            clipPath: `inset(0 ${100 - split}% 0 0)`,
            transition: `clip-path ${transition}`,
            zIndex: 2,
          }}
        >
          <img
            src={artisticPortrait}  
            alt=""
            aria-hidden="true"
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: '100%',
              height: '100%',
              maxWidth: 'none',
              objectFit: 'contain',
              objectPosition: 'center center',
              transform: 'translate(-50%, -50%)',
              display: 'block',
            }}
          />
        </div>

        {/* CENTER SPLIT */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: `${split}%`,
            width: 2,
            background: BG,
            transform: 'translateX(-50%)',
            transition: `left ${transition}`,
            zIndex: 5,
            pointerEvents: 'none',
          }}
        />

        {/* DESIGN LABEL */}
        <div
          style={{
            position: 'absolute',
            left: 16,
            bottom: 16,
            zIndex: 6,
            fontFamily: mono,
            fontSize: 9,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: BG,
            background: 'rgba(20, 18, 16, 0.48)',
            backdropFilter: 'blur(6px)',
            padding: '6px 8px',
          }}
        >
          Design
        </div>

        {/* CODE LABEL */}
        <div
          style={{
            position: 'absolute',
            right: 16,
            bottom: 16,
            zIndex: 6,
            fontFamily: mono,
            fontSize: 9,
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: BG,
            background: 'rgba(20, 18, 16, 0.48)',
            backdropFilter: 'blur(6px)',
            padding: '6px 8px',
          }}
        >
          Code
        </div>
      </div>
    </div>
  )
} 
