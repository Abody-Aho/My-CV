import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Code2, Lightbulb, Target, Rocket } from 'lucide-react';
import React from 'react';

export function AboutSection() {
  const { t } = useLanguage();

  const features = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable and scalable code',
    },
    {
      icon: Lightbulb,
      title: 'Innovative Solutions',
      description: 'Creative problem-solving approaches',
    },
    {
      icon: Target,
      title: 'Goal-Oriented',
      description: 'Focused on delivering results',
    },
    {
      icon: Rocket,
      title: 'Fast Delivery',
      description: 'Efficient project execution',
    },
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-slate-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(249 115 22) 1px, transparent 0)',
          backgroundSize: '40px 40px'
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
            {t('aboutTitle')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-orange-300 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
              {t('aboutDescription')}
            </p>

            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-slate-50 dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700"
                >
                  <feature.icon className="w-8 h-8 text-orange-500 mb-2" />
                  <h3 className="font-semibold text-slate-900 dark:text-white mb-1 text-sm">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    {feature.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="grid grid-cols-2 gap-6"
          >
            <AnimatedCounter value={10} label="Projects Completed" suffix="+" />
            <AnimatedCounter value={2} label="Years Experience" suffix="+" />
            <AnimatedCounter value={100} label="Happy Clients" suffix="%" />
            <AnimatedCounter value={24} label="Support" suffix="/7" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AnimatedCounter({ value, label, suffix = '' }: { value: number; label: string; suffix?: string }) {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <motion.div
      whileInView={{ scale: [0.8, 1] }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-orange-500 to-orange-600 p-6 rounded-xl text-white text-center shadow-xl"
    >
      <div className="text-3xl font-bold mb-2">
        {count}{suffix}
      </div>
      <div className="text-sm opacity-90">{label}</div>
    </motion.div>
  );
}