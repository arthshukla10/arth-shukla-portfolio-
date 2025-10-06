import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Code, 
  Database, 
  BarChart3, 
  Brain, 
  GitBranch, 
  TrendingUp,
  Zap,
  Shield
} from 'lucide-react'

const Skills: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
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

  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      color: 'from-blue-500 to-blue-600',
      skills: [
        { name: 'Python', level: 90, description: 'Data analysis, ML libraries, web development' },
        { name: 'C++', level: 75, description: 'Algorithm implementation, competitive programming' },
        { name: 'SQL', level: 85, description: 'Complex queries, database optimization' },
        { name: 'Git', level: 80, description: 'Version control, collaboration workflows' }
      ]
    },
    {
      title: 'Data Tools & Analytics',
      icon: BarChart3,
      color: 'from-green-500 to-green-600',
      skills: [
        { name: 'Power BI', level: 88, description: 'Dashboard creation, KPI visualization' },
        { name: 'Pandas', level: 85, description: 'Data manipulation, analysis workflows' },
        { name: 'NumPy', level: 80, description: 'Numerical computing, array operations' },
        { name: 'Matplotlib', level: 75, description: 'Data visualization, plotting' }
      ]
    },
    {
      title: 'Machine Learning',
      icon: Brain,
      color: 'from-purple-500 to-purple-600',
      skills: [
        { name: 'Regression Analysis', level: 85, description: 'Linear, polynomial, multiple regression' },
        { name: 'Random Forest', level: 80, description: 'Ensemble methods, feature importance' },
        { name: 'Logistic Regression', level: 82, description: 'Classification problems, probability modeling' },
        { name: 'Model Evaluation', level: 78, description: 'Cross-validation, metrics analysis' }
      ]
    },
    {
      title: 'Data Management',
      icon: Database,
      color: 'from-orange-500 to-orange-600',
      skills: [
        { name: 'Data Cleaning', level: 90, description: 'Preprocessing, handling missing values' },
        { name: 'Data Visualization', level: 85, description: 'Storytelling through charts and graphs' },
        { name: 'Statistical Analysis', level: 80, description: 'Hypothesis testing, correlation analysis' },
        { name: 'ETL Processes', level: 75, description: 'Data extraction, transformation, loading' }
      ]
    }
  ]

  const certifications = [
    {
      name: 'Google Data Analytics Professional Certificate',
      issuer: 'Google',
      year: '2024',
      icon: Shield
    },
    {
      name: 'Python for Data Science',
      issuer: 'IBM SkillsBuild',
      year: '2024',
      icon: Code
    }
  ]

  return (
    <section id="skills" className="section-padding">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="container-max"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Skills & Expertise</span>
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-dark-600 dark:text-dark-400 max-w-3xl mx-auto">
            A comprehensive toolkit for data analysis, machine learning, and business intelligence
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              variants={itemVariants}
              className="card"
            >
              <div className="flex items-center mb-6">
                <div className={`w-12 h-12 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center mr-4`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-dark-800 dark:text-dark-200">
                  {category.title}
                </h3>
              </div>
              
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : { width: 0 }}
                    transition={{ 
                      duration: 1.5, 
                      delay: 0.5 + (categoryIndex * 0.2) + (skillIndex * 0.1),
                      ease: 'easeOut'
                    }}
                    className="space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium text-dark-700 dark:text-dark-300">
                        {skill.name}
                      </span>
                      <span className="text-sm text-primary-600 font-semibold">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-dark-200 dark:bg-dark-700 rounded-full h-2">
                      <div 
                        className={`h-2 bg-gradient-to-r ${category.color} rounded-full skill-bar`}
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-dark-500 dark:text-dark-500">
                      {skill.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div variants={itemVariants} className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">
            <span className="gradient-text">Certifications</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert) => (
              <motion.div
                key={cert.name}
                whileHover={{ scale: 1.05 }}
                className="card flex items-center space-x-4 hover:shadow-xl transition-all duration-300"
              >
                <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                  <cert.icon className="w-6 h-6 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-dark-800 dark:text-dark-200 mb-1">
                    {cert.name}
                  </h4>
                  <p className="text-sm text-dark-600 dark:text-dark-400">
                    {cert.issuer} • {cert.year}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Technical Highlights */}
        <motion.div variants={itemVariants} className="bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-2xl p-8">
          <h3 className="text-2xl font-bold text-center mb-8">
            <span className="gradient-text">Technical Highlights</span>
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-lg mb-2">Performance Optimization</h4>
              <p className="text-dark-600 dark:text-dark-400 text-sm">
                Achieved 30% reduction in reporting time through Power BI dashboard optimization
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-lg mb-2">Model Accuracy</h4>
              <p className="text-dark-600 dark:text-dark-400 text-sm">
                Developed ML models with 80%+ accuracy for health recommendations and predictions
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <GitBranch className="w-8 h-8 text-white" />
              </div>
              <h4 className="font-semibold text-lg mb-2">Version Control</h4>
              <p className="text-dark-600 dark:text-dark-400 text-sm">
                Proficient in Git workflows and collaborative development practices
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Skills
