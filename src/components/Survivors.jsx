import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Survivors.css'

gsap.registerPlugin(ScrollTrigger)

export default function Survivors() {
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

      tl.from('.survivors-number', {
        opacity: 0,
        scale: 0.3,
        duration: 0.8,
      })
      .from('.survivors-souls', {
        opacity: 0,
        y: 40,
        duration: 0.6,
      }, '-=0.3')
      .from('.survivors-text', {
        opacity: 0,
        y: 50,
        stagger: 0.2,
        duration: 0.6,
      }, '-=0.2')
      .from('.survivors-card', {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.5,
      }, '-=0.2')

      // Float the refugee icons
      gsap.utils.toArray('.refugee-figure').forEach((el, i) => {
        gsap.to(el, {
          y: `random(-20, 20)`,
          x: `random(-10, 10)`,
          duration: `random(3, 6)`,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: i * 0.3,
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="survivors" id="survivors">
      <div className="survivors-inner">
        <div className="survivors-header">
          <div className="survivors-number">4,000</div>
          <div className="survivors-souls">souls. No home. One hope.</div>
        </div>

        <div className="survivors-story">
          <p className="survivors-text">
            The survivors float between dead stars, their worlds reduced to memory
            and ash. They cling to something ancient — something <em>alive</em>.
          </p>
          <p className="survivors-text">
            Bioships. Vessels not built from steel, but <span className="text-highlight">grown from stellar coral</span>.
            Living organisms that eat stellar dust, regenerate their own hull,
            and carry the displaced through the void.
          </p>
        </div>

        <div className="refugees-visual">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="refugee-figure" style={{ animationDelay: `${i * 0.4}s` }}>
              <svg width="24" height="40" viewBox="0 0 24 40" fill="none">
                <circle cx="12" cy="6" r="5" fill="rgba(0, 212, 255, 0.3)" stroke="rgba(0, 212, 255, 0.6)" strokeWidth="1"/>
                <path d="M12 12 L12 28 M4 18 L20 18 M12 28 L6 38 M12 28 L18 38" stroke="rgba(0, 212, 255, 0.4)" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </div>
          ))}
        </div>

        <div className="survivors-cards">
          <div className="survivors-card">
            <div className="card-icon">🌊</div>
            <div className="card-title">Nomadic Life</div>
            <div className="card-desc">Drifting between the remains of dead star systems</div>
          </div>
          <div className="survivors-card">
            <div className="card-icon">🧬</div>
            <div className="card-title">Living Vessels</div>
            <div className="card-desc">Bioships grown from stellar coral, not assembled</div>
          </div>
          <div className="survivors-card">
            <div className="card-icon">💫</div>
            <div className="card-title">Stellar Dust</div>
            <div className="card-desc">Bioships feed on the remnants of dead stars to survive</div>
          </div>
        </div>
      </div>
    </section>
  )
}
