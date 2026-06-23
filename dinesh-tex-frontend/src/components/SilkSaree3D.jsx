import { useRef, useMemo, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768)
    check()
    window.addEventListener('resize', check)
    return () => window.removeEventListener('resize', check)
  }, [])
  return isMobile
}

function SilkRibbon({ points, color, offset }) {
  const meshRef = useRef()

  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [])
  const tubeGeo = useMemo(() => new THREE.TubeGeometry(curve, 48, 0.05, 6, false), [])

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.3 + offset
    const pos = meshRef.current.geometry.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const u = (i / pos.count) * Math.PI * 3 + t * 0.2
      pos.setZ(i, pos.getZ(i) + Math.sin(u + (i % 6) / 6 * Math.PI * 2) * 0.001)
      pos.setY(i, pos.getY(i) + Math.sin(u * 0.5 + t) * 0.0005)
    }
    pos.needsUpdate = true
    meshRef.current.geometry.computeVertexNormals()
  })

  return (
    <mesh ref={meshRef} geometry={tubeGeo}>
      <meshPhysicalMaterial color={color} metalness={0.3} roughness={0.2} clearcoat={0.4} side={THREE.DoubleSide} />
    </mesh>
  )
}

function SilkRibbonGroup({ isMobile }) {
  const groupRef = useRef()

  const ribbons = useMemo(() => [
    {
      points: [
        new THREE.Vector3(-2.5, -1.5, 0), new THREE.Vector3(-1.5, 0.8, 0.3), new THREE.Vector3(0, 1.5, -0.2),
        new THREE.Vector3(1.2, 0.8, 0.4), new THREE.Vector3(2, -0.5, -0.1), new THREE.Vector3(2.5, -1.2, 0.2)
      ],
      color: '#8B0000', offset: 0
    },
    {
      points: [
        new THREE.Vector3(-2.5, 0.5, 0.2), new THREE.Vector3(-1.5, 2, -0.3), new THREE.Vector3(-0.3, 2.2, 0.1),
        new THREE.Vector3(0.8, 1.5, 0.3), new THREE.Vector3(1.8, 0.2, -0.2), new THREE.Vector3(2.5, -1, 0.1)
      ],
      color: '#DC143C', offset: 1.5
    },
    {
      points: [
        new THREE.Vector3(-2.5, -2.5, -0.2), new THREE.Vector3(-1.2, -0.8, 0.4), new THREE.Vector3(0.3, 0.5, -0.1),
        new THREE.Vector3(1.2, -0.3, 0.3), new THREE.Vector3(2, -1.8, -0.2), new THREE.Vector3(2.8, -2.5, 0.1)
      ],
      color: '#B22222', offset: 3
    },
    {
      points: [
        new THREE.Vector3(-3, -1, 0.3), new THREE.Vector3(-2, 0.2, -0.2), new THREE.Vector3(-0.8, 1.2, 0.4),
        new THREE.Vector3(0.5, 0.5, -0.1), new THREE.Vector3(1.8, -0.8, 0.3), new THREE.Vector3(3, -1.8, -0.1)
      ],
      color: '#A52A2A', offset: 4.5
    }
  ], [])

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.2
    groupRef.current.rotation.y = Math.sin(t * 0.03) * 0.15
    groupRef.current.position.y = Math.sin(t * 0.04) * 0.05
  })

  return (
    <group ref={groupRef} scale={isMobile ? 1.5 : 1.2}>
      {ribbons.map((r, i) => (
        <SilkRibbon key={i} {...r} />
      ))}
    </group>
  )
}

function GoldRings() {
  const ref = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.2
    ref.current.rotation.x = Math.sin(t * 0.06) * 0.12
    ref.current.rotation.y += 0.002
  })

  return (
    <group ref={ref}>
      {[...Array(4)].map((_, i) => {
        const size = 1 + i * 0.15
        return (
          <mesh key={i} position={[0, i * 0.25 - 0.35, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[size, 0.01, 12, 48]} />
            <meshPhysicalMaterial color="#FFD700" metalness={0.9} roughness={0.1} emissive="#FFD700" emissiveIntensity={0.04} />
          </mesh>
        )
      })}
    </group>
  )
}

