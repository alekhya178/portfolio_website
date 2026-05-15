import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';

const About = () => {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">About Me</h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          {/* Avatar Image */}
          <motion.div 
            className="w-full md:w-5/12 flex justify-center"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative w-64 h-64 md:w-80 md:h-80">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-500 to-purple-600 rounded-2xl transform rotate-6 opacity-50 blur-lg"></div>
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-500 to-purple-600 rounded-2xl transform -rotate-3 transition-transform hover:rotate-0 duration-300"></div>
              <img 
                src={portfolioData.about.avatarUrl} 
                alt={portfolioData.hero.name} 
                className="absolute inset-0 w-full h-full object-cover rounded-2xl border-2 border-dark-700 z-10"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Bio and Info */}
          <motion.div 
            className="w-full md:w-7/12"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h3 className="text-2xl font-display text-white mb-6">
              AI & Web Development Enthusiast
            </h3>
            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              {portfolioData.about.bio}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {portfolioData.about.education.map((edu, idx) => (
                <div key={idx} className="bg-dark-800 p-5 rounded-xl border border-dark-700 hover:border-primary-500/50 transition-colors">
                  <p className="text-primary-400 font-medium text-sm mb-1">{edu.duration}</p>
                  <h4 className="text-white font-semibold mb-1">{edu.degree}</h4>
                  <p className="text-gray-400 text-sm mb-2">{edu.institution}</p>
                  <p className="text-gray-300 text-sm font-medium">{edu.score}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
