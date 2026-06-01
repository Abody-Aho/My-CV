import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Code2, Smartphone, Cloud, Database } from 'lucide-react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

const stats = [
  { icon: Code2, value: '2+', label: 'Years Experience', labelAr: 'سنوات خبرة' },
  { icon: Smartphone, value: '10+', label: 'Apps Developed', labelAr: 'تطبيق مطور' },
  { icon: Cloud, value: '5+', label: 'Cloud Deployments', labelAr: 'نشر سحابي' },
  { icon: Database, value: '15+', label: 'APIs Integrated', labelAr: 'API متكامل' },
];

export function About() {
  const { t, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--orange-glow)] rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[var(--orange-glow)] rounded-full blur-3xl opacity-10" />
      </div>

      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4" style={{ fontWeight: 700 }}>
            {t.aboutTitle}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--orange-dark)] to-[var(--orange-light)] mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative">
              {/* Glassmorphism Card */}
              <div className="relative p-8 rounded-2xl backdrop-blur-xl bg-card/50 border border-border shadow-xl">
                <p className="text-lg leading-relaxed mb-6">
                  {t.aboutText}
                </p>

                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                      className="text-center p-4 rounded-xl bg-secondary/50 border border-border"
                    >
                      <stat.icon className="h-8 w-8 mx-auto mb-2 text-[var(--orange)]" />
                      <div className="text-2xl mb-1" style={{ fontWeight: 700, color: 'var(--orange)' }}>
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {language === 'ar' ? stat.labelAr : stat.label}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 border-2 border-[var(--orange)] rounded-lg -z-10 opacity-50" />
              <div className="absolute -bottom-4 -right-4 w-32 h-32 border-2 border-[var(--orange)] rounded-lg -z-10 opacity-30" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            {[
              {
                title: 'Mobile Development',
                titleAr: 'تطوير تطبيقات الموبايل',
                description: 'Expert in Flutter development with focus on clean architecture and performance optimization',
                descriptionAr: 'خبير في تطوير فلاتر مع التركيز على المعمارية النظيفة وتحسين الأداء'
              },
              {
                title: 'Backend Integration',
                titleAr: 'التكامل مع الخادم',
                description: 'Proficient in PHP, MySQL, and REST API development for scalable solutions',
                descriptionAr: 'متمكن في PHP و MySQL وتطوير REST API للحلول القابلة للتوسع'
              },
              {
                title: 'Cloud Deployment',
                titleAr: 'النشر السحابي',
                description: 'Experience with DigitalOcean, Apache, SSL/HTTPS configuration and server management',
                descriptionAr: 'خبرة في DigitalOcean و Apache وإعداد SSL/HTTPS وإدارة الخوادم'
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                className="p-6 rounded-xl backdrop-blur-sm bg-card/30 border border-border hover:border-[var(--orange)] transition-all group"
              >
                <h3 className="text-xl mb-2 group-hover:text-[var(--orange)] transition-colors" style={{ fontWeight: 600 }}>
                  {language === 'ar' ? item.titleAr : item.title}
                </h3>
                <p className="text-muted-foreground">
                  {language === 'ar' ? item.descriptionAr : item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
