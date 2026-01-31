import { useRef, useEffect, Suspense } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Environment } from '@react-three/drei'
import gsap from 'gsap'

function Tree({ position, scaleRef }) {
  const groupRef = useRef()
  useFrame(() => {
    if (groupRef.current && scaleRef?.current !== undefined) {
      const s = scaleRef.current
      groupRef.current.scale.setScalar(s)
    }
  })
  return (
    <group ref={groupRef} position={position} scale={0}>
      <mesh position={[0, 0.5, 0]} castShadow>
        <coneGeometry args={[0.3, 1, 6]} />
        <meshStandardMaterial color="#22c55e" roughness={0.8} metalness={0.1} />
      </mesh>
      <mesh position={[0, 0, 0]} castShadow>
        <cylinderGeometry args={[0.05, 0.08, 0.5, 6]} />
        <meshStandardMaterial color="#8B4513" roughness={0.9} />
      </mesh>
    </group>
  )
}

function Building({ position, size, color }) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={0.7} metalness={0.1} />
    </mesh>
  )
}

function StreetScene({ isAfter, scaleRef }) {
  const trees = []
  for (let i = 0; i < 24; i++) {
    const x = (i % 6) * 2 - 5
    const z = Math.floor(i / 6) * 2 - 2
    trees.push(<Tree key={i} position={[x, 0, z]} scaleRef={scaleRef} />)
  }

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[20, 20]} />
        <meshStandardMaterial
          color={isAfter ? '#86efac' : '#9ca3af'}
          roughness={0.9}
          metalness={0}
        />
      </mesh>
      <Building position={[-8, 2, 0]} size={[3, 4, 4]} color="#e5e7eb" />
      <Building position={[8, 1.5, 0]} size={[2.5, 3, 3]} color="#d1d5db" />
      <Building position={[-6, 1, 5]} size={[2, 2, 2]} color="#f3f4f6" />
      <Building position={[6, 2.5, -4]} size={[3, 5, 3]} color="#e5e7eb" />
      {trees}
    </group>
  )
}

export function Mockup3DScene({ isAfter = true, spot }) {
  const scaleRef = useRef(isAfter ? 1 : 0)
  const containerRef = useRef(null)

  useEffect(() => {
    const obj = { value: scaleRef.current }
    gsap.to(obj, {
      value: isAfter ? 1 : 0.1,
      duration: 2.5,
      ease: 'back.out(1.5)',
      overwrite: true,
      onUpdate: () => {
        scaleRef.current = obj.value
      },
    })
  }, [isAfter])

  useEffect(() => {
    if (!containerRef.current) return
    gsap.fromTo(
      containerRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 2, ease: 'expo.out' }
    )
  }, [])

  return (
    <div ref={containerRef} className="w-full h-full min-h-[400px] rounded-2xl overflow-hidden bg-sky-100">
      <Canvas
        shadows
        camera={{ position: [0, 6, 12], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={isAfter ? 0.6 : 0.4} />
        <directionalLight
          position={[10, 20, 10]}
          intensity={isAfter ? 1.2 : 0.8}
          castShadow
          shadow-mapSize={[1024, 1024]}
          shadow-camera-far={50}
          shadow-camera-left={-20}
          shadow-camera-right={20}
          shadow-camera-top={20}
          shadow-camera-bottom={-20}
        />
        <color attach="background" args={[isAfter ? '#e0f2fe' : '#fef2f2']} />
        <Suspense fallback={null}>
          <StreetScene isAfter={isAfter} scaleRef={scaleRef} />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls
          enablePan={false}
          minPolarAngle={Math.PI / 4}
          maxPolarAngle={Math.PI / 2}
          maxDistance={25}
        />
      </Canvas>
    </div>
  )
}
