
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
    category: 'FASHION / E-COMMERCE',
    description: 'A digital experience celebrating the timeless elegance of Rajputi Poshak.',
    role: 'UI/UX DESIGN · BRANDING',
    year: '2025',
    image: kunwarikaHome,
    hoverImage: kunwarikaHover,
  },
  {
    number: '02',
    name: 'NOIR & OAK',
    category: 'LUXURY / E-COMMERCE',
    description: 'A refined digital shopping experience for luxury fragrances and gifting.',
    role: 'UI/UX DESIGN · VISUAL DESIGN',
    year: '2026',
    image: noirHome,
    hoverImage: noirHover,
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
      { threshold: 0.15 }
    )

    cards.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section className="selected-projects" ref={sectionRef}>
      <div className="projects-heading">
        <div>
          <span className="projects-eyebrow">02 / SELECTED WORK</span>
          <h2>Selected <em>projects.</em></h2>
        </div>

        <span className="projects-count">A COLLECTION OF 02 PROJECTS ↗</span>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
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
                SELECTED WORK / {project.number}
              </span>

              <span className="project-image-arrow">↗</span>
            </div>

            <div className="project-info">
              <div className="project-title-row">
                <div>
                  <span className="project-category">
                    {project.category}
                  </span>
                  <h3>{project.name}</h3>
                </div>

                <span className="project-year">{project.year}</span>
              </div>

              <p>{project.description}</p>

              <div className="project-bottom">
                <span>{project.role}</span>
                <span>PROJECT {project.number}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
