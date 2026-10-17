import { useState } from 'react'
import { navItems } from '../../data/portfolio'
import { useIsMobile } from '../../hooks/useIsMobile'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const panelColors = ['#22d3ee', '#a78bfa', '#2dd4bf', '#ec4899', '#f59e0b', '#2dd4bf']
const panelIcons = ['↗', '◇', '✧', '✦', '⌖', '@']

export function SectionAccordion() {
  const isMobile = useIsMobile()
  const reducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(null)
  const [hasHovered, setHasHovered] = useState(false)

  const handlePanelClick = (event, index, href) => {
    if (!isMobile) return

    if (activeIndex !== index) {
      event.preventDefault()
      setActiveIndex(index)
      return
    }

    setActiveIndex(null)
    if (reducedMotion) {
      event.preventDefault()
      document.querySelector(href)?.scrollIntoView()
    }
  }

  return (
    <div
      className={`section-accordion-wrap ${
        !hasHovered && !reducedMotion ? 'section-accordion-wrap--hint-active' : ''
      } ${reducedMotion ? 'section-accordion-wrap--reduced-motion' : ''}`}
      aria-label="Explore portfolio sections"
    >
      <div
        className={`section-accordion ${reducedMotion ? 'section-accordion--reduced-motion' : ''}`}
        aria-label="Explore portfolio sections"
      >
      {navItems.map((item, index) => {
        const number = String(index + 1).padStart(2, '0')
        const isActive = activeIndex === index

        return (
          <a
            key={item.href}
            className={`section-accordion__panel ${isActive ? 'section-accordion__panel--active' : ''}`}
            href={item.href}
            style={{ '--panel-color': panelColors[index] }}
            aria-label={`Go to ${item.label}: ${item.description}`}
            aria-expanded={isMobile ? isActive : undefined}
            onMouseEnter={() => setHasHovered(true)}
            onFocus={() => setHasHovered(true)}
            onClick={(event) => handlePanelClick(event, index, item.href)}
          >
            <span className="section-accordion__number">{number}</span>
            <span className="section-accordion__collapsed-label" aria-hidden="true">
              {item.label.toUpperCase().split('').map((letter, letterIndex) => (
                <span key={`${item.href}-${letterIndex}`}>{letter}</span>
              ))}
            </span>
            <span className="section-accordion__smoke" aria-hidden="true" />
            <span className="section-accordion__border-smoke" aria-hidden="true" />
            <span className="section-accordion__icon" aria-hidden="true">{panelIcons[index]}</span>
            <span className="section-accordion__content">
              <span className="section-accordion__label">{item.label}</span>
              <span className="section-accordion__description">{item.description}</span>
              <span className="section-accordion__prompt">Explore section</span>
            </span>
          </a>
        )
      })}
      </div>
      <span className="section-accordion__hint" aria-hidden="true">
        <span className="section-accordion__hint-icon">↗</span>
        <span className="section-accordion__hint-text">
          {'Hover to explore'.split('').map((letter, index) => (
            <span
              key={`${letter}-${index}`}
              className="section-accordion__hint-letter"
              style={{ '--letter-index': index }}
            >
              {letter === ' ' ? '\u00a0' : letter}
            </span>
          ))}
        </span>
      </span>
    </div>
  )
}
