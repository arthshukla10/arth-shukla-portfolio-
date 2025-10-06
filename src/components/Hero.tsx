import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { Download, ChevronDown, Code, Database, BarChart3, Brain } from 'lucide-react'

const Hero: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: 'easeOut',
      },
    },
  }

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-50 dark:from-dark-900 dark:via-dark-800 dark:to-dark-900"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -100, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-20 left-20 w-32 h-32 bg-primary-200 dark:bg-primary-800 rounded-full opacity-20"
        />
        <motion.div
          animate={{
            x: [0, -100, 0],
            y: [0, 100, 0],
            rotate: [360, 180, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute bottom-20 right-20 w-24 h-24 bg-primary-300 dark:bg-primary-700 rounded-full opacity-20"
        />
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, -50, 0],
            rotate: [0, -180, -360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: 'linear',
          }}
          className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary-400 dark:bg-primary-600 rounded-full opacity-30"
        />
      </div>

      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="container-max section-padding text-center relative z-10"
      >
        {/* Icons */}
        <motion.div
          variants={itemVariants}
          className="flex justify-center space-x-8 mb-8"
        >
          <motion.div variants={iconVariants} className="p-4 bg-white dark:bg-dark-800 rounded-full shadow-lg">
            <Code className="w-8 h-8 text-primary-600" />
          </motion.div>
          <motion.div variants={iconVariants} className="p-4 bg-white dark:bg-dark-800 rounded-full shadow-lg">
            <Database className="w-8 h-8 text-primary-600" />
          </motion.div>
          <motion.div variants={iconVariants} className="p-4 bg-white dark:bg-dark-800 rounded-full shadow-lg">
            <BarChart3 className="w-8 h-8 text-primary-600" />
          </motion.div>
          <motion.div variants={iconVariants} className="p-4 bg-white dark:bg-dark-800 rounded-full shadow-lg">
            <Brain className="w-8 h-8 text-primary-600" />
          </motion.div>
        </motion.div>

        {/* Main heading */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl font-bold mb-6"
        >
          <span className="gradient-text text-shadow-lg">Arth Shukla</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.div
          variants={itemVariants}
          className="text-xl md:text-2xl text-dark-600 dark:text-dark-400 mb-8 max-w-3xl mx-auto"
        >
          <span className="font-medium">Data Analytics & Machine Learning Enthusiast</span>
          <br />
          <span className="text-lg md:text-xl">Building intelligent solutions with Python, SQL & Power BI</span>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="text-lg text-dark-500 dark:text-dark-500 mb-12 max-w-4xl mx-auto leading-relaxed"
        >
          Passionate about transforming data into actionable insights. Currently interning at{' '}
          <span className="font-semibold text-primary-600">IBM SkillsBuild</span> and{' '}
          <span className="font-semibold text-primary-600">Trivision Partners</span>, 
          with expertise in predictive modeling, dashboard creation, and data visualization.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary flex items-center space-x-2 text-lg px-8 py-4"
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
          >
            <span>View My Work</span>
            <ChevronDown className="w-5 h-5" />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary flex items-center space-x-2 text-lg px-8 py-4"
            onClick={() => {
              // In a real app, this would download the actual resume
              const link = document.createElement('a')
              link.href = '#'
              link.download = 'Arth_Shukla_Resume.pdf'
              link.click()
            }}
          >
            <Download className="w-5 h-5" />
            <span>Download Resume</span>
          </motion.button>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
        >
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">2+</div>
            <div className="text-dark-600 dark:text-dark-400">Internships</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">5+</div>
            <div className="text-dark-600 dark:text-dark-400">Projects</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">80%</div>
            <div className="text-dark-600 dark:text-dark-400">ML Accuracy</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold gradient-text mb-2">30%</div>
            <div className="text-dark-600 dark:text-dark-400">Time Saved</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center text-dark-400 dark:text-dark-500"
        >
          <span className="text-sm mb-2">Scroll to explore</span>
          <ChevronDown className="w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Hero

