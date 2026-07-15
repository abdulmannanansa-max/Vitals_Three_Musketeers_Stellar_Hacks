import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Mission.css'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { label: 'DAYS IN TRANSIT', value: '340', suffix: '', color: '#00d4ff' },
  { label: 'ETA KEPLER HAVEN', value: '18', suffix: ' DAYS', color: '#00ff88' },
  { label: 'OVERALL HEALTH', value: '68', suffix: '%', color: '#ffaa00' },
  { label: 'REFUGEES ABOARD', value: '4,000', suffix: '', color: '#aa66ff' },
  { label: 'MORALE', value: 'CAUTIOUS', suffix: '', color: '#ff44aa' },
]

const journeySteps = [
  { icon: '👁️', title: 'Overview', desc: 'Scan all five vital systems at a glance' },
  { icon: '⚠️', title: 'Alert', desc: 'A vital zone flashes — hull lesion detected' },
  { icon: '📈', title: 'Inspect', desc: 'Dive into pulse-wave trends and severity' },
  { icon: '💉', title: 'Treat', desc: 'Choose a treatment, weigh resource costs' },
  { icon: '📋', title: 'Log', desc: 'Record the decision for Ship History' },
  { icon: '😊', title: 'Impact', desc: 'Check how treatment affects passenger morale' },
]

export default function Mission() {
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

      tl.from('.mission-chapter', { opacity: 0, y: 30, duration: 0.4 })
        .from('.mission-title', { opacity: 0, y: 50, duration: 0.6 }, '-=0.2')
        .from('.mission-subtitle', { opacity: 0, y: 30, duration: 0.5 }, '-=0.2')

      // Stats counter animation
      gsap.from('.stat-card', {
        opacity: 0,
        y: 40,
        stagger: 0.1,
        duration: 0.5,
        scrollTrigger: {
          trigger: '.mission-stats',
          start: 'top 80%',
          toggleActions: 'play none none reset',
        }
      })

      // Counter animations for numeric stats
      ScrollTrigger.create({
        trigger: '.mission-stats',
        start: 'top 80%',
        onEnter: () => {
          document.querySelectorAll('.stat-value[data-count]').forEach(el => {
            const target = parseInt(el.dataset.count)
            if (isNaN(target)) return
            const obj = { val: 0 }
            gsap.to(obj, {
              val: target,
              duration: 2,
              ease: 'power2.out',
              onUpdate: () => {
                el.textContent = Math.round(obj.val) + (el.dataset.suffix || '')
              }
            })
          })
        },
        once: true,
      })

      // Journey flow
      gsap.from('.journey-step', {
        opacity: 0,
        x: -40,
        stagger: 0.12,
        duration: 0.5,
        scrollTrigger: {
          trigger: '.mission-journey',
          start: 'top 80%',
          toggleActions: 'play none none reset',
        }
      })

      // Dashboard preview
      gsap.from('.dashboard-preview', {
        opacity: 0,
        y: 60,
        scale: 0.95,
        duration: 1,
        scrollTrigger: {
          trigger: '.dashboard-preview',
          start: 'top 85%',
          toggleActions: 'play none none reset',
        }
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="mission" id="mission">
      <div className="mission-inner">
        <div className="mission-chapter">CHAPTER V</div>
        <h2 className="mission-title">The Mission</h2>
        <p className="mission-subtitle">
          Day 340. Kepler Haven — the last habitable frontier — is 18 days away.
          But Solace is aging. And every system is under strain.
        </p>

        <div className="mission-stats">
          {stats.map((stat, i) => (
            <div key={i} className="stat-card" style={{ '--stat-color': stat.color }}>
              <div className="stat-label">{stat.label}</div>
              <div
                className="stat-value"
                style={{ color: stat.color }}
                data-count={stat.value.replace(/,/g, '')}
                data-suffix={stat.suffix}
              >
                {stat.value === 'CAUTIOUS' ? 'CAUTIOUS' : '0' + stat.suffix}
              </div>
              <div className="stat-pulse">
                <svg viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0,10 L20,10 L25,3 L30,17 L35,6 L40,14 L45,10 L100,10"
                    fill="none" stroke={stat.color} strokeWidth="1.5" opacity="0.4" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        <div className="mission-journey">
          <h3 className="journey-title">THE PHYSICIAN'S JOURNEY</h3>
          <div className="journey-flow">
            {journeySteps.map((step, i) => (
              <div key={i} className="journey-step">
                <div className="journey-icon">{step.icon}</div>
                <div className="journey-content">
                  <div className="journey-step-title">{step.title}</div>
                  <div className="journey-step-desc">{step.desc}</div>
                </div>
                {i < journeySteps.length - 1 && <div className="journey-connector" />}
              </div>
            ))}
          </div>
        </div>

        <div className="dashboard-preview">
          <div className="preview-header">
            <div className="preview-dot red"></div>
            <div className="preview-dot yellow"></div>
            <div className="preview-dot green"></div>
            <span className="preview-title">VITALS — Bio-Diagnostic Interface</span>
          </div>
          <div className="preview-body">
            <div className="preview-sidebar">
              <div className="preview-nav active">Overview</div>
              <div className="preview-nav">Symptoms <span className="nav-badge">3</span></div>
              <div className="preview-nav">Treatment Log</div>
              <div className="preview-nav">Passengers</div>
              <div className="preview-nav">History</div>
            </div>
            <div className="preview-main">
              <div className="preview-topbar">
                <div className="topbar-stat">
                  <span className="topbar-label">HEALTH</span>
                  <span className="topbar-value" style={{ color: '#ffaa00' }}>68%</span>
                </div>
                <div className="topbar-stat">
                  <span className="topbar-label">ETA</span>
                  <span className="topbar-value" style={{ color: '#00ff88' }}>18 DAYS</span>
                </div>
                <div className="topbar-stat">
                  <span className="topbar-label">ONBOARD</span>
                  <span className="topbar-value" style={{ color: '#aa66ff' }}>4,000</span>
                </div>
                <div className="topbar-stat">
                  <span className="topbar-label">DAY</span>
                  <span className="topbar-value" style={{ color: '#00d4ff' }}>340</span>
                </div>
              </div>
              <div className="preview-ship-area">
                <div className="mini-ship-label">Interactive Bioship View</div>
                <div className="mini-vital-dots">
                  <div className="mini-dot" style={{ background: '#00ff88', left: '20%', top: '40%' }}></div>
                  <div className="mini-dot" style={{ background: '#00d4ff', left: '40%', top: '25%' }}></div>
                  <div className="mini-dot" style={{ background: '#ffaa00', left: '65%', top: '30%' }}></div>
                  <div className="mini-dot" style={{ background: '#aa66ff', left: '35%', top: '65%' }}></div>
                  <div className="mini-dot" style={{ background: '#ff44aa', left: '70%', top: '60%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
