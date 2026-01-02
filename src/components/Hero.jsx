import { motion } from 'framer-motion'
import { FaMotorcycle, FaDumbbell } from 'react-icons/fa'
import { GiBoxingGlove, GiMusicSpell } from 'react-icons/gi'

const Hero = () => {
  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: (i) => ({
      scale: 1,
      rotate: 0,
      transition: {
        delay: i * 0.2 + 0.5,
        type: 'spring',
        stiffness: 200,
        damping: 10
      }
    }),
    float: {
      y: [0, -20, 0],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  }

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: 'easeOut'
      }
    }
  }

  const glitchVariants = {
    initial: { x: 0 },
    animate: {
      x: [-2, 2, -2, 2, 0],
      transition: {
        duration: 0.5,
        repeat: Infinity,
        repeatDelay: 3
      }
    }
  }

  return (
    <motion.section
      className="hero"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      <div className="hero-background">
        <div className="grid-overlay"></div>
        <div className="gradient-overlay"></div>
      </div>

      <div className="hero-content">
        <motion.div
          className="icons-container"
          initial="hidden"
          animate="visible"
        >
          <motion.div
            className="icon-wrapper"
            custom={0}
            variants={iconVariants}
            animate={['visible', 'float']}
          >
            <FaMotorcycle className="hero-icon" />
          </motion.div>
          <motion.div
            className="icon-wrapper"
            custom={1}
            variants={iconVariants}
            animate={['visible', 'float']}
          >
            <GiBoxingGlove className="hero-icon" />
          </motion.div>
          <motion.div
            className="icon-wrapper"
            custom={2}
            variants={iconVariants}
            animate={['visible', 'float']}
          >
            <FaDumbbell className="hero-icon" />
          </motion.div>
          <motion.div
            className="icon-wrapper"
            custom={3}
            variants={iconVariants}
            animate={['visible', 'float']}
          >
            <GiMusicSpell className="hero-icon" />
          </motion.div>
        </motion.div>

        <motion.h1
          className="hero-title"
          variants={textVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.span
            className="glitch-text"
            variants={glitchVariants}
            initial="initial"
            animate="animate"
            data-text="FELIZ CUMPLEAÑOS"
          >
            FELIZ CUMPLEAÑOS
          </motion.span>
        </motion.h1>

        <motion.div
          className="hero-name"
          variants={textVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
        >
          <h2 className="name-text">SAMIR</h2>
        </motion.div>

        <motion.div
          className="hero-subtitle"
          variants={textVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
        >
          <h2>¡23 AÑOS DE PURA POTENCIA!</h2>
        </motion.div>

        <motion.div
          className="hero-tagline"
          variants={textVariants}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.6 }}
        >
          <p>
            <br />
            <span className="highlight">Siempre imparable, siempre resiliente</span>
          </p>
        </motion.div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 1.5,
            duration: 1,
            repeat: Infinity,
            repeatType: 'reverse'
          }}
        >
          <div className="scroll-arrow">↓</div>
          <span>Descubre más</span>
        </motion.div>
      </div>
    </motion.section>
  )
}

export default Hero
