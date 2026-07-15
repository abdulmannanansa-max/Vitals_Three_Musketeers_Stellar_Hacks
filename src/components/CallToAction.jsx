import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './CallToAction.css'

gsap.registerPlugin(ScrollTrigger)

export default function CallToAction() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'center center',
          scrub: 1,
        }
      })

      tl.from('.cta-chapter', { opacity: 0, y: 20, duration: 0.4 })
        .from('.cta-quote', { opacity: 0, y: 30, duration: 0.6 }, '-=0.2')
        .from('.cta-buttons', { opacity: 0, scale: 0.9, duration: 0.6 }, '-=0.2')
        .from('.cta-footer', { opacity: 0, y: 15, duration: 0.4 }, '-=0.1')
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const handleLaunch = () => {
    alert('Establishing bio-neural sync link with Solace...')
  }

  return (
    <section ref={sectionRef} className="call-to-action" id="call-to-action">
      <div className="cta-inner">
        <div className="cta-chapter">FINAL CHAPTER</div>
        
        <blockquote className="cta-quote">
          <p className="cta-quote-body">
            "Solace is alive because you care.<br />
            Every decision is a heartbeat."
          </p>
          <cite className="cta-quote-author">— The Physician's Handbook, Vol. I</cite>
        </blockquote>

        <p className="cta-description">
          The lives of 4,000 refugees are bonded to the bio-monitor in front of you. 
          Will you diagnose the symptoms before they tear the hull apart?
        </p>

        <div className="cta-buttons">
          <button className="cta-btn primary-cta" onClick={handleLaunch}>
            <span className="btn-glow"></span>
            <span className="btn-content">CONNECT NEURAL LINK</span>
          </button>
          <a href="#hero" className="cta-btn secondary-cta">
            REWATCH PROTOCOL
          </a>
        </div>

        <footer className="cta-footer">
          <div className="footer-line"></div>
          <div className="footer-content">
            <span className="footer-logo">VITALS</span>
            <span className="footer-copyright">© 2026 Cosmic Frontiers — Project Solace. Grown, not built.</span>
          </div>
        </footer>
      </div>
    </section>
  )
}
