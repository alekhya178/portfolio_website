import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-dark-900 py-8 border-t border-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-gray-400 text-sm">
          &copy; {currentYear} {portfolioData.hero.name}. All rights reserved.
        </div>
        
        <div className="flex gap-6">
          <a href="#" className="text-gray-500 hover:text-primary-400 transition-colors text-sm">Top</a>
          <a href="#about" className="text-gray-500 hover:text-primary-400 transition-colors text-sm">About</a>
          <a href="#projects" className="text-gray-500 hover:text-primary-400 transition-colors text-sm">Projects</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
