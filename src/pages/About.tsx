
import React from 'react';
import { motion } from 'motion/react';
import { Target, Lightbulb, Shield, Users, Star } from 'lucide-react';

export default function About() {
  return (
    <div className="w-full pt-12">
      {/* Header */}
      <section className="py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="font-display font-bold text-5xl lg:text-6xl text-slate-900 mb-6 tracking-tight">
              We are a modern media collective.
            </h1>

            <p className="text-xl text-slate-600 leading-relaxed">
              Matthew DevCom Media is a platform dedicated to fostering growth.
              We believe that empowering businesses and youths with digital
              skills can fundamentally transform communities in Malawi.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story & Vision */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="aspect-square bg-slate-100 rounded-3xl overflow-hidden"
          >
            {/* Updated Local Image */}
            <img
              src="/image/5.jpg"
              alt="Our creative team"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col space-y-12"
          >
            <div>
              <h3 className="font-display font-bold text-3xl text-slate-900 mb-4">
                Our Background
              </h3>

              <p className="text-slate-600 leading-relaxed">
                Founded with a passion for community development and digital
                elevation, Matthew DevCom Media began as a localized initiative
                in Malawi. We've spent our time engaging with entrepreneurs and
                youths, bringing forth a unique blend of digital media services
                and empowerment programs designed to create lasting impact.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5" />
                </div>

                <h3 className="font-display font-bold text-3xl text-slate-900">
                  Vision
                </h3>
              </div>

              <p className="text-slate-600 leading-relaxed">
                To be the leading hub for digital excellence and community
                development in Malawi, reshaping how brands connect and how
                youths discover entrepreneurship.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
                  <Target className="w-5 h-5" />
                </div>

                <h3 className="font-display font-bold text-3xl text-slate-900">
                  Mission
                </h3>
              </div>

              <p className="text-slate-600 leading-relaxed">
                To empower brands and individuals by providing holistic media
                solutions and structural support. We bridge the gap between
                creative ambition and tangible community empowerment.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="font-display font-bold text-4xl mb-6">
              Our Agency Goals
            </h2>

            <p className="text-slate-400">
              The pillars that dictate how we operate, collaborate, and deliver
              value to our clients worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Card 1 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="text-center bg-slate-800 rounded-3xl p-8 border border-slate-700"
            >
              <img
                src="/image/6.jpg"
                alt="Client-Centric Growth"
                className="w-full h-52 object-cover rounded-2xl mb-6"
              />

              <div className="w-16 h-16 mx-auto bg-blue-600/10 text-blue-400 rounded-2xl flex items-center justify-center mb-6">
                <Users className="w-8 h-8" />
              </div>

              <h4 className="font-display font-bold text-xl mb-4">
                Client-Centric Growth
              </h4>

              <p className="text-slate-400 leading-relaxed">
                We prioritize long-term partnerships, meaning your goals become
                our metrics for success.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="text-center bg-slate-800 rounded-3xl p-8 border border-slate-700"
            >
              <img
                src="/image/7.jpg"
                alt="Creative Excellence"
                className="w-full h-52 object-cover rounded-2xl mb-6"
              />

              <div className="w-16 h-16 mx-auto bg-indigo-600/10 text-indigo-400 rounded-2xl flex items-center justify-center mb-6">
                <Star className="w-8 h-8" />
              </div>

              <h4 className="font-display font-bold text-xl mb-4">
                Creative Excellence
              </h4>

              <p className="text-slate-400 leading-relaxed">
                We do not settle for ordinary. Every pixel, frame, and word is
                crafted with utmost precision.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="text-center bg-slate-800 rounded-3xl p-8 border border-slate-700"
            >
              <img
                src="/image/8.jpg"
                alt="Integrity and Trust"
                className="w-full h-52 object-cover rounded-2xl mb-6"
              />

              <div className="w-16 h-16 mx-auto bg-pink-600/10 text-pink-400 rounded-2xl flex items-center justify-center mb-6">
                <Shield className="w-8 h-8" />
              </div>

              <h4 className="font-display font-bold text-xl mb-4">
                Integrity & Trust
              </h4>

              <p className="text-slate-400 leading-relaxed">
                We operate with transparency, keeping you informed at every
                phase of the creative pipeline.
              </p>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
