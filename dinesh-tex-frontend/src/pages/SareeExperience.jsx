import { useState, Suspense, useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Sparkles } from '@react-three/drei'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiRotateCcw } from 'react-icons/fi'
import * as THREE from 'three'

const colors = [
  { name: 'Royal Maroon', hex: '#8B0000' },
  { name: 'Deep Crimson', hex: '#DC143C' },
  { name: 'Temple Gold', hex: '#D4AF37' },
  { name: 'Forest Green', hex: '#006400' },
  { name: 'Navy Blue', hex: '#000080' },
  { name: 'Royal Purple', hex: '#800080' },
  { name: 'Hot Pink', hex: '#FF69B4' },
  { name: 'Ivory', hex: '#FFFFF0' },
]

const designs = ['Traditional', 'Temple Border', 'Bridal Zari', 'Floral Motif']

function SilkBody({ color }) {
  const ref = useRef()

  const geometry = useMemo(() => {
    const w = 3.5, h = 5
    const wSeg = 35, hSeg = 50
    const geo = new THREE.BufferGeometry()
    const vertices = [], uvs = [], indices = []

    for (let j = 0; j <= hSeg; j++) {
      for (let i = 0; i <= wSeg; i++) {
        const u = i / wSeg
        const v = j / hSeg
        let x = (u - 0.5) * w
        let y = (v - 0.5) * h
        let z = 0

        z += Math.sin(u * Math.PI * 3) * 0.12
        z += Math.cos(v * Math.PI * 2) * 0.08

        if (v < 0.2) {
          const f = (0.2 - v) / 0.2
          z += f * Math.sin(u * Math.PI * 10) * 0.15
          y -= f * 0.5
        }

        if (v > 0.7) {
          const f = (v - 0.7) / 0.3
          z += f * Math.sin(u * Math.PI * 6) * 0.2
        }

        if (u < 0.08 || u > 0.92) {
          const edge = u < 0.08 ? (0.08 - u) / 0.08 : (u - 0.92) / 0.08
          z -= edge * 0.3
          y -= edge * 0.2
        }

        vertices.push(x, y, z)
        uvs.push(u, v)
      }
    }

    for (let j = 0; j < hSeg; j++) {
      for (let i = 0; i < wSeg; i++) {
        const a = j * (wSeg + 1) + i
        const b = a + 1
        const c = (j + 1) * (wSeg + 1) + i
        const d = c + 1
        indices.push(a, c, b, b, c, d)
      }
    }

    geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3))
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2))
    geo.setIndex(indices)
    geo.computeVertexNormals()
    return geo
  }, [])

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.2
    const pos = ref.current.geometry.attributes.position
    for (let i = 0; i < pos.count; i++) {
      const u = (i % 36) / 35
      const v = Math.floor(i / 36) / 50
      const wave = Math.sin(u * Math.PI * 3 + t * 0.5) * 0.1 +
                   Math.cos(v * Math.PI * 2 + t * 0.3) * 0.06 +
                   Math.sin((u + v) * Math.PI * 4 + t * 0.2) * 0.04
      pos.setZ(i, wave)
    }
    pos.needsUpdate = true
    ref.current.geometry.computeVertexNormals()
  })

  return (
    <mesh ref={ref} geometry={geometry} rotation={[0.15, 0, 0]}>
      <meshPhysicalMaterial
        color={color}
        metalness={0.25}
        roughness={0.3}
        clearcoat={0.5}
        clearcoatRoughness={0.3}
        sheen={1}
        sheenColor="#FFD700"
        sheenRoughness={0.3}
        side={THREE.DoubleSide}
      />
    </mesh>
  )
}

