import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { 
  ArrowRight, 
  CheckCircle, 
  Clock, 
  Users, 
  Zap, 
  TrendingUp,
  Code,
  Search,
  MessageCircle,
  Star,
  Play
} from 'lucide-react'
import { motion } from 'framer-motion'
import { SEOHead } from '../components/SEOHead'

export function HomePage() {
  const benefits = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Predictable Costs",
      description: "Fixed monthly pricing with no hidden fees or surprise charges"
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Fast Turnaround",
      description: "24-48 hour delivery on most requests with priority support"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Expert Team",
      description: "Dedicated specialists in web development, SEO, and digital strategy"
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Flexibility",
      description: "Pause, upgrade, or cancel anytime with no long-term contracts"
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Ongoing Optimization",
      description: "Continuous improvements and updates to keep you ahead"
    }
  ]

  const services = [
    {
      icon: <Code className="w-8 h-8" />,
      title: "Web Development",
      description: "Frontend, Backend, UI/UX design and ongoing maintenance for modern web applications",
      features: ["React & Next.js", "Node.js APIs", "Responsive Design", "Performance Optimization"]
    },
    {
      icon: <Search className="w-8 h-8" />,
      title: "SEO Services",
      description: "Comprehensive SEO strategy including on-page, technical, and off-page optimization",
      features: ["Keyword Strategy", "Technical SEO", "Link Building", "Analytics & Reporting"]
    },
    {
      icon: <MessageCircle className="w-8 h-8" />,
      title: "Consultation",
      description: "Strategic advisory services for digital transformation and scalability planning",
      features: ["Digital Strategy", "Tech Architecture", "Growth Planning", "Team Training"]
    }
  ]

  const testimonials = [
    {
      name: "Sarah Johnson",
      company: "TechStart Ltd",
      role: "CEO",
      content: "NA Technologies transformed our online presence. The subscription model gave us predictable costs and amazing results.",
      rating: 5,
      image: "/api/placeholder/64/64"
    },
    {
      name: "Michael Chen",
      company: "GrowthCorp",
      role: "Marketing Director",
      content: "Their SEO expertise increased our organic traffic by 300% in just 6 months. Outstanding service and support.",
      rating: 5,
      image: "/api/placeholder/64/64"
    },
    {
      name: "Emma Williams",
      company: "InnovateLab",
      role: "Founder",
      content: "The team's technical expertise and fast turnaround times have been game-changing for our startup.",
      rating: 5,
      image: "/api/placeholder/64/64"
    }
  ]

  const clientLogos = [
    "AutoEnclave.com", "CarsUI", "Solnyne.com", "FourJamils.com", 
    "TaxTek.uk", "JungleMall.co.uk", "Countify.co.uk", "CherryPot.pk"
  ]

  return (
    <div className="min-h-screen">
      <SEOHead />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-blue-50 py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                Subscription Web Services That
                <span className="text-blue-600 block">Scale Your Business</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Get unlimited web development, SEO, and consultation services for one predictable monthly fee. 
                No contracts, no surprises, just results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link to="/pricing">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-lg px-8 py-3">
                    See Pricing
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Button>
                </Link>
                <Link to="/contact">
                  <Button variant="outline" size="lg" className="text-lg px-8 py-3">
                    Book Consultation
                  </Button>
                </Link>
              </div>
              
              {/* Trust Indicators */}
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>No setup fees</span>
                </div>
                <div className="flex items-center space-x-1">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Cancel anytime</span>
                </div>
                <div className="flex items-center space-x-1">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>24-48h delivery</span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="bg-white rounded-2xl shadow-2xl p-8 border border-gray-100">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-500">Monthly Growth</span>
                    <span className="text-2xl font-bold text-green-500">+127%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full">
                    <div className="h-2 bg-gradient-to-r from-blue-500 to-green-500 rounded-full w-4/5"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-600">50+</div>
                      <div className="text-sm text-gray-500">Projects Delivered</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-600">98%</div>
                      <div className="text-sm text-gray-500">Client Satisfaction</div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Traditional vs Subscription Model
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Stop overpaying for unpredictable project costs and long development cycles
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Traditional Approach */}
            <div className="bg-red-50 border border-red-200 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-red-800 mb-6">Traditional Approach</h3>
              <ul className="space-y-4">
                {[
                  "Unpredictable project costs",
                  "Long development cycles",
                  "Limited revisions",
                  "No ongoing support",
                  "Vendor lock-in contracts"
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-red-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-red-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Subscription Model */}
            <div className="bg-green-50 border border-green-200 rounded-xl p-8">
              <h3 className="text-2xl font-bold text-green-800 mb-6">Subscription Model</h3>
              <ul className="space-y-4">
                {[
                  "Fixed monthly pricing",
                  "24-48 hour turnaround",
                  "Unlimited revisions",
                  "Continuous optimization",
                  "Cancel anytime flexibility"
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-green-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Simple 3-step process to transform your digital presence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                title: "Subscribe",
                description: "Choose your plan and get instant access to our team of experts"
              },
              {
                step: "02", 
                title: "Request",
                description: "Submit unlimited requests through our simple project management system"
              },
              {
                step: "03",
                title: "Grow",
                description: "Receive high-quality deliverables in 24-48 hours and watch your business grow"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive web services to power your digital transformation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow"
              >
                <div className="text-blue-600 mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                      <span className="text-sm text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Why Choose NA Technologies
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Experience the benefits of subscription-based web services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="w-12 h-12 bg-blue-500 text-white rounded-lg flex items-center justify-center mx-auto mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-blue-100 leading-relaxed">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Don't just take our word for it - hear from our satisfied clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-xl p-8 shadow-sm border border-gray-100"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">"{testimonial.content}"</p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-600">
                      {testimonial.name.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}, {testimonial.company}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Client Logos */}
          <div className="mt-16">
            <p className="text-center text-gray-500 mb-8">Trusted by leading companies</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center opacity-60">
              {clientLogos.map((logo, index) => (
                <div key={index} className="text-center">
                  <div className="bg-gray-100 rounded-lg p-4 h-16 flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-600">{logo}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
              Ready to Transform Your Digital Presence?
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Join hundreds of businesses that trust NA Technologies for their web services. 
              Start your subscription today with no setup fees and cancel anytime.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/pricing">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3">
                  View Pricing Plans
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600 text-lg px-8 py-3">
                  Book Free Consultation
                </Button>
              </Link>
            </div>
            <div className="mt-8 text-blue-100 text-sm">
              <span>✓ No setup fees</span>
              <span className="mx-4">✓ Cancel anytime</span>
              <span>✓ 30-day money-back guarantee</span>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

