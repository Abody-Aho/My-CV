import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { GraduationCap, Award } from 'lucide-react';
import { Badge } from '../ui/badge';

const education = [
  {
    degree: 'Bachelor of Information Technology (IT)',
    degreeAr: 'بكالوريوس تقنية المعلومات',
    institution: 'University',
    institutionAr: 'الجامعة',
    icon: GraduationCap,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    degree: 'Advanced Diploma in English',
    degreeAr: 'دبلوم متقدم في اللغة الإنجليزية',
    institution: 'Language Institute',
    institutionAr: 'معهد اللغات',
    icon: GraduationCap,
    color: 'from-purple-500 to-pink-500',
  },
];

const certifications = [
  {
    title: 'Introduction to AI',
    titleAr: 'مقدمة في الذكاء الاصطناعي',
    issuer: 'University of Helsinki & Minnalearn',
    issuerAr: 'جامعة هلسنكي و Minnalearn',
  },
  {
    title: 'Basics of Digital Marketing',
    titleAr: 'أساسيات التسويق الرقمي',
    issuer: 'Google',
    issuerAr: 'جوجل',
  },
  {
    title: 'UX/UI Design',
    titleAr: 'تصميم تجربة وواجهة المستخدم',
    issuer: 'Edraak',
    issuerAr: 'إدراك',
  },
];

export function Education() {
  const { t, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="education" className="py-20 relative overflow-hidden bg-secondary/20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[var(--orange-glow)] rounded-full blur-3xl opacity-10" />
      </div>

      <div className="container mx-auto px-4" ref={ref}>
        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4" style={{ fontWeight: 700 }}>
            {t.educationTitle}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--orange-dark)] to-[var(--orange-light)] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className="relative h-full p-8 rounded-2xl backdrop-blur-xl bg-card/50 border border-border hover:border-[var(--orange)] transition-all shadow-lg hover:shadow-2xl">
                {/* Gradient Background */}
                <div 
                  className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${edu.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} 
                />

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-6">
                    <div className="flex-1">
                      <h3 className="text-xl mb-2 group-hover:text-[var(--orange)] transition-colors" style={{ fontWeight: 700 }}>
                        {language === 'ar' ? edu.degreeAr : edu.degree}
                      </h3>
                      <p className="text-muted-foreground">
                        {language === 'ar' ? edu.institutionAr : edu.institution}
                      </p>
                    </div>
                    <div className={`p-4 rounded-xl bg-gradient-to-br ${edu.color}`}>
                      <edu.icon className="h-8 w-8 text-white" />
                    </div>
                  </div>
                </div>

                {/* Decorative Corner */}
                <div className="absolute bottom-4 right-4 w-16 h-16 border-b-2 border-r-2 border-[var(--orange)] opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl mb-4" style={{ fontWeight: 700 }}>
            {t.certificationsTitle}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--orange-dark)] to-[var(--orange-light)] mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              whileHover={{ y: -5 }}
              className="group"
            >
              <div className="relative h-full p-6 rounded-2xl backdrop-blur-xl bg-card/50 border border-border hover:border-[var(--orange)] transition-all shadow-lg">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 rounded-xl bg-[var(--orange-glow)] border border-[var(--orange)] group-hover:scale-110 transition-transform">
                    <Award className="h-6 w-6 text-[var(--orange)]" />
                  </div>
                </div>

                <h3 className="text-lg mb-2 group-hover:text-[var(--orange)] transition-colors" style={{ fontWeight: 600 }}>
                  {language === 'ar' ? cert.titleAr : cert.title}
                </h3>
                
                <Badge variant="secondary" className="text-xs">
                  {language === 'ar' ? cert.issuerAr : cert.issuer}
                </Badge>

                {/* Decorative Element */}
                <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[var(--orange)] opacity-50" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
