import { motion } from 'motion/react';
import { ArrowRight, Download, Mail, Github, Linkedin } from 'lucide-react';
import { Button } from '../ui/button';
import { useLanguage } from '../../contexts/LanguageContext';
import { useEffect, useState } from 'react';

const PROFILE_IMAGE = "https://images.unsplash.com/photo-1758874574397-e56dfcfc116d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkZXZlbG9wZXIlMjBwb3J0cmFpdCUyMG1hbGUlMjBtaWRkbGUlMjBlYXN0ZXJufGVufDF8fHx8MTc4MDE0NTIwMHww&ixlib=rb-4.1.0&q=80&w=1080";

const techIcons = ['Flutter', 'Dart', 'Firebase', 'PHP', 'MySQL', 'GetX'];

export function Hero() {
  const { t } = useLanguage();
  const [typedText, setTypedText] = useState('');
  const fullText = t.tagline;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setTypedText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 50);

    return () => clearInterval(interval);
  }, [fullText]);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadCV = () => {
    const link = document.createElement('a');
    link.href = '/src/imports/CV.pdf';
    link.download = 'Abdulwali_Samer_CV.pdf';
    link.click();
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--orange-glow)] via-transparent to-transparent opacity-20" />
        
        {/* Floating Tech Icons */}
        {techIcons.map((tech, i) => (
          <motion.div
            key={tech}
            className="absolute text-muted-foreground/10 text-6xl select-none"
            style={{
              left: `${20 + i * 15}%`,
              top: `${30 + (i % 3) * 20}%`,
            }}
            animate={{
              y: [0, -20, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            {tech}
          </motion.div>
        ))}

        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `linear-gradient(var(--border) 1px, transparent 1px),
                             linear-gradient(90deg, var(--border) 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-4"
            >
              <span className="px-4 py-2 rounded-full bg-[var(--orange-glow)] text-[var(--orange)] text-sm border border-[var(--orange)]">
                👋 Welcome to my portfolio
              </span>
            </motion.div>

            <motion.h1
              className="text-5xl md:text-7xl mb-4"
              style={{ fontWeight: 700, lineHeight: 1.1 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              {t.name.split(' ').map((word, i) => (
                <span key={i}>
                  {i === 0 && <span style={{ color: 'var(--orange)' }}>{word} </span>}
                  {i !== 0 && <span>{word} </span>}
                </span>
              ))}
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-muted-foreground mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {t.title}
            </motion.p>

            <motion.div
              className="min-h-[80px] mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
            >
              <p className="text-lg text-muted-foreground">
                {typedText}
                <span className="inline-block w-0.5 h-6 bg-[var(--orange)] ml-1 animate-pulse" />
              </p>
            </motion.div>

            <motion.div
              className="flex flex-wrap gap-4 mb-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Button
                size="lg"
                className="bg-[var(--orange)] hover:bg-[var(--orange-dark)] text-white"
                onClick={() => scrollToSection('#projects')}
              >
                {t.viewProjects}
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={downloadCV}
              >
                <Download className="mr-2 h-5 w-5" />
                {t.downloadCV}
              </Button>

              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollToSection('#contact')}
              >
                <Mail className="mr-2 h-5 w-5" />
                {t.contactMe}
              </Button>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex gap-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <a
                href="https://github.com/Abody-Aho"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary hover:bg-[var(--orange-glow)] hover:text-[var(--orange)] transition-all"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com/in/abdalwaly-samer"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-secondary hover:bg-[var(--orange-glow)] hover:text-[var(--orange)] transition-all"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:abdalwalysamer6@gmail.com"
                className="p-3 rounded-full bg-secondary hover:bg-[var(--orange-glow)] hover:text-[var(--orange)] transition-all"
              >
                <Mail className="h-5 w-5" />
              </a>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <motion.div
              className="relative z-10"
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              {/* Glowing Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--orange)] to-[var(--orange-dark)] rounded-full blur-3xl opacity-20" />
              
              <div className="relative rounded-full overflow-hidden border-4 border-[var(--orange)] shadow-2xl">
                <img
                  src={PROFILE_IMAGE}
                  alt="Abdulwali Samer Ali Mayad"
                  className="w-full h-full object-cover aspect-square"
                />
              </div>

              {/* Decorative Elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-24 h-24 border-4 border-[var(--orange)] rounded-full"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-[var(--orange)] rounded-full opacity-50"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}