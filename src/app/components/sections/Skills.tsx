import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Badge } from '../ui/badge';

const skillCategories = [
  {
    title: 'Mobile Development',
    titleAr: 'تطوير تطبيقات الموبايل',
    skills: ['Flutter', 'Dart', 'Java', 'Kotlin'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'State Management',
    titleAr: 'إدارة الحالة',
    skills: ['GetX'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'Backend Development',
    titleAr: 'تطوير الخادم',
    skills: ['PHP', 'MySQL', 'Firebase', 'REST APIs'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'DevOps & Cloud',
    titleAr: 'العمليات والسحابة',
    skills: ['DigitalOcean', 'Apache', 'SSL / HTTPS', 'Certbot'],
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Tools',
    titleAr: 'الأدوات',
    skills: ['Git', 'GitHub', 'UML Modeling'],
    color: 'from-yellow-500 to-orange-500',
  },
  {
    title: 'Languages',
    titleAr: 'اللغات',
    skills: ['Arabic (Native)', 'English (C2)'],
    color: 'from-indigo-500 to-purple-500',
  },
];

export function Skills() {
  const { t, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="skills" className="py-20 relative overflow-hidden bg-secondary/20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[var(--orange-glow)] rounded-full blur-3xl opacity-10" />
      </div>

      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4" style={{ fontWeight: 700 }}>
            {t.skillsTitle}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--orange-dark)] to-[var(--orange-light)] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="group"
            >
              <div className="relative h-full p-6 rounded-2xl backdrop-blur-xl bg-card/50 border border-border hover:border-[var(--orange)] transition-all shadow-lg hover:shadow-2xl">
                {/* Gradient Background */}
                <div 
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} 
                />

                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div 
                      className={`w-2 h-2 rounded-full bg-gradient-to-r ${category.color}`}
                    />
                    <h3 className="text-xl" style={{ fontWeight: 600 }}>
                      {language === 'ar' ? category.titleAr : category.title}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill, skillIndex) => (
                      <motion.div
                        key={skillIndex}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ 
                          duration: 0.3, 
                          delay: categoryIndex * 0.1 + skillIndex * 0.05 
                        }}
                        whileHover={{ scale: 1.05 }}
                      >
                        <Badge 
                          variant="secondary"
                          className="px-3 py-1 text-sm bg-secondary/80 hover:bg-[var(--orange-glow)] hover:text-[var(--orange)] hover:border-[var(--orange)] transition-all cursor-default"
                        >
                          {skill}
                        </Badge>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Decorative Corner */}
                <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-[var(--orange)] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Technology Stack Badges */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-6">Technology Stack</p>
          <div className="flex flex-wrap justify-center gap-3">
            {['Flutter', 'Dart', 'GetX', 'Firebase', 'PHP', 'MySQL', 'DigitalOcean', 'Git', 'GitHub', 'REST API', 'UML'].map((tech, index) => (
              <motion.div
                key={tech}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.3, delay: 0.9 + index * 0.05 }}
                whileHover={{ 
                  scale: 1.1,
                  rotate: [0, -5, 5, -5, 0],
                  transition: { duration: 0.3 }
                }}
              >
                <div className="px-4 py-2 rounded-full bg-gradient-to-r from-[var(--orange-dark)] to-[var(--orange-light)] text-white text-sm shadow-lg">
                  {tech}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
