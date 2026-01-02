import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaRandom } from 'react-icons/fa'

const MotivationalMessages = () => {
  const messages = [
    {
      text: "Como en el ring: cada round es una oportunidad de demostrar quién eres.",
      category: "BOXEO"
    },
    {
      text: "La moto no conoce límites, tu espíritu tampoco.",
      category: "MOTOS"
    },
    {
      text: "Un PR más en el gym, un objetivo más conquistado en la vida.",
      category: "GYM"
    },
    {
      text: "El phonk suena fuerte, tu actitud suena más fuerte.",
      category: "PHONK"
    },
    {
      text: "Resiliente no es quien no cae, es quien siempre se levanta.",
      category: "ACTITUD"
    },
    {
      text: "Cada curva en la carretera te prepara para las curvas de la vida.",
      category: "MOTOS"
    },
    {
      text: "Los guantes protegen las manos, pero el corazón golpea más duro.",
      category: "BOXEO"
    },
    {
      text: "El gym enseña que el progreso se mide en esfuerzo, no en tiempo.",
      category: "GYM"
    },
    {
      text: "23 años de romper expectativas y crear tu propia leyenda.",
      category: "VIDA"
    },
    {
      text: "No necesitas permiso para ser épico. Ya lo eres.",
      category: "ACTITUD"
    },
    {
      text: "El beat del phonk marca el ritmo, tú marcas el camino.",
      category: "PHONK"
    },
    {
      text: "Cada obstáculo es un sparring partner que te hace más fuerte.",
      category: "BOXEO"
    }
  ]

  const [currentMessage, setCurrentMessage] = useState(messages[0])
  const [isAnimating, setIsAnimating] = useState(false)

  const getRandomMessage = () => {
    if (isAnimating) return

    setIsAnimating(true)
    let newMessage
    do {
      newMessage = messages[Math.floor(Math.random() * messages.length)]
    } while (newMessage.text === currentMessage.text)

    setTimeout(() => {
      setCurrentMessage(newMessage)
      setIsAnimating(false)
    }, 300)
  }

  return (
    <motion.section
      className="motivational-messages"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="section-title">MENSAJES DE PODER</h2>
      <p className="section-subtitle">Palabras que resuenan con tu espíritu</p>

      <div className="message-display">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMessage.text}
            className="message-card"
            initial={{ opacity: 0, rotateY: 90, scale: 0.8 }}
            animate={{ opacity: 1, rotateY: 0, scale: 1 }}
            exit={{ opacity: 0, rotateY: -90, scale: 0.8 }}
            transition={{ duration: 0.5, type: 'spring', stiffness: 100 }}
          >
            <div className="message-category">{currentMessage.category}</div>
            <blockquote className="message-text">
              "{currentMessage.text}"
            </blockquote>
            <div className="message-decoration">
              <div className="decoration-line"></div>
              <div className="decoration-dot"></div>
              <div className="decoration-line"></div>
            </div>
          </motion.div>
        </AnimatePresence>

        <motion.button
          className="random-button"
          onClick={getRandomMessage}
          disabled={isAnimating}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={isAnimating ? { rotate: 360 } : { rotate: 0 }}
          transition={{ duration: 0.5 }}
        >
          <FaRandom />
          <span>Otro mensaje</span>
        </motion.button>
      </div>

      <motion.div
        className="messages-grid"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
      >
        {messages.slice(0, 6).map((msg, index) => (
          <motion.div
            key={index}
            className="mini-message"
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 * index }}
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255, 0, 128, 0.5)' }}
          >
            <span className="mini-category">{msg.category}</span>
            <p className="mini-text">{msg.text}</p>
          </motion.div>
        ))}
      </motion.div>
    </motion.section>
  )
}

export default MotivationalMessages
