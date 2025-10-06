import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { 
  ExternalLink, 
  Github, 
  Sun,
  Users,
  Wind,
  TrendingUp,
  Eye,
  ChevronRight
} from 'lucide-react'

const Projects: React.FC = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [selectedProject, setSelectedProject] = useState<number | null>(null)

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

  const projects = [
    {
      title: 'Solar Energy Prediction (ML)',
      description: 'Advanced machine learning model for forecasting solar power generation using weather data and Direct Normal Irradiance (DNI) measurements.',
      longDescription: 'Developed a comprehensive solar energy prediction system using Random Forest regression to forecast solar power generation. The model analyzes historical weather patterns, DNI data, and seasonal trends to provide accurate predictions for renewable energy planning.',
      image: '☀️',
      category: 'Machine Learning',
      technologies: ['Python', 'Random Forest', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
      features: [
        'Weather data integration and preprocessing',
        'Feature engineering for solar irradiance patterns',
        'Random Forest model with hyperparameter tuning',
        'R² score of 0.85 achieved',
        'Real-time prediction capabilities',
        'Comprehensive data visualization'
      ],
      results: [
        'Achieved R² score of 0.85',
        'Improved energy planning accuracy by 25%',
        'Reduced prediction error by 15% compared to baseline'
      ],
      github: 'https://github.com/arthshukla10/Solar-Energy-prediction',
      demo: '#',
      color: 'from-yellow-500 to-orange-500',
      icon: Sun
    },
    {
      title: 'Indian Census Data Analysis',
      description: 'Comprehensive analysis of Indian population trends using SQL and Python to identify demographic shifts and urbanization patterns.',
      longDescription: 'Conducted in-depth analysis of Indian census data spanning multiple decades to uncover population trends, demographic shifts, and urbanization patterns. Used advanced SQL queries for data extraction and Python for statistical analysis and visualization.',
      image: '📊',
      category: 'Data Analysis',
      technologies: ['Python', 'SQL', 'Pandas', 'Matplotlib', 'Seaborn', 'Jupyter'],
      features: [
        'Complex SQL queries for data extraction',
        'Population trend analysis across states',
        'Urbanization pattern identification',
        'Demographic shift visualization',
        'Statistical significance testing',
        'Interactive dashboard creation'
      ],
      results: [
        'Identified key demographic trends',
        'Created comprehensive visualizations',
        'Generated actionable insights for policy makers'
      ],
      github: 'https://github.com/arthshukla10/Indian-census-data-analysis',
      demo: '#',
      color: 'from-blue-500 to-indigo-500',
      icon: Users
    },
    {
      title: 'Air Pollution Trends in Indian Cities',
      description: 'Data-driven study of AQI (Air Quality Index) patterns across major Indian cities with interactive visualizations highlighting high-risk pollution zones.',
      longDescription: 'Developed a comprehensive analysis of air pollution trends across major Indian cities using AQI data. Created interactive visualizations to identify high-risk pollution zones and seasonal patterns, providing valuable insights for environmental monitoring and public health planning.',
      image: '🌬️',
      category: 'Environmental Data Science',
      technologies: ['Python', 'Pandas', 'Matplotlib', 'Seaborn', 'Plotly', 'Jupyter'],
      features: [
        'AQI data collection and preprocessing',
        'Time series analysis of pollution trends',
        'Geographic visualization of pollution hotspots',
        'Seasonal pattern identification',
        'Risk zone classification',
        'Interactive pollution maps'
      ],
      results: [
        'Identified 15+ high-risk pollution zones',
        'Created interactive pollution monitoring dashboard',
        'Provided data-driven recommendations for air quality improvement'
      ],
      github: 'https://github.com/arthshukla10',
      demo: '#',
      color: 'from-green-500 to-teal-500',
      icon: Wind
    }
  ]

  // const categories = ['All', 'Machine Learning', 'Data Analysis', 'Environmental Data Science']

  return (
    <section id="projects" className="section-padding">
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
        className="container-max"
      >
        <motion.div variants={itemVariants} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="gradient-text">Featured Projects</span>
          </h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full mb-4"></div>
          <p className="text-lg text-dark-600 dark:text-dark-400 max-w-3xl mx-auto">
            Showcasing my expertise in data science, machine learning, and analytics through real-world projects
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="card group cursor-pointer overflow-hidden"
              onClick={() => setSelectedProject(index)}
            >
              {/* Project Image/Icon */}
              <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center text-6xl mb-6 relative overflow-hidden`}>
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all duration-300"></div>
                <div className="relative z-10">{project.image}</div>
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm rounded-full p-2">
                  <project.icon className="w-6 h-6 text-white" />
                </div>
              </div>

              {/* Project Info */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium">
                    {project.category}
                  </span>
                  <div className="flex space-x-2">
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-dark-400 hover:text-primary-600 transition-colors duration-300"
                    >
                      <Github className="w-5 h-5" />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 text-dark-400 hover:text-primary-600 transition-colors duration-300"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </motion.a>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-dark-800 dark:text-dark-200 group-hover:text-primary-600 transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-dark-600 dark:text-dark-400 text-sm leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 4).map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-2 py-1 bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-400 rounded text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-2 py-1 bg-dark-100 dark:bg-dark-700 text-dark-600 dark:text-dark-400 rounded text-xs">
                      +{project.technologies.length - 4} more
                    </span>
                  )}
                </div>

                {/* View Details Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center space-x-2 text-primary-600 hover:text-primary-700 font-medium text-sm py-2 group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 rounded-lg transition-all duration-300"
                >
                  <span>View Details</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Details Modal */}
        <AnimatePresence>
          {selectedProject !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-white dark:bg-dark-800 rounded-2xl p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center space-x-4">
                    <div className={`w-16 h-16 bg-gradient-to-r ${projects[selectedProject].color} rounded-xl flex items-center justify-center text-3xl`}>
                      {projects[selectedProject].image}
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-dark-800 dark:text-dark-200">
                        {projects[selectedProject].title}
                      </h3>
                      <p className="text-primary-600 font-medium">
                        {projects[selectedProject].category}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-dark-400 hover:text-dark-600 dark:hover:text-dark-200 transition-colors duration-300"
                    aria-label="Close project details"
                  >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="space-y-6">
                  <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
                    {projects[selectedProject].longDescription}
                  </p>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-lg mb-3 text-dark-800 dark:text-dark-200">Key Features</h4>
                      <ul className="space-y-2">
                        {projects[selectedProject].features.map((feature, index) => (
                          <li key={index} className="flex items-start space-x-2 text-dark-600 dark:text-dark-400">
                            <ChevronRight className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-lg mb-3 text-dark-800 dark:text-dark-200">Results & Impact</h4>
                      <ul className="space-y-2">
                        {projects[selectedProject].results.map((result, index) => (
                          <li key={index} className="flex items-start space-x-2 text-dark-600 dark:text-dark-400">
                            <TrendingUp className="w-4 h-4 text-primary-600 mt-0.5 flex-shrink-0" />
                            <span className="text-sm">{result}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-lg mb-3 text-dark-800 dark:text-dark-200">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {projects[selectedProject].technologies.map((tech, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-4 pt-4">
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={projects[selectedProject].github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex items-center space-x-2"
                    >
                      <Github className="w-5 h-5" />
                      <span>View Code</span>
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      href={projects[selectedProject].demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center space-x-2"
                    >
                      <Eye className="w-5 h-5" />
                      <span>Live Demo</span>
                    </motion.a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Call to Action */}
        <motion.div
          variants={itemVariants}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-lg px-8 py-4"
            onClick={() => window.open('https://github.com/arthshukla10', '_blank')}
          >
            View All Projects on GitHub
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  )
}

export default Projects
