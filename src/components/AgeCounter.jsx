import { useState, useEffect } from 'react'
import { motion, useAnimation } from 'framer-motion'

const AgeCounter = () => {
  const [count, setCount] = useState(0)
  const controls = useAnimation()

  useEffect(() => {
    const timer = setTimeout(() => {
      let current = 0
      const target = 23
      const increment = 1
      const duration = 2000
      const steps = target / increment
      const stepDuration = duration / steps

      const counter = setInterval(() => {
        current += increment
        if (current >= target) {
          setCount(target)
          clearInterval(counter)
          controls.start({
            scale: [1, 1.2, 1],
            rotate: [0, 5, -5, 0],
            transition: { duration: 0.5 }
          })
        } else {
          setCount(current)
        }
      }, stepDuration)

      return () => clearInterval(counter)
    }, 500)

    return () => clearTimeout(timer)
  }, [controls])

  return (
    <motion.section
      className="age-counter"
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, type: 'spring' }}
    >
      <div className="counter-container">
        <motion.div
          className="counter-number"
          animate={controls}
        >
          <span className="number">{count}</span>
          <span className="label">AÑOS</span>
        </motion.div>

        <div className="counter-stats">
          <div className="stat-item">
            <motion.div
              className="stat-number"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              8395
            </motion.div>
            <div className="stat-label">Días vividos</div>
          </div>

          <div className="stat-item">
            <motion.div
              className="stat-number"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              ∞
            </motion.div>
            <div className="stat-label">Obstáculos superados</div>
          </div>

          <div className="stat-item">
            <motion.div
              className="stat-number"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9 }}
            >
              100%
            </motion.div>
            <div className="stat-label">Actitud positiva</div>
          </div>
        </div>

        <motion.div
          className="progress-bar-container"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.1 }}
        >
          <div className="progress-label">Nivel de Grandeza</div>
          <motion.div
            className="progress-bar"
            initial={{ width: '0%' }}
            whileInView={{ width: '100%' }}
            viewport={{ once: true }}
            transition={{ delay: 1.3, duration: 1.5, ease: 'easeOut' }}
          >
            <span className="progress-text">MÁXIMO NIVEL</span>
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default AgeCounter
