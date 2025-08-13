'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function HomePage() {
  const [isVisible, setIsVisible] = useState(false)
  const [currentTech, setCurrentTech] = useState(0)
  const [hoveredTech, setHoveredTech] = useState<string | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  const techStack = ['React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'JavaScript']
  const codeSnippets = [
    "console.log('Welcome!');//",
    "const learn = () => {/*...*/};",
    "npm install knowledge",
    "git commit -m 'progress'",
    "function teach() { return 'tech'; }"
  ]

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentTech((prev) => (prev + 1) % techStack.length)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Particle Background Component
  const Particles = () => {
    const particlesRef = useRef<THREE.Mesh[]>([])
    const count = 100

    useFrame(() => {
      particlesRef.current.forEach((particle) => {
        const position = particle.position
        position.z += 0.01
        if (position.z > 50) position.z -= 100
      })
    })

    return (
      <>
        {[...Array(count)].map((_, i) => (
          <mesh
            key={i}
            ref={(el) => (particlesRef.current[i] = el!)}
            position={[
              (Math.random() - 0.5) * 100,
              (Math.random() - 0.5) * 100,
              (Math.random() - 0.5) * 100
            ]}
          >
            <sphereGeometry args={[0.2, 16, 16]} />
            <meshBasicMaterial color={Math.random() > 0.5 ? '#22d3ee' : '#a855f7'} />
          </mesh>
        ))}
      </>
    )
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 text-white overflow-hidden">
      {/* 3D Particle Background */}
      <div className="absolute inset-0 z-0">
        <Canvas>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} />
          <Particles />
        </Canvas>
      </div>

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="fixed top-0 w-full z-50 bg-black/30 backdrop-blur-lg border-b border-white/10"
      >
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              className="flex items-center space-x-3"
              whileHover={{ scale: 1.05 }}
            >
              <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-cyan-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-xl font-bold">{'</>'}</span>
              </div>
              <span className="text-2xl font-extrabold bg-gradient-to-r from-white to-purple-400 bg-clip-text text-transparent">
                Let Me Console You
              </span>
            </motion.div>
            <div className="hidden md:flex space-x-10">
              {['Home', 'About', 'Content', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="relative text-lg font-medium hover:text-purple-300 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  {item}
                  <motion.span
                    className="absolute bottom-0 left-0 w-0 h-0.5 bg-purple-500"
                    whileHover={{ width: '100%' }}
                    transition={{ duration: 0.3 }}
                  />
                </motion.a>
              ))}
            </div>
            <button className="md:hidden text-3xl hover:text-purple-300 transition-colors">☰</button>
          </div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 z-10">
        <div className="container mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: isVisible ? 1 : 0, y: isVisible ? 0 : 50 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            <h1 className="text-5xl md:text-8xl font-extrabold mb-8 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 bg-clip-text text-transparent leading-tight tracking-tight">
              Let Me Console You
            </h1>

            <div className="text-xl md:text-2xl mb-10 text-gray-200 max-w-4xl mx-auto">
              <p className="mb-6">Master tech with engaging tutorials and hands-on coding</p>
              <div className="flex items-center justify-center space-x-3">
                <span>Currently exploring:</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={techStack[currentTech]}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.5 }}
                    className="bg-gradient-to-r from-purple-600 to-cyan-600 px-5 py-2 rounded-full font-semibold text-white shadow-lg"
                  >
                    {techStack[currentTech]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-8 mb-16">
              <motion.button
                whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(239, 68, 68, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-red-600 to-red-800 px-10 py-4 rounded-full font-semibold text-lg flex items-center space-x-3 shadow-xl"
              >
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a2.985 2.985 0 0 0-2.102-2.116C19.578 3.552 12 3.552 12 3.552s-7.578 0-9.396.518A2.985 2.985 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a2.985 2.985 0 0 0 2.102 2.116c1.818.518 9.396.518 9.396.518s7.578 0 9.396-.518a2.985 2.985 0 0 0 2.102-2.116C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.75 15.568V8.432L15.5 12l-5.75 3.568z"/>
                </svg>
                <span>Subscribe on YouTube</span>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(167, 139, 250, 0.5)' }}
                whileTap={{ scale: 0.95 }}
                className="border-2 border-purple-600 hover:bg-purple-600/20 px-10 py-4 rounded-full font-semibold text-lg transition-all duration-300"
              >
                View Latest Content
              </motion.button>
            </div>

            {/* Stats with Interactive Hover */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              {[
                { value: '50+', label: 'Tutorial Videos', color: 'cyan-500' },
                { value: '1K+', label: 'Students Helped', color: 'purple-500' },
                { value: '10+', label: 'Technologies Covered', color: 'pink-500' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/20 transition-all duration-300"
                  whileHover={{ scale: 1.05, boxShadow: `0 0 20px rgba(${stat.color === 'cyan-500' ? '34, 211, 238' : stat.color === 'purple-500' ? '167, 139, 250' : '236, 72, 153'}, 0.3)` }}
                >
                  <div className={`text-4xl font-extrabold text-${stat.color} mb-3`}>{stat.value}</div>
                  <div className="text-gray-300">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <div className="w-8 h-12 border-2 border-white/40 rounded-full flex justify-center">
            <motion.div
              className="w-1.5 h-4 bg-white/80 rounded-full mt-2"
              animate={{ opacity: [0.8, 0.2, 0.8] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
          </div>
        </motion.div>
      </section>

      {/* About Section with Interactive Tech Cards */}
      <section id="about" className="py-24 bg-black/30 z-10 relative">
        <div className="container mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h2 className="text-5xl font-extrabold mb-10 bg-gradient-to-r from-cyan-500 to-purple-500 bg-clip-text text-transparent">
              About the Channel
            </h2>
            <p className="text-xl text-gray-200 mb-12 leading-relaxed">
              Welcome to Let Me Console You, your hub for mastering tech through engaging, hands-on tutorials. 
              From beginner basics to advanced coding techniques, I make complex concepts accessible and fun for developers at all levels.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { tech: 'JavaScript', emoji: '🟨', desc: 'Dynamic scripting for web' },
                { tech: 'React', emoji: '⚛️', desc: 'Build interactive UIs' },
                { tech: 'Next.js', emoji: '▲', desc: 'Server-side rendering made easy' },
                { tech: 'Node.js', emoji: '🟢', desc: 'Scalable backend solutions' }
              ].map((item, index) => (
                <motion.div
                  key={item.tech}
                  className="relative bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-lg rounded-xl p-8 border border-white/20 hover:border-purple-600/50 transition-all duration-300 overflow-hidden"
                  whileHover={{ scale: 1.05, rotate: 2 }}
                  onHoverStart={() => setHoveredTech(item.tech)}
                  onHoverEnd={() => setHoveredTech(null)}
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-cyan-600/20"
                    animate={{ opacity: hoveredTech === item.tech ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  />
                  <div className="relative text-3xl mb-4">{item.emoji}</div>
                  <h3 className="text-xl font-semibold text-white mb-3">{item.tech}</h3>
                  <p className="text-gray-300 text-sm">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section with Parallax Effect */}
      <section className="py-24 bg-gradient-to-r from-purple-700/30 to-cyan-700/30 z-10 relative">
        <motion.div
          className="container mx-auto px-6 text-center"
          style={{ y: mousePosition.y / 50 }}
        >
          <h2 className="text-5xl font-extrabold mb-8 text-white">Ready to Level Up Your Coding?</h2>
          <p className="text-xl text-gray-200 mb-10 max-w-3xl mx-auto">
            Join a thriving community of developers learning and growing with Let Me Console You
          </p>
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: '0 0 20px rgba(167, 139, 250, 0.5)' }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-purple-600 to-cyan-600 px-14 py-5 rounded-full font-bold text-lg shadow-2xl"
          >
            Start Learning Today
          </motion.button>
        </motion.div>
      </section>
    </div>
  )
}