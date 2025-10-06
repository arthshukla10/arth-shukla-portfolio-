import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { User, Target, Lightbulb, Heart } from 'lucide-react'

const About: React.FC = () => {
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
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  const values = [
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'Focused on delivering measurable results and exceeding expectations in every project.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation-Driven',
      description: 'Always exploring new technologies and methodologies to solve complex problems.'
    },
    {
      icon: Heart,
      title: 'Passionate',
      description: 'Genuine enthusiasm for data science and machine learning that drives continuous learning.'
    },
    {
      icon: User,
      title: 'Collaborative',
      description: 'Strong team player with excellent communication skills and proven leadership abilities.'
    }
  ]

  return (
    <section id="about" className="section-padding bg-dark-50 dark:bg-dark-800/50">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="container-max"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">About Me</span>
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left side - Image and basic info */}
          <motion.div variants={itemVariants} className="text-center lg:text-left">
            <div className="relative inline-block mb-8">
              <div className="w-80 h-80 mx-auto lg:mx-0 bg-gradient-to-br from-primary-200 to-primary-400 dark:from-primary-800 dark:to-primary-600 rounded-full flex items-center justify-center">
                <div className="w-72 h-72 bg-white dark:bg-dark-800 rounded-full flex items-center justify-center shadow-2xl">
                  <User className="w-32 h-32 text-primary-600" />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-primary-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-2xl">AS</span>
              </div>
            </div>
            
            <h3 className="text-2xl font-bold mb-4">Arth Shukla</h3>
            <p className="text-dark-600 dark:text-dark-400 text-lg mb-6">
              B.Tech Computer Science & Engineering
            </p>
            <p className="text-dark-500 dark:text-dark-500">
              Ajay Kumar Garg Engineering College
            </p>
          </motion.div>

          {/* Right side - Description and values */}
          <motion.div variants={itemVariants} className="space-y-6">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-dark-700 dark:text-dark-300 leading-relaxed mb-6">
                I'm a passionate <strong className="text-primary-600">Data Analytics and Machine Learning enthusiast</strong> 
                currently pursuing my B.Tech in Computer Science & Engineering. With hands-on experience from 
                internships at <strong className="text-primary-600">IBM SkillsBuild</strong> and 
                <strong className="text-primary-600"> Trivision Partners</strong>, I've developed expertise in 
                Python, SQL, Power BI, and predictive modeling.
              </p>
              
              <p className="text-dark-700 dark:text-dark-300 leading-relaxed mb-6">
                My journey in data science began with a curiosity about how data can tell stories and drive 
                decision-making. Through various projects including solar energy prediction, census data analysis, 
                and air pollution trend studies, I've learned to transform raw data into actionable insights that 
                create real business value.
              </p>
              
              <p className="text-dark-700 dark:text-dark-300 leading-relaxed">
                I'm particularly excited about the intersection of machine learning and business intelligence, 
                where technical skills meet practical problem-solving. My goal is to continue growing in this 
                field and contribute to innovative solutions that make a positive impact.
              </p>
            </div>

            {/* Values grid */}
            <div className="grid sm:grid-cols-2 gap-6 mt-8">
              {values.map((value) => (
                <motion.div
                  key={value.title}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05 }}
                  className="card p-6 text-center hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h4 className="font-semibold text-lg mb-2">{value.title}</h4>
                  <p className="text-dark-600 dark:text-dark-400 text-sm">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Call to action */}
        <motion.div
          variants={itemVariants}
          className="text-center mt-16"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-lg px-8 py-4"
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Let's Connect
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default About

