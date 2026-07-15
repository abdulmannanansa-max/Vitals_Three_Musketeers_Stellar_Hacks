import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './Hero.css'

export default function Hero() {
  const sectionRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const taglineRef = useRef(null)
  const ecgRef = useRef(null)
  const scrollIndicatorRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.5 })

      tl.from(titleRef.current.querySelectorAll('.letter'), {
        opacity: 0,
        y: 80,
        rotateX: -90,
        stagger: 0.1,
        duration: 0.8,
        ease: 'back.out(1.7)',
      })
      .from(subtitleRef.current, {
        opacity: 0,
        y: 30,
        duration: 0.8,
        ease: 'power2.out',
      }, '-=0.3')
      .from(taglineRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: 'power2.out',
      }, '-=0.3')
      .from(ecgRef.current, {
        scaleX: 0,
        transformOrigin: 'left center',
        duration: 1.5,
        ease: 'power2.inOut',
      }, '-=0.5')
      .from(scrollIndicatorRef.current, {
        opacity: 0,
        y: -20,
        duration: 0.6,
        ease: 'power2.out',
      }, '-=0.3')

      // Scroll-triggered fade out
      gsap.to(sectionRef.current, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        opacity: 0,
        y: -100,
        ease: 'none',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  const title = 'VITALS'

  return (
    <section ref={sectionRef} className="hero" id="hero">
      <div className="hero-content">
        <div className="hero-badge">BIO-DIAGNOSTIC INTERFACE</div>
        <h1 ref={titleRef} className="hero-title">
          {title.split('').map((letter, i) => (
            <span key={i} className="letter">{letter}</span>
          ))}
        </h1>
        <div ref={ecgRef} className="hero-ecg">
          <svg viewBox="0 0 800 60" preserveAspectRatio="none">
            <path
              d="M0,30 L150,30 L170,30 L180,10 L190,50 L200,5 L210,55 L220,25 L230,30 L350,30 L370,30 L380,12 L390,48 L400,8 L410,52 L420,28 L430,30 L550,30 L570,30 L580,15 L590,45 L600,10 L610,50 L620,30 L800,30"
              fill="none"
              stroke="url(#ecg-gradient)"
              strokeWidth="2.5"
              className="ecg-path"
            />
            <defs>
              <linearGradient id="ecg-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="var(--accent-heartbeat)" stopOpacity="0" />
                <stop offset="20%" stopColor="var(--accent-heartbeat)" stopOpacity="1" />
                <stop offset="50%" stopColor="var(--accent-hull)" stopOpacity="1" />
                <stop offset="80%" stopColor="var(--accent-immune)" stopOpacity="1" />
                <stop offset="100%" stopColor="var(--accent-immune)" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <p ref={subtitleRef} className="hero-subtitle">
          Solace — The Living Bioship
        </p>
        <p ref={taglineRef} className="hero-tagline">
          You don't pilot a ship. You treat a patient.
        </p>
      </div>
      <div ref={scrollIndicatorRef} className="scroll-indicator">
        <div className="scroll-text">SCROLL TO BEGIN</div>
        <div className="scroll-arrow">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M12 5V19M12 19L5 12M12 19L19 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      </div>
    </section>
  )
}
