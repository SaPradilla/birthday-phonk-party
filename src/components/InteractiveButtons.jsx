import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaMotorcycle, FaDumbbell, FaFire } from 'react-icons/fa'
import { GiBoxingGlove, GiPartyPopper } from 'react-icons/gi'
import { IoMdMusicalNotes } from 'react-icons/io'

const InteractiveButtons = ({ onConfetti }) => {
  const [activeEffect, setActiveEffect] = useState(null)
  const [shakeButton, setShakeButton] = useState(null)

  const effects = {
    moto: {
      icon: FaMotorcycle,
      label: 'ACELERA',
      color: '#FF0080',
      message: '🏍️ ¡VROOOOM! A toda velocidad, sin frenos, como tu vida!',
      sound: 'BRRRRR'
    },
    boxing: {
      icon: GiBoxingGlove,
      label: 'GOLPEA',
      color: '#FFD700',
      message: '🥊 ¡KNOCKOUT! Ese es el espíritu guerrero que te define!',
      sound: 'POW!'
    },
    gym: {
      icon: FaDumbbell,
      label: 'LEVANTA',
      color: '#00DFD8',
      message: '💪 ¡NO PAIN, NO GAIN! Sigue rompiendo récords!',
      sound: 'BEAST MODE'
    },
    phonk: {
      icon: IoMdMusicalNotes,
      label: 'PHONK',
      color: '#7928CA',
      message: '🎵 El phonk suena, la vibra sube... ¡IMPARABLE!',
      sound: '♪ ♫ ♪'
    },
    party: {
      icon: GiPartyPopper,
      label: 'CELEBRA',
      color: '#FF6B6B',
      message: '🎉 ¡FIESTA! Porque hoy es TU DÍA y hay que celebrarlo épico!',
      sound: '¡BOOM!'
    },
    fire: {
      icon: FaFire,
      label: 'FUEGO',
      color: '#FF4500',
      message: '🔥 ¡ESTÁS ON FIRE! Nada ni nadie puede apagar esa llama!',
      sound: '🔥🔥🔥'
    }
  }

  const handleClick = (effectKey) => {
    setActiveEffect(effectKey)
    setShakeButton(effectKey)

    if (effectKey === 'party') {
      onConfetti()
    }

    const audio = new Audio()
    audio.volume = 0.3

    setTimeout(() => {
      setShakeButton(null)
    }, 500)

    setTimeout(() => {
      setActiveEffect(null)
    }, 3000)
  }

  return (
    <motion.section
      className="interactive-buttons"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h2 className="section-title">¡ACTIVA EL PODER!</h2>
      <p className="section-subtitle">Haz clic en cada botón para una sorpresa</p>

      <div className="buttons-grid">
        {Object.entries(effects).map(([key, effect], index) => {
          const Icon = effect.icon
          return (
            <motion.button
              key={key}
              className={`effect-button ${shakeButton === key ? 'shaking' : ''}`}
              onClick={() => handleClick(key)}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
              whileHover={{
                scale: 1.1,
                boxShadow: `0 0 25px ${effect.color}`,
                transition: { duration: 0.2 }
              }}
              whileTap={{ scale: 0.9 }}
              style={{
                '--button-color': effect.color
              }}
            >
              <div className="button-content">
                <Icon className="button-icon" />
                <span className="button-label">{effect.label}</span>
              </div>
              <div className="button-glow"></div>
            </motion.button>
          )
        })}
      </div>

      {activeEffect && (
        <motion.div
          className="effect-message"
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
          <motion.div
            className="sound-effect"
            initial={{ scale: 0 }}
            animate={{ scale: [0, 1.5, 1] }}
            transition={{ duration: 0.5 }}
          >
            {effects[activeEffect].sound}
          </motion.div>
          <div className="message-text">
            {effects[activeEffect].message}
          </div>
        </motion.div>
      )}
    </motion.section>
  )
}

export default InteractiveButtons
