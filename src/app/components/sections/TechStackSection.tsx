import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';

export function TechStackSection() {
  const { t } = useLanguage();

  const technologies = [
    { name: 'Flutter', color: 'from-blue-400 to-blue-600' },
    { name: 'Dart', color: 'from-cyan-400 to-cyan-600' },
    { name: 'GetX', color: 'from-purple-400 to-purple-600' },
    { name: 'Firebase', color: 'from-yellow-400 to-orange-500' },
    { name: 'PHP', color: 'from-indigo-400 to-purple-500' },
    { name: 'MySQL', color: 'from-blue-500 to-cyan-500' },
    { name: 'DigitalOcean', color: 'from-blue-600 to-blue-700' },
    { name: 'Java', color: 'from-red-500 to-orange-500' },
    { name: 'Kotlin', color: 'from-purple-500 to-pink-500' },
    { name: 'Git', color: 'from-orange-500 to-red-500' },
    { name: 'GitHub', color: 'from-slate-600 to-slate-800' },
    { name: 'REST API', color: 'from-green-400 to-emerald-500' },
    { name: 'UML', color: 'from-pink-400 to-rose-500' },
  ];

  return (
    <section className="py-20 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(rgb(249 115 22) 1px, transparent 1px), linear-gradient(90deg, rgb(249 115 22) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-slate-900 via-orange-600 to-slate-900 dark:from-slate-100 dark:via-orange-400 dark:to-slate-100 bg-clip-text text-transparent">
            {t('techStackTitle')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-orange-300 mx-auto rounded-full" />
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1, y: -5 }}
            >
              <div className={`px-6 py-3 bg-gradient-to-r ${tech.color} rounded-full shadow-lg text-white font-semibold cursor-default transform transition-all duration-300 hover:shadow-xl`}>
                {tech.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
