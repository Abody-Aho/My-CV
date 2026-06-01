import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { Button } from '../ui/button';
import { ExternalLink, Github } from 'lucide-react';
import { Badge } from '../ui/badge';

const projects = [
  {
    title: 'FlyMarket',
    titleAr: 'فلاي ماركت',
    subtitle: 'Smart Supermarket Delivery App',
    subtitleAr: 'تطبيق توصيل سوبر ماركت ذكي',
    description: 'A smart supermarket delivery platform supporting multiple roles including Customer, Courier, Store and Admin.',
    descriptionAr: 'منصة توصيل سوبر ماركت ذكية تدعم أدوار متعددة تشمل العميل، السائق، المتجر والمدير.',
    image: 'https://images.unsplash.com/photo-1601972602237-8c79241e468b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBzaG9wcGluZyUyMGRlbGl2ZXJ5JTIwYXBwJTIwc2NyZWVufGVufDF8fHx8MTc4MDE0NTIwMHww&ixlib=rb-4.1.0&q=80&w=1080',
    github: 'https://github.com/Abody-Aho/Dashboard',
    features: [
      'Multi-role architecture',
      'Real-time order tracking',
      'Inventory management',
      'Secure cloud deployment',
      'Scalable backend infrastructure',
      'Production-ready environment',
    ],
    featuresAr: [
      'معمارية متعددة الأدوار',
      'تتبع الطلبات في الوقت الفعلي',
      'إدارة المخزون',
      'نشر سحابي آمن',
      'بنية تحتية قابلة للتوسع',
      'بيئة جاهزة للإنتاج',
    ],
    technologies: ['Flutter', 'GetX', 'PHP', 'MySQL', 'Firebase', 'DigitalOcean'],
  },
  {
    title: 'AI Quiz',
    titleAr: 'اختبار الذكاء الاصطناعي',
    subtitle: 'Intelligent Testing App',
    subtitleAr: 'تطبيق اختبار ذكي',
    description: 'An AI-powered testing platform that generates questions automatically and provides an engaging learning experience.',
    descriptionAr: 'منصة اختبار مدعومة بالذكاء الاصطناعي تنشئ الأسئلة تلقائياً وتوفر تجربة تعليمية جذابة.',
    image: 'https://images.unsplash.com/photo-1551721434-8b94ddff0e6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMHF1aXolMjB0ZXN0aW5nJTIwZWR1Y2F0aW9uJTIwYXBwfGVufDF8fHx8MTc4MDE0NTIwMXww&ixlib=rb-4.1.0&q=80&w=1080',
    github: 'https://github.com/Abody-Aho/Quiz-App',
    features: [
      'AI-generated questions',
      'Authentication system',
      'Real-time synchronization',
      'Interactive user experience',
      'Intelligent testing workflow',
    ],
    featuresAr: [
      'أسئلة مولدة بالذكاء الاصطناعي',
      'نظام مصادقة',
      'مزامنة في الوقت الفعلي',
      'تجربة مستخدم تفاعلية',
      'سير عمل اختبار ذكي',
    ],
    technologies: ['Flutter', 'Firebase', 'Groq API'],
  },
];

export function Projects() {
  const { t, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-10 w-96 h-96 bg-[var(--orange-glow)] rounded-full blur-3xl opacity-10" />
      </div>

      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4" style={{ fontWeight: 700 }}>
            {t.projectsTitle}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--orange-dark)] to-[var(--orange-light)] mx-auto" />
        </motion.div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group"
            >
              <div className={`grid lg:grid-cols-2 gap-8 items-center ${index % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}>
                {/* Project Image */}
                <motion.div
                  className={`relative ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-[400px] object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                      <div className="flex gap-3">
                        <Button
                          size="sm"
                          className="bg-[var(--orange)] hover:bg-[var(--orange-dark)] text-white"
                          onClick={() => window.open(project.github, '_blank')}
                        >
                          <Github className="mr-2 h-4 w-4" />
                          {t.viewSource}
                        </Button>
                      </div>
                    </div>
                  </div>

                  {/* Decorative elements */}
                  <div className="absolute -top-4 -left-4 w-20 h-20 border-2 border-[var(--orange)] rounded-lg -z-10 opacity-50" />
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-[var(--orange-glow)] rounded-lg -z-10 opacity-30" />
                </motion.div>

                {/* Project Details */}
                <div className={`${index % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <motion.div
                    initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: index * 0.2 + 0.2 }}
                  >
                    <div className="inline-block mb-3">
                      <span className="px-3 py-1 rounded-full bg-[var(--orange-glow)] text-[var(--orange)] text-sm border border-[var(--orange)]">
                        Project {index + 1}
                      </span>
                    </div>

                    <h3 className="text-3xl mb-2" style={{ fontWeight: 700 }}>
                      {language === 'ar' ? project.titleAr : project.title}
                    </h3>
                    
                    <p className="text-xl text-[var(--orange)] mb-4">
                      {language === 'ar' ? project.subtitleAr : project.subtitle}
                    </p>

                    <div className="p-6 rounded-xl backdrop-blur-xl bg-card/50 border border-border shadow-lg mb-6">
                      <p className="text-muted-foreground mb-4">
                        {language === 'ar' ? project.descriptionAr : project.description}
                      </p>

                      <h4 className="mb-3" style={{ fontWeight: 600 }}>{t.features}:</h4>
                      <ul className="space-y-2 mb-4">
                        {(language === 'ar' ? project.featuresAr : project.features).map((feature, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="text-[var(--orange)] mt-1">▸</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mb-6">
                      <h4 className="mb-3" style={{ fontWeight: 600 }}>{t.technologies}:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, i) => (
                          <Badge
                            key={i}
                            variant="secondary"
                            className="bg-secondary/80 hover:bg-[var(--orange-glow)] hover:text-[var(--orange)] hover:border-[var(--orange)] transition-all"
                          >
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <Button
                      variant="outline"
                      onClick={() => window.open(project.github, '_blank')}
                    >
                      <ExternalLink className="mr-2 h-4 w-4" />
                      {t.viewSource}
                    </Button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
