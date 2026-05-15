import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Parallax Elements */}
      <motion.div 
        className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary-600/20 rounded-full blur-3xl"
        style={{ y: y1 }}
      />
      <motion.div 
        className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"
        style={{ y: y2 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ opacity }}
        >
          <motion.p 
            className="text-primary-400 font-medium tracking-wide uppercase mb-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Hello, I'm
          </motion.p>
          
          <h1 className="text-5xl md:text-7xl font-bold font-display mb-6 tracking-tight">
            <span className="text-white">{portfolioData.hero.name}</span>
          </h1>
          
          <h2 className="text-2xl md:text-4xl text-gray-400 font-display font-semibold mb-8">
            <span className="text-gradient">{portfolioData.hero.titles.join(' • ')}</span>
          </h2>
          
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            {portfolioData.hero.description}
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#projects"
              className="group relative inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white bg-primary-600 rounded-full overflow-hidden transition-all hover:bg-primary-500 hover:scale-105 shadow-[0_0_20px_rgba(20,184,166,0.3)] hover:shadow-[0_0_30px_rgba(20,184,166,0.5)]"
            >
              <span className="mr-2">{portfolioData.hero.ctaText}</span>
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </a>
            
            <a 
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-3.5 text-base font-medium text-white border border-gray-600 rounded-full hover:border-gray-400 hover:bg-white/5 transition-all"
            >
              Contact Me
            </a>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        style={{ opacity }}
      >
        <div className="w-[30px] h-[50px] rounded-full border-2 border-gray-500 flex justify-center p-2">
          <motion.div 
            className="w-1.5 h-3 bg-primary-400 rounded-full"
            animate={{ 
              y: [0, 15, 0],
            }}
            transition={{ 
              duration: 1.5, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
