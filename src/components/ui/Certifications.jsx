import { useScrollReveal } from '../../hooks/useScrollReveal'
import { certifications, certificationsHeading } from '../../data/portfolio'
import { SectionWatermark } from './SectionWatermark'

export function Certifications() {
  const [ref, isVisible] = useScrollReveal({ duration: 1.0, y: 50 })

  return (
    <section id="certifications" className="certifications" aria-label={certificationsHeading}>
      <SectionWatermark icon="✧" label="CERTIFICATIONS" color="#2dd4bf" />
      <h2 className="section-title">{certificationsHeading}</h2>
      <div
        className={`certifications__grid ${isVisible ? 'certifications__grid--visible' : ''}`}
        ref={ref}
      >
        {certifications.map((certification) => (
          <article className="certification-card" key={certification.id}>
            <div className="certification-card__topline">
              <span className="certification-card__issuer">{certification.issuer}</span>
              <span className="certification-card__issued">{certification.issued}</span>
            </div>
            <h3 className="certification-card__title">{certification.title}</h3>
            {certification.detail && (
              <p className="certification-card__detail">{certification.detail}</p>
            )}
            {certification.credentialId && (
              <p className="certification-card__credential">
                Credential ID: {certification.credentialId}
              </p>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
