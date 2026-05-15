import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone } from 'lucide-react';

const GithubIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
);

const LinkedinIcon = ({ size = 24 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);
import { portfolioData } from '../data/portfolioData';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-dark-800/50 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">Get In Touch</h2>
          <div className="w-20 h-1 bg-primary-500 mx-auto rounded-full mb-8"></div>
          
          <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>

          <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-12">
            <a 
              href={`mailto:${portfolioData.contact.email}`}
              className="flex items-center gap-3 px-6 py-4 bg-dark-700 rounded-xl hover:bg-primary-600 transition-colors w-full sm:w-auto justify-center group"
            >
              <Mail className="text-primary-400 group-hover:text-white transition-colors" />
              <span className="text-white font-medium">{portfolioData.contact.email}</span>
            </a>
            
            <div className="flex items-center gap-3 px-6 py-4 bg-dark-700 rounded-xl w-full sm:w-auto justify-center">
              <Phone className="text-primary-400" />
              <span className="text-white font-medium">{portfolioData.contact.phone}</span>
            </div>
          </div>

          <div className="flex justify-center gap-6">
            <a 
              href={portfolioData.contact.github} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-14 h-14 bg-dark-700 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-dark-600 transition-all hover:-translate-y-1"
            >
              <GithubIcon size={24} />
            </a>
            <a 
              href={portfolioData.contact.linkedin} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-14 h-14 bg-dark-700 rounded-full flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-dark-600 transition-all hover:-translate-y-1"
            >
              <LinkedinIcon size={24} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
