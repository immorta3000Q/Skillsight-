'use client'

import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function StitchedGrid() {
  const groupRef = useRef<THREE.Group>(null)
  const lineRef = useRef<THREE.LineSegments>(null)
  
  const gridSize = 20
  const divisions = 20
  
  // Create a grid of points and some "stitching" lines
  const [positions, linePositions] = useMemo(() => {
    const points = []
    const lines = []
    
    // Create base grid points
    for (let i = 0; i <= divisions; i++) {
      for (let j = 0; j <= divisions; j++) {
        const x = (i / divisions - 0.5) * gridSize
        const z = (j / divisions - 0.5) * gridSize
        points.push(x, 0, z)
      }
    }

    // Create random "stitching" connections
    for (let i = 0; i < 200; i++) {
      const x1 = (Math.random() - 0.5) * gridSize
      const y1 = (Math.random() - 0.5) * 2
      const z1 = (Math.random() - 0.5) * gridSize
      
      const x2 = x1 + (Math.random() - 0.5) * 2
      const y2 = y1 + (Math.random() - 0.5) * 2
      const z2 = z1 + (Math.random() - 0.5) * 2
      
      lines.push(x1, y1, z1, x2, y2, z2)
    }

    return [new Float32Array(points), new Float32Array(lines)]
  }, [])

  useFrame((state) => {
    if (!groupRef.current) return
    
    // Interaction: Rotate based on mouse
    const x = state.pointer.x * 0.2
    const y = state.pointer.y * 0.2
    
    groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, x, 0.05)
    groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, -y, 0.05)
    
    // Subtle breathing motion
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1
  })

  return (
    <group ref={groupRef}>
      {/* The main data grid */}
      <gridHelper args={[gridSize, divisions, '#4f46e5', '#1e1b4b']} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, -2]} />
      
      {/* Floating stitching lines */}
      <lineSegments ref={lineRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[linePositions, 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#6366f1" transparent opacity={0.2} blending={THREE.AdditiveBlending} />
      </lineSegments>

      {/* Floating data points */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial size={0.05} color="#818cf8" transparent opacity={0.4} sizeAttenuation />
      </points>
    </group>
  )
}

export function Background3D() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#020203] overflow-hidden pointer-events-none">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#6366f1" />
        <StitchedGrid />
      </Canvas>
      {/* Dark overlay to ensure text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neutral-950/50 to-neutral-950" />
    </div>
  )
}
