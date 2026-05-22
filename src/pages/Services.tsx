
import React from 'react';
import { motion } from 'motion/react';
import { services } from '../data';
import { getIconPlaceholder } from '../components/IconMapper';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Services() {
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
    'Promotional Campaigns': '/image/1.jpg'
  };

  return (
    <div className="w-full pt-12">
      {/* Header */}
      <section className="py-20 bg-slate-900 border-b border-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/image/10.jpg"
            alt="Services background"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="font-display font-bold text-5xl lg:text-6xl text-white mb-6 tracking-tight">
              Our Capabilities.
            </h1>

            <p className="text-xl text-slate-300 leading-relaxed">
              A comprehensive suite of media services designed to elevate your
              brand natively in every digital landscape.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 3) * 0.1 }}
                key={service.id}
                className="group bg-white border border-slate-200 rounded-3xl overflow-hidden hover:border-blue-500 hover:shadow-2xl transition-all duration-300"
              >
                {/* Service Image */}
                <div className="h-60 overflow-hidden">
                  <img
                    src={serviceImages[service.title]}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>

                {/* Content */}
                <div className="p-8">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-700 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    {getIconPlaceholder(service.icon)}
                  </div>

                  <h3 className="font-display font-bold text-2xl text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded CTA */}
      <section className="py-24 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/image/11.jpg"
            alt="CTA background"
            className="w-full h-full object-cover opacity-10"
          />
        </div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <h2 className="font-display font-bold text-4xl text-white mb-6">
            Need a custom media package?
          </h2>

          <p className="text-slate-400 mb-8 max-w-2xl mx-auto">
            Whether you need a full rebrand or an ongoing social media retainer,
            our team can curate a bespoke service package tailored specifically
            to your goals and budget.
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold transition-colors"
          >
            Request a Custom Proposal
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
