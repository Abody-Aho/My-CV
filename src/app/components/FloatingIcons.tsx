import { motion } from 'motion/react';
import { Code2, Database, Cloud, Smartphone, Cpu, Zap } from 'lucide-react';

const icons = [
  { Icon: Code2, delay: 0 },
  { Icon: Database, delay: 0.5 },
  { Icon: Cloud, delay: 1 },
  { Icon: Smartphone, delay: 1.5 },
  { Icon: Cpu, delay: 2 },
  { Icon: Zap, delay: 2.5 },
];

export function FloatingIcons() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {icons.map(({ Icon, delay }, index) => (
        <motion.div
          key={index}
          className="absolute text-orange-500/10 dark:text-orange-400/10"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            y: [null, Math.random() * window.innerHeight],
            x: [null, Math.random() * window.innerWidth],
          }}
          transition={{
            duration: 20 + Math.random() * 10,
            repeat: Infinity,
            repeatType: 'reverse',
            delay: delay,
          }}
        >
          <Icon className="w-16 h-16 sm:w-24 sm:h-24" />
        </motion.div>
      ))}
    </div>
  );
}