function Particles({ count = 80 }) {
  const ref = useRef()

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6
      arr[i * 3 + 2] = (Math.random() - 0.5) * 5
    }
    return arr
  }, [count])

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.2
    const pos = ref.current.geometry.attributes.position
    for (let i = 0; i < count; i++) {
      pos.array[i * 3 + 1] += Math.sin(t + i) * 0.001
      pos.array[i * 3] += Math.cos(t * 0.5 + i * 0.5) * 0.0005
    }
    pos.needsUpdate = true
  })

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#FFD700" size={0.025} transparent opacity={0.4} sizeAttenuation blending={THREE.AdditiveBlending} />
    </points>
  )
}

function Scene({ isMobile }) {
  return (
    <>
      <ambientLight intensity={0.3} color="#FFD700" />
      <directionalLight position={[3, 4, 5]} intensity={0.5} color="#FFF8DC" />
      <directionalLight position={[-3, 2, 3]} intensity={0.3} color="#FF6B35" />
      <pointLight position={[0, 3, 3]} intensity={0.4} color="#FFD700" distance={10} />
      <pointLight position={[0, -2, 4]} intensity={0.2} color="#FF8C00" distance={10} />

      <SilkRibbonGroup isMobile={isMobile} />
      <GoldRings />
      <Particles count={isMobile ? 50 : 80} />
    </>
  )
}

export default function HandloomScene() {
  const isMobile = useIsMobile()

  return (
    <Canvas camera={{ position: [0, 0, isMobile ? 5 : 4], fov: isMobile ? 65 : 55 }}
      dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}
      className="w-full h-full">
      <color attach="background" args={['#080303']} />
      <Scene isMobile={isMobile} />
    </Canvas>
  )
}

function SareeViewer() {
  const ref = useRef()
  const clothRef = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime
    if (ref.current) ref.current.rotation.y += 0.005
    if (clothRef.current) {
      const pos = clothRef.current.geometry.attributes.position
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i)
        const y = pos.getY(i)
        pos.setZ(i, Math.sin(x * 2 + t * 0.5) * 0.1 + Math.cos(y * 1.5 + t * 0.3) * 0.08)
      }
      pos.needsUpdate = true
      clothRef.current.geometry.computeVertexNormals()
    }
  })

  return (
    <group ref={ref}>
      <mesh ref={clothRef} position={[0, 0, 0]} rotation={[0.1, 0, 0]}>
        <planeGeometry args={[2.5, 3.5, 40, 40]} />
        <meshStandardMaterial color="#8B0000" metalness={0.4} roughness={0.4} side={THREE.DoubleSide} />
      </mesh>
      {[-0.8, -0.3, 0.3, 0.8].map((x, i) => (
        <mesh key={i} position={[x, 1.5, 0.05]}>
          <boxGeometry args={[0.04, 0.01, 0.01]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#FFD700' : '#D4AF37'} metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
      {[-0.8, -0.3, 0.3, 0.8].map((x, i) => (
        <mesh key={i + 4} position={[x, -1.5, 0.05]}>
          <boxGeometry args={[0.04, 0.01, 0.01]} />
          <meshStandardMaterial color={i % 2 === 0 ? '#FFD700' : '#D4AF37'} metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
      {[...Array(3)].map((_, i) => (
        <mesh key={i + 8} position={[0, -1 + i * 0.8, 0.06]}>
          <boxGeometry args={[1.6, 0.006, 0.005]} />
          <meshStandardMaterial color="#FFD700" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
    </group>
  )
}

export function MiniSareeCanvas() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 2.5], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[2, 2, 2]} intensity={1} />
        <pointLight position={[0, 0, 2]} intensity={0.5} color="#FFD700" />
        <SareeViewer />
      </Canvas>
    </div>
  )
}
