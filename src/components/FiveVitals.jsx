import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './FiveVitals.css'

gsap.registerPlugin(ScrollTrigger)

const vitals = [
  {
    id: 'engine',
    number: '01',
    name: 'Engine Heartbeat',
    status: 'ARRHYTHMIA DETECTED',
    color: '#00ff88',
    description: 'The bioship\'s engine doesn\'t combust fuel — it beats. A living cardiac organ pumps bio-plasma through the vessel. When the rhythm falters, Solace loses propulsion... and hope.',
    metric: '62 BPM',
    metricLabel: 'ENGINE PULSE',
    wave: 'M0,30 L30,30 L40,30 L50,10 L55,50 L60,5 L65,55 L70,25 L80,30 L100,30 L110,30 L120,28 L125,32 L130,30 L160,30 L170,30 L180,12 L185,48 L190,8 L195,52 L200,28',
  },
  {
    id: 'hull',
    number: '02',
    name: 'Hull Skin Integrity',
    status: 'LESION SPREADING',
    color: '#00d4ff',
    description: 'Solace\'s hull is living skin — translucent, self-healing, threaded with bioluminescent veins. But 340 days of cosmic radiation have opened lesions that outpace regeneration.',
    metric: '73%',
    metricLabel: 'INTEGRITY',
    wave: 'M0,30 L20,30 L30,25 L40,35 L50,20 L60,40 L70,22 L80,38 L90,24 L100,36 L110,26 L120,34 L130,28 L140,32 L150,30 L160,28 L170,32 L180,26 L190,34 L200,30',
  },
  {
    id: 'neural',
    number: '03',
    name: 'Neural Memory Core',
    status: 'MEMORY DRIFT',
    color: '#ffaa00',
    description: 'The ship thinks. It remembers. Its neural core stores star maps, crew memories, and centuries of coral wisdom. But memory drift means Solace is forgetting — routes, faces, itself.',
    metric: '84%',
    metricLabel: 'COHERENCE',
    wave: 'M0,30 L15,28 L30,32 L45,25 L55,35 L65,20 L70,40 L80,15 L90,45 L100,30 L110,30 L125,28 L135,32 L145,22 L155,38 L165,30 L175,26 L185,34 L200,30',
  },
  {
    id: 'fuel',
    number: '04',
    name: 'Fuel Digestion',
    status: 'NUTRIENT DEFICIT',
    color: '#aa66ff',
    description: 'Solace doesn\'t refuel — it eats. Stellar dust is ingested, broken down by symbiotic organisms in its fuel gut. But the dust is thinning, and Solace is starving.',
    metric: '45%',
    metricLabel: 'SATURATION',
    wave: 'M0,30 L20,28 L40,32 L50,26 L60,34 L80,30 L90,28 L100,32 L110,30 L130,28 L140,32 L150,26 L160,34 L170,30 L180,28 L190,32 L200,30',
  },
  {
    id: 'immune',
    number: '05',
    name: 'Immune Shield Response',
    status: 'WEAKENED',
    color: '#ff44aa',
    description: 'Instead of energy shields, Solace projects an immune response — a living barrier of reactive cells. As it weakens, micro-debris and cosmic parasites breach the outer membrane.',
    metric: '58%',
    metricLabel: 'SHIELD POWER',
    wave: 'M0,30 L25,30 L35,22 L45,38 L55,18 L60,42 L65,30 L85,30 L95,24 L105,36 L115,20 L120,40 L125,30 L145,30 L155,26 L165,34 L175,22 L180,38 L185,30 L200,30',
  },
]

export default function FiveVitals() {
  const sectionRef = useRef(null)
  const trackRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section header animation
      gsap.from('.vitals-header', {
        opacity: 0,
        y: 50,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          toggleActions: 'play none none reset',
        }
      })

      // Horizontal scroll
      const track = trackRef.current
      const cards = gsap.utils.toArray('.vital-card')

      if (cards.length > 0 && track) {
        const totalScroll = track.scrollWidth - window.innerWidth

        gsap.to(track, {
          x: -totalScroll,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: () => `+=${totalScroll}`,
            scrub: 1,
            pin: true,
            anticipatePin: 1,
          }
        })

        // Card entrance animations
        cards.forEach((card, i) => {
          gsap.from(card, {
            opacity: 0,
            x: 100,
            scale: 0.9,
            duration: 0.6,
            scrollTrigger: {
              trigger: card,
              containerAnimation: gsap.to(track, {
                x: -totalScroll,
                ease: 'none',
              }),
              start: 'left 80%',
              toggleActions: 'play none none reset',
            }
          })
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="five-vitals" id="five-vitals">
      <div className="vitals-header">
        <div className="vitals-chapter">CHAPTER III</div>
        <h2 className="vitals-title">The Five Vitals</h2>
        <p className="vitals-desc">Every living system. Every symptom. One dashboard.</p>
      </div>

      <div ref={trackRef} className="vitals-track">
        {vitals.map((vital) => (
          <div key={vital.id} className="vital-card" style={{ '--vital-color': vital.color }}>
            <div className="vital-number">{vital.number}</div>
            <div className="vital-status-badge">{vital.status}</div>
            <h3 className="vital-name">{vital.name}</h3>

            <div className="vital-wave-container">
              <svg viewBox="0 0 200 60" preserveAspectRatio="none" className="vital-wave">
                <path
                  d={vital.wave}
                  fill="none"
                  stroke={vital.color}
                  strokeWidth="2"
                  className="wave-path"
                />
              </svg>
              <div className="wave-glow" style={{ background: `linear-gradient(90deg, transparent, ${vital.color}20, transparent)` }}></div>
            </div>

            <div className="vital-metric">
              <div className="metric-value" style={{ color: vital.color }}>{vital.metric}</div>
              <div className="metric-label">{vital.metricLabel}</div>
            </div>

            <p className="vital-description">{vital.description}</p>

            <div className="vital-bar">
              <div className="vital-bar-fill" style={{
                background: vital.color,
                width: vital.metric.replace('%', '') + '%',
                boxShadow: `0 0 15px ${vital.color}80`,
              }}></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
