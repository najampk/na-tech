import { motion } from 'framer-motion'
import { Code, Search, MessageCircle, CheckCircle, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'

export function ServicesPage() {
  const services = [
    {
      id: 'web-development',
      icon: <Code className="w-12 h-12" />,
      title: 'Web Development',
      description: 'Full-stack web development services from concept to deployment',
      features: [
        'Frontend Development (React, Next.js, Vue.js)',
        'Backend Development (Node.js, Python, PHP)',
        'UI/UX Design & Prototyping',
        'Database Design & Optimization',
        'API Development & Integration',
        'Performance Optimization',
        'Mobile-Responsive Design',
        'Ongoing Maintenance & Support'
      ],
      technologies: ['React', 'Next.js', 'Node.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'PostgreSQL']
    },
    {
      id: 'seo-services',
      icon: <Search className="w-12 h-12" />,
      title: 'SEO Services',
      description: 'Comprehensive SEO strategy to improve your search engine rankings',
      features: [
        'On-page SEO Optimization',
        'Technical SEO Audits',
        'Off-page SEO & Link Building',
        'Keyword Research & Strategy',
        'Content Optimization',
        'Local SEO Services',
        'Analytics & Reporting',
        'Competitor Analysis'
      ],
      technologies: ['Google Analytics', 'Search Console', 'SEMrush', 'Ahrefs', 'Screaming Frog']
    },
    {
      id: 'consultation',
      icon: <MessageCircle className="w-12 h-12" />,
      title: 'Consultation',
      description: 'Strategic advisory services for digital transformation and growth',
      features: [
        'Digital Strategy Planning',
        'Technology Architecture Review',
        'Scalability Assessment',
        'Performance Optimization',
        'Security Audits',
        'Team Training & Workshops',
        'Growth Strategy Development',
        'Ongoing Support & Guidance'
      ],
      technologies: ['Strategic Planning', 'Architecture Design', 'Performance Analysis', 'Security Assessment']
    }
  ]

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6"
            >
              Our Services
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xl text-gray-600 max-w-3xl mx-auto mb-8"
            >
              Comprehensive web services designed to accelerate your business growth through 
              subscription-based expertise and ongoing support.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-20">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
                }`}
              >
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className="text-blue-600 mb-6">{service.icon}</div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                    {service.title}
                  </h2>
                  <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mb-8">
                    <h4 className="font-semibold text-gray-900 mb-3">Technologies & Tools:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Link to="/pricing">
                    <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                      Get Started
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Button>
                  </Link>
                </div>

                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 h-96 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-blue-600 mb-4">{service.icon}</div>
                      <h3 className="text-2xl font-bold text-blue-900 mb-2">{service.title}</h3>
                      <p className="text-blue-700">Professional service illustration</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Choose from our flexible subscription plans and start transforming your digital presence today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/pricing">
                <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                  View Pricing Plans
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg">
                  Schedule Consultation
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

