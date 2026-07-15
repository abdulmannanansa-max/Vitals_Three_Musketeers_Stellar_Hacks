import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Catastrophe.css'

gsap.registerPlugin(ScrollTrigger)

export default function Catastrophe() {
  const sectionRef = useRef(null)
  const counterRef = useRef(null)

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

      tl.from('.catastrophe-label', {
        opacity: 0,
        y: 40,
        duration: 0.5,
      })
      .from('.catastrophe-title', {
        opacity: 0,
        y: 60,
        scale: 0.9,
        duration: 0.8,
      }, '-=0.2')
      .from('.catastrophe-line', {
        opacity: 0,
        x: -60,
        stagger: 0.15,
        duration: 0.6,
      }, '-=0.3')
      .from('.catastrophe-counter', {
        opacity: 0,
        scale: 0.5,
        duration: 0.5,
      }, '-=0.2')

      // Counter animation
      ScrollTrigger.create({
        trigger: '.catastrophe-counter',
        start: 'top 80%',
        onEnter: () => {
          const obj = { val: 12 }
          gsap.to(obj, {
            val: 0,
            duration: 2,
            ease: 'power2.inOut',
            onUpdate: () => {
              if (counterRef.current) {
                counterRef.current.textContent = Math.round(obj.val)
              }
            }
          })
        },
        once: true,
      })

      // Floating particles
      gsap.utils.toArray('.cata-particle').forEach((el, i) => {
        gsap.to(el, {
          y: `random(-100, 100)`,
          x: `random(-80, 80)`,
          opacity: 0,
          scale: 0,
          duration: `random(2, 5)`,
          delay: i * 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reset',
          },
          ease: 'power2.out',
        })
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="catastrophe" id="catastrophe">
      <div className="catastrophe-inner">
        <div className="catastrophe-label">CHAPTER I</div>
        <h2 className="catastrophe-title">
          The Aurelian<br />
          <span className="text-glow-danger">Supernova Cascade</span>
        </h2>

        <div className="catastrophe-lines">
          <p className="catastrophe-line">
            <span className="line-accent">Three days.</span> That's all it took.
          </p>
          <p className="catastrophe-line">
            A chain reaction of dying stars rippled through the Aurelian sector,
          </p>
          <p className="catastrophe-line">
            consuming everything in waves of fire and silence.
          </p>
        </div>

        <div className="catastrophe-counter">
          <div className="counter-label">HOME SYSTEMS REMAINING</div>
          <div className="counter-value" ref={counterRef}>12</div>
          <div className="counter-status">TOTAL LOSS</div>
        </div>

        {/* Explosion particles */}
        <div className="cata-particles">
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="cata-particle"
              style={{
                left: `${45 + Math.random() * 10}%`,
                top: `${40 + Math.random() * 20}%`,
                width: `${Math.random() * 6 + 2}px`,
                height: `${Math.random() * 6 + 2}px`,
                background: ['#ff3344', '#ff8844', '#ffaa00', '#ff6644'][Math.floor(Math.random() * 4)],
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