function TempleBorder({ color = '#D4AF37' }) {
  const ref = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.2
    ref.current.position.z = Math.sin(t * 0.3) * 0.03
  })

  return (
    <group ref={ref} rotation={[0.15, 0, 0]}>
      <mesh position={[0, 2.5, 0.02]}>
        <boxGeometry args={[3.6, 0.25, 0.01]} />
        <meshPhysicalMaterial color={color} metalness={0.85} roughness={0.15} emissive={color} emissiveIntensity={0.08} />
      </mesh>
      <mesh position={[0, -2.5, 0.02]}>
        <boxGeometry args={[3.6, 0.25, 0.01]} />
        <meshPhysicalMaterial color={color} metalness={0.85} roughness={0.15} emissive={color} emissiveIntensity={0.08} />
      </mesh>
      <mesh position={[-1.78, 0, 0.02]}>
        <boxGeometry args={[0.06, 5, 0.01]} />
        <meshPhysicalMaterial color={color} metalness={0.85} roughness={0.15} emissive={color} emissiveIntensity={0.08} />
      </mesh>
      <mesh position={[1.78, 0, 0.02]}>
        <boxGeometry args={[0.06, 5, 0.01]} />
        <meshPhysicalMaterial color={color} metalness={0.85} roughness={0.15} emissive={color} emissiveIntensity={0.08} />
      </mesh>

      {[...Array(5)].map((_, i) => (
        <mesh key={`tb${i}`} position={[0, 2.35 - i * 0.03, 0.025]}>
          <boxGeometry args={[3.4, 0.01, 0.005]} />
          <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
      {[...Array(5)].map((_, i) => (
        <mesh key={`bb${i}`} position={[0, -2.35 + i * 0.03, 0.025]}>
          <boxGeometry args={[3.4, 0.01, 0.005]} />
          <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.1} />
        </mesh>
      ))}

      {[...Array(12)].map((_, i) => {
        const angle = (i / 12) * Math.PI * 2
        const cx = Math.cos(angle) * 0.06
        const cy = Math.sin(angle) * 0.06
        return (
          <group key={`motif${i}`}>
            {[0, 1, 2].map((row) => (
              <mesh key={row} position={[-1.4 + row * 1.4, 2.35, 0.03]}>
                <sphereGeometry args={[0.03, 8, 8]} />
                <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.1} emissive={color} emissiveIntensity={0.15} />
              </mesh>
            ))}
          </group>
        )
      })}
    </group>
  )
}

function PalluDesign({ color = '#D4AF37' }) {
  const ref = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.2
    ref.current.position.z = Math.sin(t * 0.3) * 0.03
  })

  return (
    <group ref={ref} position={[0, -2.2, 0.03]} rotation={[0.15, 0, 0]}>
      {[...Array(8)].map((_, i) => (
        <mesh key={i} position={[-1.2 + i * 0.35, 0, 0]}>
          <boxGeometry args={[0.01, 0.5, 0.003]} />
          <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.1} emissive={color} emissiveIntensity={0.1} />
        </mesh>
      ))}
      {[...Array(3)].map((_, i) => (
        <mesh key={`h${i}`} position={[0, -0.2 + i * 0.2, 0]}>
          <boxGeometry args={[2.4, 0.01, 0.003]} />
          <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.1} emissive={color} emissiveIntensity={0.1} />
        </mesh>
      ))}
      <mesh position={[0, 0, -0.005]}>
        <torusGeometry args={[0.15, 0.008, 8, 16]} />
        <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  )
}

function Buttas({ color = '#D4AF37' }) {
  const ref = useRef()

  useFrame((state) => {
    ref.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.15) * 0.01
  })

  const buttas = useMemo(() => {
    const arr = []
    for (let j = 0; j < 6; j++) {
      for (let i = 0; i < 5; i++) {
        const offsetX = (Math.random() - 0.5) * 0.15
        const offsetY = (Math.random() - 0.5) * 0.1
        arr.push({
          x: -1.3 + i * 0.65 + offsetX,
          y: -1.8 + j * 0.7 + offsetY,
          scale: 0.5 + Math.random() * 0.4,
          rot: Math.random() * 0.3,
        })
      }
    }
    return arr
  }, [])

  return (
    <group ref={ref} rotation={[0.15, 0, 0]}>
      {buttas.map((b, i) => (
        <group key={i} position={[b.x, b.y, 0.04]} scale={b.scale}>
          <mesh>
            <dodecahedronGeometry args={[0.035, 0]} />
            <meshPhysicalMaterial color={color} metalness={0.9} roughness={0.1} emissive={color} emissiveIntensity={0.15} />
          </mesh>
        </group>
      ))}
    </group>
  )
}

function SareeModel({ color, wireframe }) {
  const ref = useRef()

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.2
    ref.current.rotation.y = Math.sin(t * 0.04) * 0.1
    ref.current.position.y = Math.sin(t * 0.06) * 0.03
  })

  return (
    <group ref={ref}>
      <SilkBody color={color} />
      <TempleBorder />
      {!wireframe && <Buttas />}
      <PalluDesign />
    </group>
  )
}

