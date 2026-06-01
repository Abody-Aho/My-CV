import { motion } from 'motion/react';
import { useLanguage } from '../contexts/LanguageContext';
import { Heart, Github, Linkedin, Mail } from 'lucide-react';

export function Footer() {
  const { t } = useLanguage();

  const socialLinks = [
    { icon: Github, href: 'https://github.com/Abody-Aho', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/abdalwaly-samer-ali-mayad-111a42258/?locale=ar', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:abdalwalysamer6@gmail.com', label: 'Email' },
  ];

  return (
    <footer className="bg-slate-900 dark:bg-slate-950 text-white py-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center space-y-6">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-orange-300 bg-clip-text text-transparent"
          >
            A
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex items-center space-x-6 rtl:space-x-reverse"
          >
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-orange-500 transition-colors duration-300"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.9 }}
                aria-label={link.label}
              >
                <link.icon className="w-5 h-5" />
              </motion.a>
            ))}
          </motion.div>

          {/* Copyright */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center text-slate-400 text-sm"
          >
            <p className="flex items-center justify-center space-x-2 rtl:space-x-reverse">
              <span>© 2024 {t('name')}.</span>
              <span>{t('rightsReserved')}.</span>
            </p>
            <p className="flex items-center justify-center space-x-2 rtl:space-x-reverse mt-2">
              <span>{t('madeWith')}</span>
              <Heart className="w-4 h-4 text-orange-500 fill-current" />
              <span>{t('by')} Abdalwaly</span>
            </p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
