import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Smartphone, Layers, Server, Cloud, Wrench, Globe } from 'lucide-react';

export function SkillsSection() {
  const { t } = useLanguage();

  const skillCategories = [
    {
      icon: Smartphone,
      title: t('mobileDev'),
      skills: ['Flutter', 'Dart', 'Java', 'Kotlin'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: Layers,
      title: t('stateManagement'),
      skills: ['GetX'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Server,
      title: t('backendDev'),
      skills: ['PHP', 'MySQL', 'Firebase', 'REST APIs', 'Laravel', '.NET'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: Cloud,
      title: t('devOpsCloud'),
      skills: ['DigitalOcean', 'Apache', 'SSL / HTTPS', 'Certbot'],
      color: 'from-orange-500 to-amber-500',
    },
    {
      icon: Wrench,
      title: t('tools'),
      skills: ['Git', 'GitHub', 'UML Modeling'],
      color: 'from-red-500 to-rose-500',
    },
    {
      icon: Globe,
      title: t('languages'),
      skills: [t('arabicNative'), t('englishC2')],
      color: 'from-indigo-500 to-blue-500',
    },
  ];

  return (
    <section id="skills" className="py-20 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 bg-gradient-to-r from-slate-900 via-orange-600 to-slate-900 dark:from-slate-100 dark:via-orange-400 dark:to-slate-100 bg-clip-text text-transparent">
            {t('skillsTitle')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-orange-300 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="group"
            >
              <div className="relative h-full bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-slate-200 dark:border-slate-800 overflow-hidden">
                {/* Glassmorphism Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-transparent dark:from-slate-800/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Gradient Background */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${category.color}`} />

                <div className="relative z-10">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center mb-4 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="w-7 h-7 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">
                    {category.title}
                  </h3>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, idx) => (
                      <motion.span
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + idx * 0.05 }}
                        className="px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 rounded-full text-sm font-medium border border-slate-200 dark:border-slate-700 hover:border-orange-500 dark:hover:border-orange-500 transition-colors duration-200"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
