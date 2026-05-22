
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { portfolio } from '../data';
import { Play } from 'lucide-react';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = [
    'All',
    ...Array.from(new Set(portfolio.map((item) => item.category))),
  ];

  const filteredPortfolio =
    activeFilter === 'All'
      ? portfolio
      : portfolio.filter((item) => item.category === activeFilter);

  // Custom Portfolio Images
  const portfolioImages: Record<string, string> = {
    'TechCorp Rebranding': '/image/12.jpg',
    'Summer Fashion Campaign': '/image/15.jpg',
    'Local Eatery Social Media': '/image/19.jpg',
  };

  return (
    <div className="w-full pt-12">
      {/* Header */}
      <section className="py-20 bg-slate-900 border-b border-slate-800 text-white relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/image/1.jpg"
            alt="Portfolio background"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="font-display font-bold text-5xl lg:text-6xl mb-6 tracking-tight">
              Selected Works.
            </h1>

            <p className="text-xl text-slate-300 leading-relaxed">
              A glimpse into the brands we've built, the campaigns we've
              launched, and the stories we've told.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-16 bg-white min-h-[60vh]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                  activeFilter === category
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence>
              {filteredPortfolio.map((item, index) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  key={item.id}
                  className="group cursor-pointer relative overflow-hidden rounded-3xl shadow-lg"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={
                        portfolioImages[item.title] ||
                        `/image/${(index % 9) + 1}.jpg`
                      }
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                    {item.category === 'Videography' && (
                      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <Play className="w-6 h-6 text-white fill-current" />
                      </div>
                    )}

                    <span className="text-blue-400 text-sm font-semibold mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {item.category}
                    </span>

                    <h4 className="font-display font-bold text-2xl text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                      {item.title}
                    </h4>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
