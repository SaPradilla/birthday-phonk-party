import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Confetti from 'react-confetti'
import Hero from './components/Hero'
import InteractiveButtons from './components/InteractiveButtons'
import MotivationalMessages from './components/MotivationalMessages'
import AgeCounter from './components/AgeCounter'
import './App.css'

function App() {
  const [showConfetti, setShowConfetti] = useState(false)
  const [windowDimensions, setWindowDimensions] = useState({
    width: window.innerWidth,
    height: window.innerHeight
  })

  useEffect(() => {
    const handleResize = () => {
      setWindowDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const triggerConfetti = () => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 5000)
  }

  return (
    <div className="app">
      {showConfetti && (
        <Confetti
          width={windowDimensions.width}
          height={windowDimensions.height}
          numberOfPieces={500}
          recycle={false}
          colors={['#FF0080', '#7928CA', '#FFD700', '#00DFD8', '#FF6B6B']}
        />
      )}

      <Hero />

      <motion.div
        className="content-wrapper"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <AgeCounter />

        <InteractiveButtons onConfetti={triggerConfetti} />

        <MotivationalMessages />

        <motion.section
          className="personal-message"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="message-card">
            <h2>Un mensaje especial para ti</h2>
            <div className="message-content">
              <p>
                En este día especial, celebramos no solo tus 23 años, sino la
                increíble persona que eres. Tu pasión por las motos, el boxeo y
                el gimnasio refleja tu espíritu imparable.
              </p>
              <p>
                Como el ritmo del phonk que tanto te gusta, tu vida tiene un beat
                único, agresivo y poderoso. Sigues superando cada obstáculo con
                esa actitud positiva que te caracteriza.
              </p>
              <p className="highlight">
                Que este nuevo año esté lleno de victorias dentro y fuera del ring,
                de rutas épicas en moto, de PRs en el gym y de momentos que hagan
                vibrar tu alma al ritmo de tu música favorita.
              </p>
              <p className="signature">
                ¡Feliz cumpleaños, hermano! Sigue siendo esa fuerza imparable. 🏍️🥊💪
              </p>
            </div>
          </div>
        </motion.section>
      </motion.div>

      <motion.footer
        className="footer"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <p>Hecho con 💜 para celebrar tus 23 años | 2003 - 2026</p>
      </motion.footer>
    </div>
  )
}

export default App
