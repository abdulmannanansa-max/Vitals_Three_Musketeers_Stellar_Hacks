import { useRef, useMemo, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import './GalaxyBackground.css'

function Stars({ count = 6000 }) {
  const mesh = useRef()

  const [positions, colors, sizes] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)
    const sizes = new Float32Array(count)

    const colorPalette = [
      new THREE.Color('#4488ff'),
      new THREE.Color('#00d4ff'),
      new THREE.Color('#aa66ff'),
      new THREE.Color('#ffffff'),
      new THREE.Color('#ff44aa'),
      new THREE.Color('#00ff88'),
    ]

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = Math.random() * 80 + 5
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i3 + 2] = radius * Math.cos(phi)

      const color = colorPalette[Math.floor(Math.random() * colorPalette.length)]
      colors[i3] = color.r
      colors[i3 + 1] = color.g
      colors[i3 + 2] = color.b

      sizes[i] = Math.random() * 2.5 + 0.3
    }

    return [positions, colors, sizes]
  }, [count])

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.015
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.05
    }
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-size"
          count={count}
          array={sizes}
          itemSize={1}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.15}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function Nebula({ count = 300 }) {
  const mesh = useRef()

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    const nebulaColors = [
      new THREE.Color('#1a0a3e'),
      new THREE.Color('#0a1a4e'),
      new THREE.Color('#2a0a2e'),
      new THREE.Color('#0a2a3e'),
    ]

    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const radius = Math.random() * 50 + 10
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta)
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta)
      positions[i3 + 2] = radius * Math.cos(phi)

      const color = nebulaColors[Math.floor(Math.random() * nebulaColors.length)]
      colors[i3] = color.r
      colors[i3 + 1] = color.g
      colors[i3 + 2] = color.b
    }

    return [positions, colors]
  }, [count])

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.008
      mesh.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.005) * 0.02
    }
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={2.5}
        vertexColors
        transparent
        opacity={0.15}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function SpiralArms({ count = 3000 }) {
  const mesh = useRef()

  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const arms = 3
    
    for (let i = 0; i < count; i++) {
      const i3 = i * 3
      const arm = i % arms
      const armAngle = (arm / arms) * Math.PI * 2
      const distance = Math.random() * 40 + 2
      const angle = armAngle + (distance * 0.15)
      
      const spread = distance * 0.15
      
      positions[i3] = Math.cos(angle) * distance + (Math.random() - 0.5) * spread
      positions[i3 + 1] = (Math.random() - 0.5) * 3
      positions[i3 + 2] = Math.sin(angle) * distance + (Math.random() - 0.5) * spread
    }

    return positions
  }, [count])

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.02
    }
  })

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#4466aa"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  )
}

function CoreGlow() {
  const mesh = useRef()

  useFrame((state) => {
    if (mesh.current) {
      const scale = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1
      mesh.current.scale.set(scale, scale, scale)
    }
  })

  return (
    <mesh ref={mesh}>
      <sphereGeometry args={[3, 32, 32]} />
      <meshBasicMaterial
        color="#1a2a5a"
        transparent
        opacity={0.15}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  )
}

export default function GalaxyBackground({ scrollProgress = 0 }) {
  const canvasRef = useRef()

  return (
    <div className="galaxy-background">
      <Canvas
        ref={canvasRef}
        camera={{ position: [0, 15, 45], fov: 60, near: 0.1, far: 200 }}
        gl={{ antialias: false, alpha: true }}
        dpr={[1, 1.5]}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.1} />
        <Stars count={6000} />
        <SpiralArms count={3000} />
        <Nebula count={300} />
        <CoreGlow />
      </Canvas>
    </div>
  )
}
