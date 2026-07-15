import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Physician.css'

gsap.registerPlugin(ScrollTrigger)

export default function Physician() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          end: 'center center',
          scrub: 1,
        }
      })

      tl.from('.physician-chapter', { opacity: 0, y: 30, duration: 0.4 })
        .from('.physician-quote', { opacity: 0, scale: 0.9, duration: 0.8 }, '-=0.2')
        .from('.physician-contrast', { opacity: 0, y: 40, duration: 0.6 }, '-=0.3')
        .from('.physician-description', { opacity: 0, y: 30, stagger: 0.2, duration: 0.5 }, '-=0.2')
        .from('.physician-traits', { opacity: 0, y: 30, duration: 0.5 }, '-=0.2')

      // Cross-out animation
      gsap.from('.strikethrough-line', {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 0.8,
        scrollTrigger: {
          trigger: '.physician-contrast',
          start: 'top 70%',
          toggleActions: 'play none none reset',
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="physician" id="physician">
      <div className="physician-inner">
        <div className="physician-chapter">CHAPTER IV</div>

        <div className="physician-quote">
          <div className="quote-mark">"</div>
          <h2 className="quote-text">
            You don't <span className="text-crossed">pilot<span className="strikethrough-line"></span></span>.
            <br />
            You <span className="text-glow-green">diagnose</span>.
          </h2>
        </div>

        <div className="physician-contrast">
          <div className="contrast-card contrast-old">
            <div className="contrast-label">TRADITIONAL</div>
            <div className="contrast-icon">🕹️</div>
            <div className="contrast-title">Ship Pilot</div>
            <ul className="contrast-list">
              <li>Cockpit schematics</li>
              <li>Thrust vectors</li>
              <li>Navigation charts</li>
              <li>Shield frequencies</li>
            </ul>
            <div className="contrast-overlay">
              <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
                <line x1="0" y1="0" x2="100" y2="100" stroke="var(--accent-danger)" strokeWidth="2" opacity="0.5" />
                <line x1="100" y1="0" x2="0" y2="100" stroke="var(--accent-danger)" strokeWidth="2" opacity="0.5" />
              </svg>
            </div>
          </div>

          <div className="contrast-arrow">→</div>

          <div className="contrast-card contrast-new">
            <div className="contrast-label">VITALS</div>
            <div className="contrast-icon">🩺</div>
            <div className="contrast-title">Ship's Physician</div>
            <ul className="contrast-list">
              <li>ECG monitors</li>
              <li>Vital waveforms</li>
              <li>Symptom diagnosis</li>
              <li>Treatment plans</li>
            </ul>
          </div>
        </div>

        <div className="physician-descriptions">
          <p className="physician-description">
            The Ship's Physician is a <span className="text-highlight">hybrid doctor-engineer</span> who treats the vessel like a patient.
            They read pulse-waveforms instead of bar charts. They prescribe treatments instead of entering coordinates.
          </p>
          <p className="physician-description">
            When Solace hurts, the Physician feels it through <span className="text-highlight">bioluminescent neural interfaces</span> —
            a direct empathic link between doctor and ship.
          </p>
        </div>

        <div className="physician-traits">
          <div className="trait">
            <div className="trait-icon">🧬</div>
            <div className="trait-text">Reads organic biosigns</div>
          </div>
          <div className="trait">
            <div className="trait-icon">💊</div>
            <div className="trait-text">Administers treatments</div>
          </div>
          <div className="trait">
            <div className="trait-icon">⚖️</div>
            <div className="trait-text">Balances resource tradeoffs</div>
          </div>
          <div className="trait">
            <div className="trait-icon">❤️</div>
            <div className="trait-text">Guards passenger morale</div>
          </div>
        </div>
      </div>
    </section>
  )
}
