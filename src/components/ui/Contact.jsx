import { useState } from 'react'
import { useScrollReveal } from '../../hooks/useScrollReveal'
import { contact } from '../../data/portfolio'
import { SectionWatermark } from './SectionWatermark'

export function Contact() {
  const [ref] = useScrollReveal({ duration: 1.0, y: 50 })
  const [copyStatus, setCopyStatus] = useState('idle')

  // Helper: determine if URL is external and needs rel="noopener noreferrer"
  const isExternal = (url) => url && (url.startsWith('http://') || url.startsWith('https://'))
  const extProps = (url) =>
    isExternal(url)
      ? { target: '_blank', rel: 'noopener noreferrer' }
      : {}

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email)
      } else {
        const textArea = document.createElement('textarea')
        textArea.value = contact.email
        textArea.setAttribute('readonly', '')
        textArea.style.position = 'fixed'
        textArea.style.opacity = '0'
        document.body.appendChild(textArea)
        textArea.select()
        const copied = document.execCommand('copy')
        textArea.remove()
        if (!copied) throw new Error('Clipboard copy was rejected')
      }

      setCopyStatus('success')
    } catch (error) {
      console.error('Unable to copy email address', error)
      setCopyStatus('error')
    }
  }

  return (
    <section id="contact" className="contact" aria-label="Contact information">
      <SectionWatermark icon="@" label="CONTACT" color="#2dd4bf" />
      <h2 className="section-title">Contact</h2>
      <div className="contact__inner" ref={ref}>
        <div className="contact__text">
          <p className="contact__heading">{contact.heading}</p>
          <p className="contact__subheading">{contact.subheading}</p>
          <p className="contact__status">{contact.availability}</p>
        </div>
        <ul className="contact__socials" role="list">
          <li>
            <a
              href={contact.socials.github}
              className="contact__social-link"
              aria-label="Visit Santanu's GitHub profile (opens in new tab)"
              {...extProps(contact.socials.github)}
            >
              GitHub
            </a>
          </li>
          <li>
            <a
              href={contact.socials.linkedin}
              className="contact__social-link"
              aria-label="Visit Santanu's LinkedIn profile (opens in new tab)"
              {...extProps(contact.socials.linkedin)}
            >
              LinkedIn
            </a>
          </li>
          {contact.socials.twitter && (
            <li>
              <a
                href={contact.socials.twitter}
                className="contact__social-link"
                aria-label="Visit Santanu's X / Twitter profile (opens in new tab)"
                {...extProps(contact.socials.twitter)}
              >
                X / Twitter
              </a>
            </li>
          )}
          {contact.socials.leetcode && (
            <li>
              <a
                href={contact.socials.leetcode}
                className="contact__social-link"
                aria-label="Visit Santanu's LeetCode profile (opens in new tab)"
                {...extProps(contact.socials.leetcode)}
              >
                LeetCode
              </a>
            </li>
          )}
          <li>
            <a
              href={`mailto:${contact.email}`}
              className="contact__social-link contact__social-link--email"
              aria-label={`Send email to ${contact.email}`}
            >
              Email
            </a>
            <button
              type="button"
              className="contact__copy-email"
              onClick={handleCopyEmail}
              aria-label={`${contact.copyEmail}: ${contact.email}`}
            >
              {copyStatus === 'success'
                ? contact.emailCopied
                : copyStatus === 'error'
                  ? contact.emailCopyFailed
                  : contact.copyEmail}
            </button>
          </li>
        </ul>
      </div>
    </section>
  )
}
