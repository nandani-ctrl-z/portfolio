
import { useEffect, useRef } from 'react'
import './SelectedProjects.css'

import kunwarikaHome from '@/imports/project-images/kunwarika-home.png'
import kunwarikaHover from '@/imports/project-images/kunwarika-hover.png'
import noirHome from '@/imports/project-images/noir-home.png'
import noirHover from '@/imports/project-images/noir-hover.png'

const projects = [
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
  },
]

export default function SelectedProjects() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll('.project-card')
    if (!cards) return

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
    <section className="selected-projects" ref={sectionRef}>

      {/* Section Heading */}
      <div className="projects-heading">
        <div>
          <span className="projects-eyebrow">
            02 / SELECTED WORK
          </span>

          <h2>
            Selected <em>projects.</em>
          </h2>
        </div>

        <span className="projects-count">
          A COLLECTION OF 02 PROJECTS ↗
        </span>
      </div>

      {/* Project Grid */}
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>

            {/* Project Image */}
            <div className="project-image-wrap">

              <img
                className="project-image primary-image"
                src={project.image}
                alt={`${project.name} homepage design`}
              />

              <img
                className="project-image hover-image"
                src={project.hoverImage}
                alt={`${project.name} alternate design`}
              />

              <span className="project-image-number">
                PROJECT / {project.number}
              </span>

              <span className="project-image-arrow">
                ↗
              </span>

            </div>

            {/* Project Information */}
            <div className="project-info">

              <div className="project-category-row">
                <span className="project-category">
                  {project.number} / {project.category}
                </span>
              </div>

              <h3>{project.name}</h3>

              <p className="project-description">
                {project.description}
              </p>

              {/* Project Details */}
              <div className="project-meta">

                <div className="project-meta-item">
                  <span className="meta-label">ROLE</span>
                  <span className="meta-value">{project.role}</span>
                </div>

                <div className="project-meta-item">
                  <span className="meta-label">YEAR</span>
                  <span className="meta-value">{project.year}</span>
                </div>

                <div className="project-meta-item">
                  <span className="meta-label">TOOLS</span>
                  <span className="meta-value">{project.tools}</span>
                </div>

              </div>

              {/* Case Study Link */}
              <div className="project-action">
                <span className="project-action-text">
                  {project.linkText}
                </span>

                {project.number === '01' && (
                  <span className="project-action-arrow">↗</span>
                )}
              </div>

            </div>

          </article>
        ))}
      </div>

    </section>
  )
}