export default function SareeExperience() {
  const [selectedColor, setSelectedColor] = useState('#8B0000')
  const [selectedDesign, setSelectedDesign] = useState('Traditional')
  const [wireframe, setWireframe] = useState(false)

  return (
    <>
      <Helmet><title>3D Saree Experience | Dinesh Tex</title></Helmet>
      <div className="bg-maroon-950 py-16 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <span className="font-poppins text-gold-500/60 text-xs tracking-[0.3em] uppercase mb-3 block">Interactive Experience</span>
          <h1 className="font-playfair text-gold-500 text-4xl md:text-5xl mb-3">3D Saree Experience</h1>
          <div className="w-20 h-1 bg-gold-gradient mx-auto mb-4 rounded-full" />
          <p className="font-poppins text-white/40 text-sm">Interact with our silk sarees in stunning 3D</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 rounded-3xl overflow-hidden border border-gold-500/10 shadow-2xl relative" style={{ height: '600px', background: 'linear-gradient(135deg, #1a0808, #0f0505, #1a0a0a)' }}>
            <Canvas camera={{ position: [0, 1, 5.5], fov: 40 }} shadows>
              <ambientLight intensity={0.6} />
              <directionalLight position={[3, 5, 4]} intensity={1.2} color="#FFF5E0" />
              <directionalLight position={[-3, 3, 2]} intensity={0.6} color="#FFD700" />
              <pointLight position={[0, 3, 3]} intensity={0.8} color="#FFF8DC" />
              <pointLight position={[2, -1, 4]} intensity={0.4} color="#FF8C00" />

              <Suspense fallback={null}>
                <SareeModel color={selectedColor} wireframe={wireframe} />
                <ContactShadows position={[0, -2.8, 0]} opacity={0.3} scale={10} blur={2} color="#8B0000" />
                <Sparkles count={20} scale={5} size={1} speed={0.2} color="#D4AF37" opacity={0.3} />
              </Suspense>

              <OrbitControls enablePan={false} minDistance={3} maxDistance={9} minPolarAngle={Math.PI / 5} maxPolarAngle={Math.PI / 2.5} autoRotate autoRotateSpeed={0.3} />
            </Canvas>

            <div className="absolute bottom-4 left-4 right-4 flex justify-center">
              <span className="font-poppins text-white/20 text-xs">Drag to rotate · Scroll to zoom</span>
            </div>
          </div>

          <div className="space-y-5">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="bg-maroon-950/50 p-5 rounded-2xl border border-gold-500/10">
              <h3 className="font-playfair text-gold-500 text-lg mb-3">Silk Color</h3>
              <div className="grid grid-cols-4 gap-2">
                {colors.map((c) => (
                  <motion.button key={c.hex} whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                    onClick={() => setSelectedColor(c.hex)}
                    className={`w-full aspect-square rounded-xl border-2 transition-all ${selectedColor === c.hex ? 'border-gold-500 ring-2 ring-gold-500/30' : 'border-white/10 hover:border-gold-500/30'}`}
                    style={{ backgroundColor: c.hex }} title={c.name}>
                    {selectedColor === c.hex && <span className="text-white text-xs font-bold">✓</span>}
                  </motion.button>
                ))}
              </div>
              <p className="font-poppins text-gold-300/40 text-xs mt-2 text-center">{colors.find(c => c.hex === selectedColor)?.name}</p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }} className="bg-maroon-950/50 p-5 rounded-2xl border border-gold-500/10">
              <h3 className="font-playfair text-gold-500 text-lg mb-3">Design</h3>
              <div className="space-y-2">
                {designs.map((d) => (
                  <motion.button key={d} whileHover={{ x: 4 }} onClick={() => setSelectedDesign(d)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl font-poppins text-sm transition-all ${selectedDesign === d ? 'bg-gold-500/10 text-gold-500 border border-gold-500/20' : 'bg-white/5 text-white/50 border border-white/5 hover:border-gold-500/10'}`}>
                    {d}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="bg-maroon-950/50 p-5 rounded-2xl border border-gold-500/10">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                onClick={() => setWireframe(!wireframe)}
                className={`w-full flex items-center gap-2 px-4 py-2.5 rounded-xl font-poppins text-sm transition-all ${wireframe ? 'bg-gold-500/10 text-gold-500 border border-gold-500/20' : 'bg-white/5 text-white/50 border border-white/5'}`}>
                <FiRotateCcw size={14} /> {wireframe ? 'Solid View' : 'Wireframe View'}
              </motion.button>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}
              className="bg-gradient-to-br from-gold-500/10 to-maroon-950 p-5 rounded-2xl text-center border border-gold-500/20">
              <p className="font-playfair text-gold-500 text-lg mb-1">Like what you see?</p>
              <p className="font-poppins text-white/40 text-xs mb-3">Available in this color</p>
              <a href="/products" className="btn-gold w-full block text-center">Shop Now</a>
            </motion.div>
          </div>
        </div>
      </div>
    </>
  )
}
