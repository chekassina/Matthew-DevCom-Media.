import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Play, Star } from 'lucide-react';
import { services, testimonials, portfolio } from '../data';
import { getIconPlaceholder } from '../components/IconMapper';

export default function Home() {
  const featuredServices = services.slice(0, 4);
  const featuredPortfolio = portfolio.slice(0, 3);

  const serviceImages: Record<string, string> = {
    'Social Media Management': '/image/10.jpg',
    'Graphic Design': '/image/11.jpg',
    Branding: '/image/12.jpg',
    'Content Creation': '/image/13.jpg',
    'Video Editing': '/image/14.jpg',
    Photography: '/image/15.jpg',
    'Digital Marketing': '/image/16.jpg',
    'Facebook & IG Advertising': '/image/17.jpg',
    'Website Design': '/image/18.jpg',
    'Printing Services': '/image/7.jpg',
  };

  const portfolioImages: Record<string, string> = {
    'TechCorp Rebranding': '/image/12.jpg',
    'Summer Fashion Campaign': '/image/15.jpg',
    'Local Eatery Social Media': '/image/19.jpg',
  };

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-slate-900 text-white">
        {/* Background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-600 rounded-full blur-[128px] opacity-20" />
          <div className="absolute top-40 -left-20 w-72 h-72 bg-indigo-500 rounded-full blur-[128px] opacity-20" />

          {/* Hero Background Image */}
          <div className="absolute inset-0">
            <img
              src="/image/10.jpg"
              alt="Hero background"
              className="w-full h-full object-cover opacity-20"
            />
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-start pt-12 lg:pt-0"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-400 text-sm font-semibold mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Promoting Businesses in Malawi
            </div>

            <h1 className="font-display font-bold text-5xl md:text-7xl leading-[1.1] tracking-tight mb-6 text-slate-50">
              Matthew DevCom Media
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
                Empowering Voices
              </span>
            </h1>

            <p className="text-lg text-slate-300 max-w-xl mb-8 leading-relaxed">
              We are a platform that promotes businesses, entrepreneurship
              skills, community development, youth empowerment, and digital
              media services in Malawi. Let us elevate your story.
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <Link
                to="/contact"
                className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
              >
                Start Your Project <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                to="/portfolio"
                className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-full font-semibold backdrop-blur-sm transition-colors flex items-center justify-center gap-2 border border-slate-700 hover:border-slate-600"
              >
                <Play className="w-5 h-5 fill-current" />
                View Our Reel
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="border-b border-slate-200 bg-white py-10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
          <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider shrink-0">
            Empowering Communities & Brands
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-end gap-12 text-slate-800 font-display font-bold text-xl">
            <span>NEXUS</span>
            <span>Apex Studio</span>
            <span>GlobalTech</span>
            <span>Elevate</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center max-w-3xl mb-16">
          <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">
            What We Do
          </h2>

          <h3 className="font-display font-bold text-4xl lg:text-5xl text-slate-900 mb-6 tracking-tight">
            Comprehensive media solutions for forward-thinking brands
          </h3>
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredServices.map((service, index) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={service.id}
              className="bg-white border border-slate-200 rounded-3xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
            >
              {/* Service Image */}
              <div className="h-56 overflow-hidden">
                <img
                  src={serviceImages[service.title]}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-8">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all">
                  {getIconPlaceholder(service.icon)}
                </div>

                <h4 className="font-display font-bold text-xl text-slate-900 mb-3">
                  {service.title}
                </h4>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-slate-900 font-semibold hover:text-blue-600 transition-colors"
          >
            View All Services <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Featured Works */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-blue-500 font-semibold tracking-wide uppercase text-sm mb-3">
                Our Work
              </h2>

              <h3 className="font-display font-bold text-4xl lg:text-5xl tracking-tight">
                Crafting visual excellence.
              </h3>
            </div>

            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 font-semibold hover:text-blue-400 transition-colors shrink-0"
            >
              Explore Portfolio <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredPortfolio.map((item, index) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={item.id}
                className="group cursor-pointer relative overflow-hidden rounded-3xl"
              >
                <div className="aspect-[4/5] overflow-hidden bg-slate-800">
                  <img
                    src={portfolioImages[item.title]}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex flex-col justify-end p-8">
                  <span className="text-blue-400 text-sm font-semibold mb-2">
                    {item.category}
                  </span>

                  <h4 className="font-display font-bold text-2xl">
                    {item.title}
                  </h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-blue-600 font-semibold tracking-wide uppercase text-sm mb-3">
              Client Stories
            </h2>

            <h3 className="font-display font-bold text-4xl text-slate-900 mb-6">
              What people say about us
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={testimonial.id}
                className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100"
              >
                <div className="flex gap-1 text-amber-400 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-current" />
                  ))}
                </div>

                <p className="text-slate-700 mb-8 font-medium">
                  "{testimonial.content}"
                </p>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-200 rounded-full flex items-center justify-center font-display font-bold text-slate-500">
                    {testimonial.name.charAt(0)}
                  </div>

                  <div>
                    <h5 className="font-display font-bold text-slate-900">
                      {testimonial.name}
                    </h5>

                    <p className="text-sm text-slate-500">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-blue-600 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/image/18.jpg"
            alt="CTA background"
            className="w-full h-full object-cover opacity-10"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-6 max-w-3xl">
            Ready to elevate your brand's digital presence?
          </h2>

          <p className="text-blue-100 mb-10 max-w-xl text-lg">
            Let's discuss how our media solutions can drive sustainable growth
            and engagement for your business.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/contact"
              className="px-8 py-4 bg-white text-blue-600 hover:bg-slate-50 rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
            >
              Get in Touch <ArrowRight className="w-5 h-5" />
            </Link>

            <a
              href="https://wa.me/265989989706"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 bg-transparent border border-white/30 hover:bg-white/10 text-white rounded-full font-semibold transition-colors flex items-center justify-center gap-2"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}