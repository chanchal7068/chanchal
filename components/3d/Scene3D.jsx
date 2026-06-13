'use client'

import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, MeshDistortMaterial, Float, Stars, Ring } from '@react-three/drei'
import * as THREE from 'three'

function AnimatedSphere() {
  const meshRef = useRef(null)

  useFrame((state) => {
    if (!meshRef.current) return
    meshRef.current.rotation.x = state.clock.getElapsedTime() * 0.1
    meshRef.current.rotation.y = state.clock.getElapsedTime() * 0.15
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      {/* <Sphere ref={meshRef} args={[1.8, 128, 128]}>
        <MeshDistortMaterial
          color="#C9A84C"
          attach="material"
          distort={0.35}
          speed={2}
          roughness={0.1}
          metalness={0.9}
          wireframe={false}
        />
      </Sphere> */}

      {/* Outer ring */}
      <Ring args={[2.2, 2.4, 64]} rotation={[Math.PI / 3, 0, 0]}>
        <meshBasicMaterial color="#C9A84C" opacity={0.2} transparent />
      </Ring>

      {/* Second ring */}
      <Ring args={[2.6, 2.65, 64]} rotation={[-Math.PI / 4, Math.PI / 6, 0]}>
        <meshBasicMaterial color="#E8C97A" opacity={0.1} transparent />
      </Ring>
    </Float>
  )
}

function ParticleField() {
  const count = 300
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return arr
  }, [])

  const ref = useRef(null)
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.02
    }
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#C9A84C" opacity={0.5} transparent />
    </points>
  )
}

export default function Scene3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 60 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={2} color="#C9A84C" />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#ffffff" />
      <spotLight position={[0, 10, 0]} angle={0.3} penumbra={1} intensity={1} />

      <AnimatedSphere />
      <ParticleField />
      <Stars radius={80} depth={50} count={2000} factor={4} saturation={0} fade speed={0.5} />
    </Canvas>
  )
}
