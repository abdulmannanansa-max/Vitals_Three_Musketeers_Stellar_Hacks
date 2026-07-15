import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './MeetSolace.css'

gsap.registerPlugin(ScrollTrigger)

export default function MeetSolace() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Ship fade in
      gsap.from('.solace-ship-wrap', {
        opacity: 0,
        scale: 0.7,
        duration: 1.5,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
          toggleActions: 'play none none reset',
        }
      })

      // Text reveals
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 60%',
          end: 'center center',
          scrub: 1,
        }
      })

      tl.from('.solace-chapter', { opacity: 0, y: 30, duration: 0.4 })
        .from('.solace-title', { opacity: 0, y: 40, duration: 0.6 }, '-=0.2')
        .from('.solace-subtitle', { opacity: 0, y: 30, duration: 0.5 }, '-=0.2')

      // Vital zones light up
      gsap.utils.toArray('.vital-zone').forEach((el, i) => {
        gsap.from(el, {
          opacity: 0,
          scale: 0,
          duration: 0.5,
          delay: 0.3,
          ease: 'back.out(2)',
          scrollTrigger: {
            trigger: '.solace-ship-wrap',
            start: 'top 50%',
            toggleActions: 'play none none reset',
          }
        })
      })

      // Pulse the veins
      gsap.to('.vein-path', {
        strokeDashoffset: 0,
        duration: 3,
        stagger: 0.3,
        ease: 'none',
        repeat: -1,
        scrollTrigger: {
          trigger: '.solace-ship-wrap',
          start: 'top 60%',
          toggleActions: 'play pause resume reset',
        }
      })

      // Tech features stagger
      gsap.from('.tech-feature', {
        opacity: 0,
        x: -30,
        stagger: 0.15,
        duration: 0.5,
        scrollTrigger: {
          trigger: '.solace-techs',
          start: 'top 80%',
          toggleActions: 'play none none reset',
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="meet-solace" id="meet-solace">
      <div className="solace-inner">
        <div className="solace-chapter">CHAPTER II</div>
        <h2 className="solace-title">
          Meet <span className="text-glow-bio">Solace</span>
        </h2>
        <p className="solace-subtitle">Not built. <em>Grown.</em> From stellar coral.</p>

        <div className="solace-ship-wrap">
          <svg className="solace-ship" viewBox="0 0 900 400" fill="none">
            {/* Bio-organic ship silhouette */}
            <defs>
              <radialGradient id="ship-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="rgba(0, 212, 255, 0.15)" />
                <stop offset="100%" stopColor="rgba(0, 212, 255, 0)" />
              </radialGradient>
              <filter id="glow-filter">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Ship body — organic flowing shape */}
            <ellipse cx="450" cy="200" rx="380" ry="100" fill="url(#ship-glow)" />

            <path
              className="ship-hull"
              d="M70,200 C70,140 150,80 250,70 C350,60 450,65 550,75 C650,85 750,110 830,180 C860,200 860,210 830,230 C750,300 650,330 550,340 C450,345 350,340 250,330 C150,315 70,260 70,200Z"
              fill="rgba(5, 15, 35, 0.6)"
              stroke="rgba(0, 212, 255, 0.3)"
              strokeWidth="1.5"
            />

            {/* Neural veins */}
            <path className="vein-path" d="M200,200 C250,180 300,170 400,175 C500,180 600,190 750,200"
              stroke="rgba(0, 212, 255, 0.4)" strokeWidth="1" fill="none"
              strokeDasharray="600" strokeDashoffset="600" filter="url(#glow-filter)" />
            <path className="vein-path" d="M150,210 C250,230 350,220 450,210 C550,200 650,220 800,215"
              stroke="rgba(0, 255, 136, 0.3)" strokeWidth="1" fill="none"
              strokeDasharray="700" strokeDashoffset="700" filter="url(#glow-filter)" />
            <path className="vein-path" d="M250,170 C300,150 400,155 450,165 C500,175 600,170 700,180"
              stroke="rgba(170, 102, 255, 0.3)" strokeWidth="1" fill="none"
              strokeDasharray="500" strokeDashoffset="500" filter="url(#glow-filter)" />
            <path className="vein-path" d="M200,230 C300,250 400,245 500,235 C600,225 700,240 780,230"
              stroke="rgba(255, 170, 0, 0.3)" strokeWidth="1" fill="none"
              strokeDasharray="600" strokeDashoffset="600" filter="url(#glow-filter)" />

            {/* Vital zones */}
            <g className="vital-zone" data-vital="engine">
              <circle cx="200" cy="180" r="22" fill="rgba(0, 255, 136, 0.1)" stroke="var(--accent-heartbeat)" strokeWidth="1.5" />
              <circle cx="200" cy="180" r="8" fill="var(--accent-heartbeat)" opacity="0.8">
                <animate attributeName="r" values="6;10;6" dur="1.2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.8;0.4;0.8" dur="1.2s" repeatCount="indefinite" />
              </circle>
              <text x="200" y="220" textAnchor="middle" fill="var(--accent-heartbeat)" fontSize="9" fontFamily="var(--font-display)">ENGINE</text>
            </g>

            <g className="vital-zone" data-vital="hull">
              <circle cx="370" cy="120" r="22" fill="rgba(0, 212, 255, 0.1)" stroke="var(--accent-hull)" strokeWidth="1.5" />
              <circle cx="370" cy="120" r="8" fill="var(--accent-hull)" opacity="0.8">
                <animate attributeName="r" values="6;10;6" dur="1.5s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.8;0.4;0.8" dur="1.5s" repeatCount="indefinite" />
              </circle>
              <text x="370" y="155" textAnchor="middle" fill="var(--accent-hull)" fontSize="9" fontFamily="var(--font-display)">HULL</text>
            </g>

            <g className="vital-zone" data-vital="neural">
              <circle cx="550" cy="150" r="22" fill="rgba(255, 170, 0, 0.1)" stroke="var(--accent-neural)" strokeWidth="1.5" />
              <circle cx="550" cy="150" r="8" fill="var(--accent-neural)" opacity="0.8">
                <animate attributeName="r" values="6;10;6" dur="1.8s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.8;0.4;0.8" dur="1.8s" repeatCount="indefinite" />
              </circle>
              <text x="550" y="185" textAnchor="middle" fill="var(--accent-neural)" fontSize="9" fontFamily="var(--font-display)">NEURAL</text>
            </g>

            <g className="vital-zone" data-vital="fuel">
              <circle cx="350" cy="280" r="22" fill="rgba(170, 102, 255, 0.1)" stroke="var(--accent-fuel)" strokeWidth="1.5" />
              <circle cx="350" cy="280" r="8" fill="var(--accent-fuel)" opacity="0.8">
                <animate attributeName="r" values="6;10;6" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.8;0.4;0.8" dur="2s" repeatCount="indefinite" />
              </circle>
              <text x="350" y="315" textAnchor="middle" fill="var(--accent-fuel)" fontSize="9" fontFamily="var(--font-display)">FUEL</text>
            </g>

            <g className="vital-zone" data-vital="immune">
              <circle cx="650" cy="240" r="22" fill="rgba(255, 68, 170, 0.1)" stroke="var(--accent-immune)" strokeWidth="1.5" />
              <circle cx="650" cy="240" r="8" fill="var(--accent-immune)" opacity="0.8">
                <animate attributeName="r" values="6;10;6" dur="1.4s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.8;0.4;0.8" dur="1.4s" repeatCount="indefinite" />
              </circle>
              <text x="650" y="275" textAnchor="middle" fill="var(--accent-immune)" fontSize="9" fontFamily="var(--font-display)">IMMUNE</text>
            </g>
          </svg>
        </div>

        <div className="solace-techs">
          <div className="tech-feature">
            <span className="tech-dot" style={{ background: 'var(--accent-hull)' }}></span>
            Bioluminescent Neural Interfaces
          </div>
          <div className="tech-feature">
            <span className="tech-dot" style={{ background: 'var(--accent-heartbeat)' }}></span>
            Symbiotic Fuel Synthesis
          </div>
          <div className="tech-feature">
            <span className="tech-dot" style={{ background: 'var(--accent-neural)' }}></span>
            Organic Hull Regeneration
          </div>
          <div className="tech-feature">
            <span className="tech-dot" style={{ background: 'var(--accent-immune)' }}></span>
            Empathic Stress Sensors
          </div>
        </div>
      </div>
    </section>
  )
}
