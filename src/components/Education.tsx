import React from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  Calendar, 
  MapPin, 
  Award, 
  BookOpen, 
  Star,
  Trophy,
  Target,
  Brain
} from 'lucide-react'

const Education: React.FC = () => {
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

  const education = [
    {
      institution: 'Ajay Kumar Garg Engineering College',
      degree: 'B.Tech in Computer Science & Engineering',
      duration: '2021 – 2025',
      location: 'Ghaziabad, Uttar Pradesh',
      cgpa: '7.7',
      status: 'Pursuing',
      logo: '🎓',
      color: 'from-blue-500 to-blue-600',
      highlights: [
        'Specialization in Data Science and Machine Learning',
        'Active participation in coding competitions and hackathons',
        'Member of Computer Science Society',
        'Completed multiple industry-relevant projects'
      ],
      achievements: [
        'Consistent academic performance with CGPA 7.7',
        'Active in extracurricular activities and technical clubs',
        'Completed 6+ major projects in data science domain'
      ]
    },
    {
      institution: 'Bethel Academy',
      degree: 'Class XII (CBSE)',
      duration: '2020',
      location: 'Prayagraj, Uttar Pradesh',
      percentage: '88%',
      status: 'Completed',
      logo: '📚',
      color: 'from-green-500 to-green-600',
      highlights: [
        'Science stream with Mathematics, Physics, Chemistry',
        'Strong foundation in analytical and problem-solving skills',
        'Active participation in school science exhibitions',
        'Member of debate and quiz clubs'
      ],
      achievements: [
        'Secured 88% in CBSE Class XII examinations',
        'Participated in district-level science competitions',
        'Maintained consistent academic performance'
      ]
    },
    {
      institution: 'Swami Vivekanand Vidyashram',
      degree: 'Class X (CBSE)',
      duration: '2018',
      location: 'Prayagraj, Uttar Pradesh',
      percentage: '87%',
      status: 'Completed',
      logo: '🏫',
      color: 'from-purple-500 to-purple-600',
      highlights: [
        'Strong foundation in core subjects',
        'Early exposure to computer science concepts',
        'Active participation in school activities',
        'Developed interest in technology and programming'
      ],
      achievements: [
        'Secured 87% in CBSE Class X examinations',
        'Participated in school-level programming competitions',
        'Showed early aptitude for logical thinking'
      ]
    }
  ]

  const certifications = [
    {
      name: 'Google Data Analytics Professional Certificate',
      issuer: 'Google',
      year: '2024',
      status: 'Completed',
      description: 'Comprehensive program covering data analysis, visualization, and business intelligence using Google Analytics and other tools.',
      skills: ['Data Analysis', 'Google Analytics', 'SQL', 'R Programming', 'Tableau', 'Data Visualization']
    },
    {
      name: 'Python for Data Science',
      issuer: 'IBM SkillsBuild',
      year: '2024',
      status: 'Completed',
      description: 'Advanced Python programming for data science applications including machine learning and statistical analysis.',
      skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn', 'Jupyter Notebooks']
    }
  ]

  return (
    <section id="education" className="section-padding bg-dark-50 dark:bg-dark-800/50">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="container-max"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Education & Certifications</span>
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-dark-600 dark:text-dark-400 max-w-3xl mx-auto">
            Academic foundation and professional certifications that shape my expertise
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="space-y-12 mb-16">
          {education.map((edu, index) => (
            <motion.div
              key={edu.institution}
              variants={itemVariants}
              className="relative"
            >
              {/* Timeline line */}
              {index < education.length - 1 && (
                <div className="absolute left-8 top-24 w-0.5 h-full bg-gradient-to-b from-primary-300 to-primary-100 dark:from-primary-700 dark:to-primary-900"></div>
              )}
              
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Timeline dot and basic info */}
                <div className="flex-shrink-0 lg:w-1/3">
                  <div className="flex items-start space-x-4">
                    <div className={`w-16 h-16 bg-gradient-to-r ${edu.color} rounded-full flex items-center justify-center text-2xl shadow-lg`}>
                      {edu.logo}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-dark-800 dark:text-dark-200 mb-2">
                        {edu.institution}
                      </h3>
                      <p className="text-lg font-semibold text-primary-600 mb-2">
                        {edu.degree}
                      </p>
                      <div className="space-y-1 text-sm text-dark-600 dark:text-dark-400">
                        <div className="flex items-center space-x-2">
                          <Calendar className="w-4 h-4" />
                          <span>{edu.duration}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="w-4 h-4" />
                          <span>{edu.location}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Award className="w-4 h-4" />
                          <span className="font-semibold">
                            {edu.cgpa || edu.percentage}
                            {edu.cgpa ? ' CGPA' : '%'}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className={`px-2 py-1 rounded-full text-xs font-medium ${
                            edu.status === 'Pursuing' 
                              ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300'
                              : 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                          }`}>
                            {edu.status}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Details and achievements */}
                <div className="flex-1 lg:w-2/3">
                  <div className="space-y-6">
                    {/* Key Highlights */}
                    <div>
                      <h4 className="text-lg font-semibold text-dark-800 dark:text-dark-200 mb-4 flex items-center">
                        <BookOpen className="w-5 h-5 mr-2 text-primary-600" />
                        Key Highlights
                      </h4>
                      <ul className="space-y-2">
                        {edu.highlights.map((highlight, highlightIndex) => (
                          <li key={highlightIndex} className="flex items-start space-x-2 text-dark-600 dark:text-dark-400">
                            <Star className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{highlight}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Achievements */}
                    <div>
                      <h4 className="text-lg font-semibold text-dark-800 dark:text-dark-200 mb-4 flex items-center">
                        <Trophy className="w-5 h-5 mr-2 text-primary-600" />
                        Achievements
                      </h4>
                      <ul className="space-y-2">
                        {edu.achievements.map((achievement, achievementIndex) => (
                          <li key={achievementIndex} className="flex items-start space-x-2 text-dark-600 dark:text-dark-400">
                            <Target className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div variants={itemVariants} className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-8">
            <span className="gradient-text">Professional Certifications</span>
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert) => (
              <motion.div
                key={cert.name}
                whileHover={{ scale: 1.02 }}
                className="card hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900 rounded-lg flex items-center justify-center">
                    <Brain className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold text-lg text-dark-800 dark:text-dark-200 mb-1">
                      {cert.name}
                    </h4>
                    <p className="text-sm text-dark-600 dark:text-dark-400 mb-2">
                      {cert.issuer} • {cert.year}
                    </p>
                    <div className="flex items-center space-x-2">
                      <div className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 rounded-full text-xs font-medium">
                        {cert.status}
                      </div>
                    </div>
                  </div>
                </div>
                
                <p className="text-dark-600 dark:text-dark-400 text-sm mb-4">
                  {cert.description}
                </p>
                
                <div>
                  <h5 className="font-medium text-dark-800 dark:text-dark-200 mb-2 text-sm">Skills Gained:</h5>
                  <div className="flex flex-wrap gap-2">
                    {cert.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-2 py-1 bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-400 rounded text-xs"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Academic Journey Summary */}
        <motion.div
          variants={itemVariants}
          className="bg-gradient-to-r from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 rounded-2xl p-8 text-center"
        >
          <h3 className="text-2xl font-bold mb-4 text-dark-800 dark:text-dark-200">
            Academic Journey Summary
          </h3>
          <p className="text-dark-600 dark:text-dark-400 mb-6 max-w-3xl mx-auto">
            My educational journey has been focused on building a strong foundation in computer science 
            while developing specialized expertise in data analytics and machine learning. Through consistent 
            academic performance and active participation in technical activities, I've prepared myself for 
            a career in data science.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-2">4+</div>
              <div className="text-dark-600 dark:text-dark-400 text-sm">Years of Study</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-2">7.7</div>
              <div className="text-dark-600 dark:text-dark-400 text-sm">Current CGPA</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-2">2</div>
              <div className="text-dark-600 dark:text-dark-400 text-sm">Certifications</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold gradient-text mb-2">6+</div>
              <div className="text-dark-600 dark:text-dark-400 text-sm">Major Projects</div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Education

