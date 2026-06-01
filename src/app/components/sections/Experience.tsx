import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

const experience = [
  {
    title: 'Flutter Developer',
    titleAr: 'مطور فلاتر',
    company: 'Freelancer',
    companyAr: 'عمل حر',
    location: 'Sanaa, Yemen',
    locationAr: 'صنعاء، اليمن',
    period: '2024 - Present',
    periodAr: '2024 - الحاضر',
    responsibilities: [
      'Flutter application development',
      'Backend development using PHP and MySQL',
      'REST API integration',
      'Real-time system development',
      'Server deployment and management',
      'UML architecture design',
      'Git and GitHub workflow management',
    ],
    responsibilitiesAr: [
      'تطوير تطبيقات فلاتر',
      'تطوير الخادم باستخدام PHP و MySQL',
      'تكامل REST API',
      'تطوير أنظمة في الوقت الفعلي',
      'نشر وإدارة الخوادم',
      'تصميم معمارية UML',
      'إدارة سير عمل Git و GitHub',
    ],
  },
];

export function Experience() {
  const { t, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-[var(--orange-glow)] rounded-full blur-3xl opacity-10" />
      </div>

      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4" style={{ fontWeight: 700 }}>
            {t.experienceTitle}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--orange-dark)] to-[var(--orange-light)] mx-auto" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {experience.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative"
            >
              {/* Timeline Line */}
              <div className={`absolute ${language === 'ar' ? 'right-[7px]' : 'left-[7px]'} top-0 bottom-0 w-0.5 bg-gradient-to-b from-[var(--orange)] to-transparent`} />

              <div className="flex gap-8 mb-12">
                {/* Timeline Dot */}
                <div className="relative flex-shrink-0">
                  <motion.div
                    className="w-4 h-4 rounded-full bg-[var(--orange)] border-4 border-background"
                    initial={{ scale: 0 }}
                    animate={isInView ? { scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: index * 0.2 + 0.2 }}
                  />
                  <motion.div
                    className="absolute inset-0 rounded-full bg-[var(--orange)]"
                    animate={{
                      scale: [1, 1.5, 1],
                      opacity: [0.5, 0, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />
                </div>

                {/* Content */}
                <motion.div
                  className="flex-1"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 + 0.3 }}
                >
                  <div className="p-8 rounded-2xl backdrop-blur-xl bg-card/50 border border-border hover:border-[var(--orange)] transition-all shadow-lg group">
                    {/* Header */}
                    <div className="mb-6">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-2xl mb-1 group-hover:text-[var(--orange)] transition-colors" style={{ fontWeight: 700 }}>
                            {language === 'ar' ? exp.titleAr : exp.title}
                          </h3>
                          <p className="text-lg text-muted-foreground">
                            {language === 'ar' ? exp.companyAr : exp.company}
                          </p>
                        </div>
                        <div className="p-3 rounded-xl bg-[var(--orange-glow)] border border-[var(--orange)]">
                          <Briefcase className="h-6 w-6 text-[var(--orange)]" />
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4 text-[var(--orange)]" />
                          <span>{language === 'ar' ? exp.locationAr : exp.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-[var(--orange)]" />
                          <span>{language === 'ar' ? exp.periodAr : exp.period}</span>
                        </div>
                      </div>
                    </div>

                    {/* Responsibilities */}
                    <div>
                      <h4 className="mb-3" style={{ fontWeight: 600 }}>{t.responsibilities}:</h4>
                      <ul className="space-y-2">
                        {(language === 'ar' ? exp.responsibilitiesAr : exp.responsibilities).map((resp, i) => (
                          <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={isInView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.4, delay: index * 0.2 + 0.4 + i * 0.05 }}
                            className="flex items-start gap-3 text-muted-foreground"
                          >
                            <span className="text-[var(--orange)] mt-1 flex-shrink-0">▸</span>
                            <span>{resp}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
