import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Briefcase, MapPin, Calendar } from 'lucide-react';

export function ExperienceSection() {
  const { t } = useLanguage();

  const responsibilities = [
    t('resp1'),
    t('resp2'),
    t('resp3'),
    t('resp4'),
    t('resp5'),
    t('resp6'),
    t('resp7'),
  ];

  return (
    <section id="experience" className="py-20 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'linear-gradient(45deg, rgb(249 115 22) 25%, transparent 25%, transparent 75%, rgb(249 115 22) 75%), linear-gradient(45deg, rgb(249 115 22) 25%, transparent 25%, transparent 75%, rgb(249 115 22) 75%)',
          backgroundSize: '60px 60px',
          backgroundPosition: '0 0, 30px 30px'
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
            {t('experienceTitle')}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-orange-300 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-orange-500 to-orange-300" />

            {/* Experience Card */}
            <div className="relative pl-20 rtl:pl-0 rtl:pr-20">
              {/* Timeline Dot */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                className="absolute left-6 rtl:left-auto rtl:right-6 top-6 w-6 h-6 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full border-4 border-white dark:border-slate-950 shadow-lg"
              />

              <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 shadow-xl border border-slate-200 dark:border-slate-800 hover:shadow-2xl transition-all duration-300">
                {/* Header */}
                <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                      {t('flutterDev')}
                    </h3>
                    <div className="flex items-center space-x-4 rtl:space-x-reverse text-slate-600 dark:text-slate-400">
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <MapPin className="w-4 h-4" />
                        <span>{t('location')}</span>
                      </div>
                      <div className="flex items-center space-x-2 rtl:space-x-reverse">
                        <Calendar className="w-4 h-4" />
                        <span>{t('period')}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-3 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl">
                    <Briefcase className="w-6 h-6 text-white" />
                  </div>
                </div>

                {/* Responsibilities */}
                <div>
                  <h4 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                    {t('responsibilities')}:
                  </h4>
                  <ul className="space-y-3">
                    {responsibilities.map((resp, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start space-x-3 rtl:space-x-reverse text-slate-600 dark:text-slate-400"
                      >
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                        <span>{resp}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
