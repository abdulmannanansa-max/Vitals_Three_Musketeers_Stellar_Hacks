import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Uniqueness.css'

gsap.registerPlugin(ScrollTrigger)

export default function Uniqueness() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'center center',
          scrub: 1,
        }
      })

      tl.from('.unique-chapter', { opacity: 0, y: 20, duration: 0.4 })
        .from('.unique-title', { opacity: 0, y: 30, duration: 0.6 }, '-=0.2')
        .from('.unique-intro', { opacity: 0, y: 25, duration: 0.5 }, '-=0.3')
        .from('.comparison-row', { opacity: 0, y: 40, stagger: 0.2, duration: 0.6 }, '-=0.2')
        .from('.hook-box', { opacity: 0, scale: 0.95, duration: 0.6 }, '-=0.2')
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="uniqueness" id="uniqueness">
      <div className="unique-inner">
        <div className="unique-chapter">THE ORIGINALITY HOOK</div>
        <h2 className="unique-title">Why <span className="text-glow-orange">VITALS</span> is Different</h2>
        <p className="unique-intro">
          Most Cosmic Frontiers build a cockpit. They give you shields to charge, thrusters to fire, and star maps to plot.
          We threw that template into the void. Here is how VITALS flips the genre:
        </p>

        <div className="comparison-table">
          <div className="comparison-row header-row">
            <div className="comparison-cell">CONCEPT</div>
            <div className="comparison-cell">USUAL COSMIC THEMES</div>
            <div className="comparison-cell highlight-cell">VITALS FRAMEWORK</div>
          </div>

          <div className="comparison-row">
            <div className="comparison-cell concept-title">The Vessel</div>
            <div className="comparison-cell">Mechanical spacecraft, cold metal hulls, welded plates, and reactor cores.</div>
            <div className="comparison-cell highlight-cell">A living organism grown from stellar coral, breathing, aging, and feeling stress.</div>
          </div>

          <div className="comparison-row">
            <div className="comparison-cell concept-title">Your Dashboard</div>
            <div className="comparison-cell">Control panels, steering columns, weapon systems, and throttle levers.</div>
            <div className="comparison-cell highlight-cell">A bio-diagnostic monitor, medical charts, neural feeds, and ECG waveforms.</div>
          </div>

          <div className="comparison-row">
            <div className="comparison-cell concept-title">Your Role</div>
            <div className="comparison-cell">A pilot maneuvering through asteroid fields and dogfighting enemy fleets.</div>
            <div className="comparison-cell highlight-cell">A Ship's Physician diagnosing system symptoms, healing wounds, reallocating bio-nutrients.</div>
          </div>

          <div className="comparison-row">
            <div className="comparison-cell concept-title">The Gameplay Hook</div>
            <div className="comparison-cell">Reflexes, spatial steering, and tactical weapon fire.</div>
            <div className="comparison-cell highlight-cell">Empathic management, medical resource rebalancing, and moral triage decisions.</div>
          </div>
        </div>

        <div className="hook-box">
          <div className="hook-icon">💡</div>
          <div className="hook-content">
            <h3>The Reframe: ECG over Schematics</h3>
            <p>
              By translating classic spaceship subsystems (thrusters, shields, hulls) into organic systems
              (Engine Heartbeat, Immune Response, Skin Integrity), VITALS shifts the player's relationship
              with their ship. You don't just steer it; you care for it. You don't repair it; you cure it.
              <strong> Solace is alive, and you are its life support.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
