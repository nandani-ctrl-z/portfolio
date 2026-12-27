
import { useEffect, useRef, useState } from 'react'
import './CreativePlayground.css'

const tools = [
  {
    id: 'figma',
    name: 'Figma',
    category: 'DESIGN & PROTOTYPE',
    description: 'Creating wireframes, interfaces, prototypes and design systems.',
    mark: 'F',
    className: 'tool-figma',
  },
  {
    id: 'photoshop',
    name: 'Photoshop',
    category: 'VISUAL EDITING',
    description: 'Editing visuals and creating polished graphic compositions.',
    mark: 'Ps',
    className: 'tool-photoshop',
  },
  {
    id: 'illustrator',
    name: 'Illustrator',
    category: 'BRANDING & GRAPHICS',
    description: 'Exploring visual identity, logo design and creative graphics.',
    mark: 'Ai',
    className: 'tool-illustrator',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    category: 'CODE EDITOR',
    description: 'Writing and developing frontend experiences.',
    mark: '</>',
    className: 'tool-vscode',
  },
  {
    id: 'react',
    name: 'React',
    category: 'FRONTEND DEVELOPMENT',
    description: 'Building reusable and interactive user interfaces.',
    mark: '⚛',
    className: 'tool-react',
  },
]

function FigmaMark() {
  return (
    <div className="figma-mark" aria-hidden="true">
      <span className="figma-red" />
      <span className="figma-orange" />
      <span className="figma-purple" />
      <span className="figma-blue" />
      <span className="figma-green" />
    </div>
  )
}

