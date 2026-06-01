import { motion } from 'motion/react';
import { Download, Mail, Briefcase } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { FloatingIcons } from '../FloatingIcons';
import { useState, useEffect } from 'react';
import profileImage from '../../../imports/ChatGPT_Image_31______2026__07_57_35__.png';
import cvFile from '../../../imports/CV-1.pdf';

export function HeroSection() {
  const { t } = useLanguage();
  const [displayedText, setDisplayedText] = useState('');
  const fullText = t('tagline');

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [fullText]);

  const handleDownloadCV = () => {
    window.open(cvFile, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-orange-50/30 to-slate-50 dark:from-slate-950 dark:via-orange-950/20 dark:to-slate-950" />
      <FloatingIcons />
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-orange-300/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center md:text-left rtl:md:text-right"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-4"
            >
              <span className="text-orange-500 font-semibold text-lg">
                {t('title')}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-orange-600 to-slate-900 dark:from-slate-100 dark:via-orange-400 dark:to-slate-100 bg-clip-text text-transparent"
            >
              {t('name')}
            </motion.h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mb-8 h-20 sm:h-16"
            >
              <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-400">
                {displayedText}
                <span className="animate-pulse">|</span>
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="flex flex-wrap gap-4 justify-center md:justify-start rtl:md:justify-end"
            >
              <motion.a
                href="#projects"
                className="px-6 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg font-medium shadow-lg hover:shadow-orange-500/50 transition-all duration-300 flex items-center space-x-2 rtl:space-x-reverse"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Briefcase className="w-5 h-5" />
                <span>{t('viewProjects')}</span>
              </motion.a>

              <motion.button
                onClick={handleDownloadCV}
                className="px-6 py-3 bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-2 border-orange-500 rounded-lg font-medium shadow-lg hover:bg-orange-50 dark:hover:bg-slate-700 transition-all duration-300 flex items-center space-x-2 rtl:space-x-reverse"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-5 h-5" />
                <span>{t('downloadCV')}</span>
              </motion.button>

              <motion.a
                href="#contact"
                className="px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white rounded-lg font-medium hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-300 flex items-center space-x-2 rtl:space-x-reverse"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
              >
                <Mail className="w-5 h-5" />
                <span>{t('contactMe')}</span>
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 mx-auto">
              {/* Animated Border */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-orange-500 to-orange-300"
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              />
              
              {/* Image Container */}
              <div className="absolute inset-2 rounded-full overflow-hidden bg-white dark:bg-slate-900 border-4 border-white dark:border-slate-900">
                <img
                  src={profileImage}
                  alt={t('name')}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Badges */}
              <motion.div
                className="absolute -top-4 -right-4 bg-white dark:bg-slate-800 rounded-full px-4 py-2 shadow-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              >
                <span className="text-2xl">💻</span>
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -left-4 bg-white dark:bg-slate-800 rounded-full px-4 py-2 shadow-xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity, delay: 1 }}
              >
                <span className="text-2xl">🚀</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
