import { useEffect, useRef, type CSSProperties } from 'react'
import { useNavigate } from 'react-router-dom'
import './SelectedProjects.css'

import kunwarikaHome from '@/imports/project-images/kunwarika-home.png'
import kunwarikaHover from '@/imports/project-images/kunwarika-hover.png'
import noirHome from '@/imports/project-images/noir-home.png'
import noirHover from '@/imports/project-images/noir-hover.png'

import airMax from '@/imports/project-images/air-max.png'
import dualsense from '@/imports/project-images/dualsense.webp'
import norish from '@/imports/project-images/ch.webp'

interface Project {
  number: string
  name: string
  category: string
  description?: string
  role?: string
  year: string
  tools?: string
  image: string
  hoverImage?: string
  linkText?: string
  href?: string // jis project ka case study page ready hai, bas uska href rakho
}

const projects: Project[] = [
  {
    number: '01',
    name: 'Kunwarika',
    category: 'UI/UX DESIGN · BRANDING · E-COMMERCE',
    description:
      'A digital heritage experience celebrating the timeless elegance of Rajputi Poshak.',
    role: 'UI/UX Designer',
    year: '2025',
    tools: 'Figma · FigJam · React',
    image: kunwarikaHome,
    hoverImage: kunwarikaHover,
    linkText: 'VIEW CASE STUDY',
    href: '/case-study/kunwarika',
  },
  {
    number: '02',
    name: 'NOIR & OAK',
    category: 'UI/UX DESIGN · E-COMMERCE · VISUAL DESIGN',
    description:
      'A luxury gifting experience crafted through thoughtful digital design and visual storytelling.',
    role: 'UI/UX Designer',
    year: '2026',
    tools: 'Figma · UI Design',
    image: noirHome,
    hoverImage: noirHover,
    linkText: 'CASE STUDY COMING SOON',
    // href baad mein: '/case-study/noir-oak'
  },
]

const miniProjects: Project[] = [
  { number: '03', name: 'Nike Air Max', category: 'UI/UX DESIGN · E-COMMERCE', year: '2026', image: airMax },
  { number: '04', name: 'DualSense', category: 'UI/UX DESIGN · PRODUCT DESIGN', year: '2026', image: dualsense },
  { number: '05', name: 'Norish', category: 'BRANDING · E-COMMERCE', year: '2026', image: norish },
]

// Paanchon projects ek hi stack mein
const allProjects = [...projects, ...miniProjects]

export default function SelectedProjects() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const navigate = useNavigate()

  // Card par click karne par case study page kholo (sirf jahan href hai)
  const openProject = (href?: string) => {
    if (!href) return
    navigate(href)
    window.scrollTo(0, 0) // naya page upar se khule
  }

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return

    const cards = section.querySelectorAll<HTMLElement>('.project-card')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('project-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    cards.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="work"
      className="selected-projects"
      ref={sectionRef}
      style={{ scrollMarginTop: '90px' }}
    >
      {/* SECTION HEADING */}
      <div className="projects-heading">
        <div className="projects-heading-main">
          <span className="projects-eyebrow">01 / SELECTED WORK</span>
          <h2>
            Selected <em>Work.</em>
          </h2>
        </div>
        <div className="projects-heading-side">
          <span>DESIGNING WITH INTENTION.</span>
          <span>2025 — 2026</span>
        </div>
      </div>

      {/* ALL PROJECTS (stacking) */}
      <div className="projects-grid">
        {allProjects.map((project, i) => (
          <article
            className={`project-card project-card-${project.number}`}
            key={project.number}
            onClick={() => openProject(project.href)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') openProject(project.href)
            }}
            role={project.href ? 'link' : undefined}
            tabIndex={project.href ? 0 : undefined}
            aria-label={project.href ? `${project.name}: view case study` : undefined}
            style={{ cursor: project.href ? 'pointer' : 'default', '--i': i } as CSSProperties}
          >
            <div className="project-image-wrap">
              <div className="project-image-reveal">
                <img className="project-image primary-image" src={project.image} alt={`${project.name} project preview`} />
                {project.hoverImage && (
                  <img className="project-image hover-image" src={project.hoverImage} alt={`${project.name} alternate project preview`} />
                )}
              </div>
              <span className="project-image-number">PROJECT / {project.number}</span>
              <span className="project-image-arrow">↗</span>
              <span className="project-image-caption">SELECTED WORK — {project.year}</span>
            </div>

            {/* Project Information */}
            <div className="project-info">

              <div className="project-category-row">
                <span className="project-category">{project.category}</span>
                <span className="project-index">{project.number}</span>
              </div>

              <h3>{project.name}</h3>
              {project.description && <p className="project-description">{project.description}</p>}

              {/* Project Details */}
              <div className="project-meta">
                {project.role && (
                  <div className="project-meta-item">
                    <span className="meta-label">ROLE</span>
                    <span className="meta-value">{project.role}</span>
                  </div>
                )}
                <div className="project-meta-item">
                  <span className="meta-label">YEAR</span>
                  <span className="meta-value">{project.year}</span>
                </div>
                {project.tools && (
                  <div className="project-meta-item">
                    <span className="meta-label">TOOLS</span>
                    <span className="meta-value">{project.tools}</span>
                  </div>
                )}
              </div>

              {project.linkText && (
              <div className="project-action">
                <span className="project-action-text">{project.linkText}</span>
                <span className="project-action-arrow">↗</span>
              </div>
              )}
            </div>

          </article>
        ))}
      </div>

      {/* SECTION FOOTER */}
      <div className="projects-footer">
        <span>THOUGHTFUL DESIGN. MEANINGFUL EXPERIENCES.</span>
        <span>END OF SELECTED WORK ↘</span>
      </div>
    </section>
  )
}