export default function CreativePlayground() {
  const [activeTool, setActiveTool] = useState('figma')

  // SCROLL REVEAL
  const sectionRef = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      {
        threshold: 0.15,
      }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const selectedTool = tools.find(
    (tool) => tool.id === activeTool
  )

  return (
    <section
      ref={sectionRef}
      className={`creative-playground ${isVisible ? 'is-visible' : ''}`}
      id="creative-playground"
    >
      <div className="playground-inner">

        {/* LEFT — HEADING */}

        <div className="playground-heading">
          <span className="playground-eyebrow">
            02 / BEHIND MY CREATIVE PROCESS
          </span>

          <h2>
            My creative
            <span> playground.</span>
          </h2>

          <p className="playground-intro">
            Every tool has a purpose.
            <br />
            Every pixel has a story.
          </p>

          <button
            className="playground-cta"
            onClick={() =>
              document
                .querySelector('.playground-tools')
                ?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'center',
                })
            }
          >
            <span>✳</span>
            EXPLORE MY TOOLS
            <span className="cta-arrow">↗</span>
          </button>
        </div>

        {/* RIGHT — CREATIVE WORKSPACE */}

        <div className="playground-scene">

          {/* DOTTED ORBIT */}

          <svg
            className="playground-orbit"
            viewBox="0 0 700 520"
            fill="none"
            aria-hidden="true"
          >
            <ellipse
              cx="350"
              cy="260"
              rx="285"
              ry="190"
              stroke="#BCA99A"
              strokeWidth="1.3"
              strokeDasharray="5 8"
            />
          </svg>

          {/* FIGMA */}

          <button
            className={`floating-tool ${activeTool === 'figma' ? 'is-selected' : ''} tool-figma`}
            onClick={() => setActiveTool('figma')}
            aria-label="Explore Figma"
          >
            <span className="tool-selection">
              <i /><i /><i /><i />
            </span>

            <FigmaMark />

            <span className="tool-hover-label">
              Figma ↗
            </span>
          </button>

          {/* PHOTOSHOP */}

          <button
            className={`floating-tool ${activeTool === 'photoshop' ? 'is-selected' : ''} tool-photoshop`}
            onClick={() => setActiveTool('photoshop')}
            aria-label="Explore Photoshop"
          >
            <span className="tool-letter">Ps</span>
            <span className="tool-hover-label">Photoshop ↗</span>
          </button>

          {/* ILLUSTRATOR */}

          <button
            className={`floating-tool ${activeTool === 'illustrator' ? 'is-selected' : ''} tool-illustrator`}
            onClick={() => setActiveTool('illustrator')}
            aria-label="Explore Illustrator"
          >
            <span className="tool-letter">Ai</span>
            <span className="tool-hover-label">Illustrator ↗</span>
          </button>

          {/* VS CODE */}

          <button
            className={`floating-tool ${activeTool === 'vscode' ? 'is-selected' : ''} tool-vscode`}
            onClick={() => setActiveTool('vscode')}
            aria-label="Explore VS Code"
          >
            <span className="tool-letter">{'</>'}</span>
            <span className="tool-hover-label">VS Code ↗</span>
          </button>

          {/* REACT */}

          <button
            className={`floating-tool ${activeTool === 'react' ? 'is-selected' : ''} tool-react`}
            onClick={() => setActiveTool('react')}
            aria-label="Explore React"
          >
            <span className="tool-letter">⚛</span>
            <span className="tool-hover-label">React ↗</span>
          </button>

          {/* LAYERS PANEL */}

          <div className="floating-panel layers-panel">
            <div className="panel-heading">
              <span>Layers</span>
              <span>⌄</span>
            </div>

            <div className="layer-row active-layer">
              ◉ &nbsp; Frame 1
            </div>
            <div className="layer-row">▱ &nbsp; Group</div>
            <div className="layer-row">▢ &nbsp; Rectangle</div>
            <div className="layer-row">T &nbsp; Text</div>
          </div>

          {/* COLOUR PALETTE */}

          <div className="floating-panel palette-panel">
            <span className="palette-dot rust" />
            <span className="palette-dot blush" />
            <span className="palette-dot beige" />
            <span className="palette-dot black" />
            <span className="palette-plus">+</span>
          </div>

          {/* TYPOGRAPHY */}

          <div className="floating-panel typography-panel">
            <div className="panel-heading">
              <span>Typography</span>
              <span>⌄</span>
            </div>

            <div className="type-sample">Aa</div>

            <span className="type-name">
              Fraunces / Display
            </span>
          </div>

          {/* DESIGN SYSTEM */}

          <div className="floating-panel design-panel">
            <div className="window-dots">
              <i /><i /><i />
            </div>

            <strong>Design System</strong>

            <div className="design-thumbnails">
              <span />
              <span />
              <span />
            </div>
          </div>

          {/* INTERACTIVE TOOL DETAILS */}

          <div className="floating-panel playground-tools">
            <div className="panel-heading">
              <span>✳ &nbsp; Tools I Use</span>
              <span className="live-dot" />
            </div>

            <div className="tool-chips">
              {tools.map((tool) => (
                <button
                  key={tool.id}
                  className={
                    activeTool === tool.id
                      ? 'chip-active'
                      : ''
                  }
                  onClick={() => setActiveTool(tool.id)}
                >
                  {tool.name}
                </button>
              ))}

              <span className="tool-chip">
                HTML / CSS
              </span>
            </div>

            <div className="tool-detail" key={selectedTool.id}>
              <span>{selectedTool.category}</span>
              <p>{selectedTool.description}</p>
            </div>
          </div>

          {/* ANIMATED CURSOR */}

          <div className="playground-cursor" aria-hidden="true">
            <svg viewBox="0 0 32 38">
              <path
                d="M3 2L3 31L11 23L17 35L22 32L16 20L28 19Z"
                fill="#171512"
                stroke="#F4EFE8"
                strokeWidth="2"
              />
            </svg>
          </div>

          {/* DECORATIVE ELEMENTS */}

          <span className="scene-star star-one">✦</span>
          <span className="scene-star star-two">✳</span>
          <span className="scene-star star-three">✦</span>
          <span className="scene-plus">+</span>
          <span className="scene-spark">✳</span>

        </div>

        {/* FOOTER */}

        <div className="playground-footer">
          <span className="creative-status">
            <i />
            CREATIVE MODE ON
          </span>

          <span className="footer-line" />

          <span className="footer-number">04 / 04</span>

          <span className="footer-star">✳</span>
        </div>

      </div>
    </section>
  )
}
