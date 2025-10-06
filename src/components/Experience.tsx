import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Calendar, 
  MapPin, 
  Building2, 
  Award, 
  TrendingUp, 
  BarChart3,
  Brain,
  Users,
  Clock,
  Target
} from 'lucide-react'

const Experience: React.FC = () => {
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
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: 'easeOut',
      },
    },
  }

  const experiences = [
    {
      company: 'Trivision Partners Pvt. Ltd.',
      position: 'Data Analytics Intern',
      duration: 'Oct 2024 – Apr 2025',
      location: 'Remote',
      type: 'Internship',
      logo: '🏢',
      color: 'from-blue-500 to-blue-600',
      achievements: [
        {
          icon: BarChart3,
          title: 'Power BI Dashboard Development',
          description: 'Built comprehensive Power BI dashboards to visualize sales KPIs, cutting reporting time by 30%',
          impact: '30% time reduction'
        },
        {
          icon: TrendingUp,
          title: 'Sales Data Analysis',
          description: 'Analyzed sales data to identify growth opportunities and emerging market trends',
          impact: 'Data-driven insights'
        },
        {
          icon: Target,
          title: 'KPI Optimization',
          description: 'Developed automated reporting systems for real-time business performance monitoring',
          impact: 'Real-time monitoring'
        }
      ],
      skills: ['Power BI', 'Data Visualization', 'Sales Analytics', 'KPI Development', 'Business Intelligence']
    },
    {
      company: 'IBM SkillsBuild',
      position: 'AI/ML Intern',
      duration: 'Jun 2024 – Jul 2024',
      location: 'Remote',
      type: 'Internship',
      logo: '🤖',
      color: 'from-purple-500 to-purple-600',
      achievements: [
        {
          icon: Brain,
          title: 'NutriMate Chatbot Development',
          description: 'Developed intelligent chatbot using IBM Watson for personalized health recommendations',
          impact: 'AI-powered solution'
        },
        {
          icon: Award,
          title: 'Machine Learning Models',
          description: 'Trained Logistic Regression and Random Forest models achieving 80% accuracy',
          impact: '80% accuracy'
        },
        {
          icon: Users,
          title: 'User Experience Design',
          description: 'Implemented natural language processing for seamless user interactions',
          impact: 'Enhanced UX'
        }
      ],
      skills: ['IBM Watson', 'Machine Learning', 'Natural Language Processing', 'Logistic Regression', 'Random Forest']
    }
  ]

  return (
    <section id="experience" className="section-padding bg-dark-50 dark:bg-dark-800/50">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="container-max"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Professional Experience</span>
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-dark-600 dark:text-dark-400 max-w-3xl mx-auto">
            Hands-on experience in data analytics and machine learning through industry internships
          </p>
        </motion.div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              variants={itemVariants}
              className="relative"
            >
              {/* Timeline line */}
              {index < experiences.length - 1 && (
                <div className="absolute left-8 top-24 w-0.5 h-full bg-gradient-to-b from-primary-300 to-primary-100 dark:from-primary-700 dark:to-primary-900"></div>
              )}
              
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Timeline dot and company info */}
                <div className="flex-shrink-0 lg:w-1/3">
                  <div className="flex items-start space-x-4">
                    <div className={`w-16 h-16 bg-gradient-to-r ${exp.color} rounded-full flex items-center justify-center text-2xl shadow-lg`}>
                      {exp.logo}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-dark-800 dark:text-dark-200 mb-2">
                        {exp.company}
                      </h3>
                      <p className="text-lg font-semibold text-primary-600 mb-2">
                        {exp.position}
                      </p>
                      <div className="space-y-1 text-sm text-dark-600 dark:text-dark-400">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{exp.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>{exp.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Building2 className="w-4 h-4" />
                          <span className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-xs">
                            {exp.type}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Achievements and details */}
                <div className="flex-1 lg:w-2/3">
                  <div className="space-y-6">
                    {/* Key Achievements */}
                    <div>
                      <h4 className="text-lg font-semibold text-dark-800 dark:text-dark-200 mb-4">
                        Key Achievements
                      </h4>
                      <div className="space-y-4">
                        {exp.achievements.map((achievement, achIndex) => (
                          <motion.div
                            key={achIndex}
                            whileHover={{ scale: 1.02 }}
                            className="card p-4 hover:shadow-lg transition-all duration-300"
                          >
                            <div className="flex items-start space-x-4">
                              <div className={`w-10 h-10 bg-gradient-to-r ${exp.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                                <achievement.icon className="w-5 h-5 text-white" />
                              </div>
                              <div className="flex-1">
                                <h5 className="font-semibold text-dark-800 dark:text-dark-200 mb-1">
                                  {achievement.title}
                                </h5>
                                <p className="text-dark-600 dark:text-dark-400 text-sm mb-2">
                                  {achievement.description}
                                </p>
                                <span className="inline-block px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-xs font-medium">
                                  {achievement.impact}
                                </span>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Skills used */}
                    <div>
                      <h4 className="text-lg font-semibold text-dark-800 dark:text-dark-200 mb-3">
                        Technologies & Skills
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill, skillIndex) => (
                          <motion.span
                            key={skillIndex}
                            whileHover={{ scale: 1.05 }}
                            className="px-3 py-1 bg-white dark:bg-dark-700 border border-primary-200 dark:border-primary-700 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-colors duration-300"
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Current Status */}
        <motion.div
          variants={itemVariants}
          className="mt-16 text-center"
        >
          <div className="card max-w-2xl mx-auto bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Clock className="w-6 h-6 text-primary-600" />
              <h3 className="text-xl font-bold text-dark-800 dark:text-dark-200">
                Currently Available
              </h3>
            </div>
            <p className="text-dark-600 dark:text-dark-400 mb-6">
              Open to new opportunities in data analytics, machine learning, and business intelligence roles.
              Ready to bring my skills and passion to your next project!
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Let's Discuss Opportunities
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Experience

