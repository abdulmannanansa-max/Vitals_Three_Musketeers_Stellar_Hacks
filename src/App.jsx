import { useState, useEffect } from 'react'
import GalaxyBackground from './components/GalaxyBackground'
import Hero from './components/Hero'
import Catastrophe from './components/Catastrophe'
import Survivors from './components/Survivors'
import MeetSolace from './components/MeetSolace'
import FiveVitals from './components/FiveVitals'
import Physician from './components/Physician'
import Mission from './components/Mission'
import Uniqueness from './components/Uniqueness'
import CallToAction from './components/CallToAction'
import './App.css'

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight
      const currentProgress = window.scrollY / (totalHeight || 1)
      setScrollProgress(currentProgress)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app-container">
      {/* 3D Galaxy background */}
      <GalaxyBackground scrollProgress={scrollProgress} />

      {/* Story Sections */}
      <div className="sections-container">
        <Hero />
        <Catastrophe />
        <Survivors />
        <MeetSolace />
        <FiveVitals />
        <Physician />
        <Mission />
        <Uniqueness />
        <CallToAction />
      </div>
    </div>
  )
}
