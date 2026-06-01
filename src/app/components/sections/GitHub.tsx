import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useInView } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { Button } from '../ui/button';
import { Github, Star, GitFork, Code2 } from 'lucide-react';

function AnimatedCounter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;

    let startTime: number;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [isInView, end, duration]);

  return <span ref={ref}>{count}+</span>;
}

export function GitHub() {
  const { t, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const stats = [
    { 
      icon: Code2, 
      value: 10, 
      label: 'Total Projects',
      labelAr: 'إجمالي المشاريع',
      color: 'from-blue-500 to-cyan-500'
    },
    { 
      icon: Star, 
      value: 15, 
      label: 'Stars Earned',
      labelAr: 'نجوم مكتسبة',
      color: 'from-yellow-500 to-orange-500'
    },
    { 
      icon: GitFork, 
      value: 5, 
      label: 'Repositories',
      labelAr: 'مستودعات',
      color: 'from-green-500 to-emerald-500'
    },
    { 
      icon: Github, 
      value: 2, 
      label: 'Years Active',
      labelAr: 'سنوات نشاط',
      color: 'from-purple-500 to-pink-500'
    },
  ];

  return (
    <section id="github" className="py-20 relative overflow-hidden bg-secondary/20">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/3 w-96 h-96 bg-[var(--orange-glow)] rounded-full blur-3xl opacity-10" />
      </div>

      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4" style={{ fontWeight: 700 }}>
            {t.githubTitle}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--orange-dark)] to-[var(--orange-light)] mx-auto" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* GitHub Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="relative p-8 rounded-2xl backdrop-blur-xl bg-card/50 border border-border shadow-2xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--orange)] to-[var(--orange-dark)] flex items-center justify-center">
                  <Github className="h-10 w-10 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl" style={{ fontWeight: 700 }}>Abody-Aho</h3>
                  <p className="text-muted-foreground">github.com/Abody-Aho</p>
                </div>
              </div>

              <p className="text-muted-foreground mb-6">
                {language === 'ar' 
                  ? 'مطور فلاتر متحمس يساهم في المصادر المفتوحة ويبني تطبيقات موبايل مبتكرة'
                  : 'Passionate Flutter developer contributing to open source and building innovative mobile applications'
                }
              </p>

              <div className="grid grid-cols-2 gap-4 mb-6">
                {stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                    className="text-center p-4 rounded-xl bg-secondary/50 border border-border"
                  >
                    <div className={`inline-flex p-3 rounded-full bg-gradient-to-br ${stat.color} mb-2`}>
                      <stat.icon className="h-5 w-5 text-white" />
                    </div>
                    <div className="text-2xl mb-1" style={{ fontWeight: 700, color: 'var(--orange)' }}>
                      <AnimatedCounter end={stat.value} />
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {language === 'ar' ? stat.labelAr : stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>

              <Button
                className="w-full bg-[var(--orange)] hover:bg-[var(--orange-dark)] text-white"
                onClick={() => window.open('https://github.com/Abody-Aho', '_blank')}
              >
                <Github className="mr-2 h-5 w-5" />
                {t.visitGithub}
              </Button>
            </div>
          </motion.div>

          {/* Activity Visualization */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="p-6 rounded-2xl backdrop-blur-xl bg-card/50 border border-border">
              <h4 className="mb-4" style={{ fontWeight: 600 }}>
                {language === 'ar' ? 'المشاريع المميزة' : 'Featured Repositories'}
              </h4>
              
              <div className="space-y-4">
                {[
                  { 
                    name: 'FlyMarket Dashboard', 
                    nameAr: 'لوحة تحكم فلاي ماركت',
                    desc: 'Smart delivery management system',
                    descAr: 'نظام إدارة توصيل ذكي',
                    stars: 5,
                    language: 'Flutter'
                  },
                  { 
                    name: 'AI Quiz App', 
                    nameAr: 'تطبيق اختبار الذكاء الاصطناعي',
                    desc: 'AI-powered testing platform',
                    descAr: 'منصة اختبار بالذكاء الاصطناعي',
                    stars: 3,
                    language: 'Flutter'
                  },
                ].map((repo, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
                    className="p-4 rounded-xl bg-secondary/50 border border-border hover:border-[var(--orange)] transition-all group cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h5 className="group-hover:text-[var(--orange)] transition-colors" style={{ fontWeight: 600 }}>
                        {language === 'ar' ? repo.nameAr : repo.name}
                      </h5>
                      <div className="flex items-center gap-1 text-yellow-500">
                        <Star className="h-4 w-4 fill-current" />
                        <span className="text-sm">{repo.stars}</span>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {language === 'ar' ? repo.descAr : repo.desc}
                    </p>
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-[var(--orange)]" />
                      <span className="text-xs text-muted-foreground">{repo.language}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Contribution Graph Placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="p-6 rounded-2xl backdrop-blur-xl bg-card/50 border border-border"
            >
              <h4 className="mb-4" style={{ fontWeight: 600 }}>
                {language === 'ar' ? 'نشاط المساهمة' : 'Contribution Activity'}
              </h4>
              
              <div className="grid grid-cols-12 gap-1">
                {Array.from({ length: 84 }).map((_, i) => {
                  const intensity = Math.random();
                  return (
                    <motion.div
                      key={i}
                      className="aspect-square rounded-sm"
                      style={{
                        backgroundColor: intensity > 0.7 
                          ? 'var(--orange)' 
                          : intensity > 0.4 
                          ? 'var(--orange-glow)' 
                          : 'var(--secondary)',
                      }}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.2, delay: 0.8 + i * 0.01 }}
                      whileHover={{ scale: 1.3 }}
                    />
                  );
                })}
              </div>
              
              <p className="text-xs text-muted-foreground mt-4 text-center">
                {language === 'ar' ? 'نشاط المساهمة في آخر 12 أسبوع' : 'Contribution activity over the last 12 weeks'}
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
