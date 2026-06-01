import { motion } from 'motion/react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useInView } from 'motion/react';
import { useRef, useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { Mail, Phone, MapPin, Github, Linkedin, Send, Copy, Check } from 'lucide-react';
import { toast } from 'sonner';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Location',
    labelAr: 'الموقع',
    value: 'Sanaa, Yemen',
    valueAr: 'صنعاء، اليمن',
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: Phone,
    label: 'Phone',
    labelAr: 'الهاتف',
    value: '+967 778498987',
    valueAr: '+967 778498987',
    href: 'https://wa.me/967778498987',
    color: 'from-green-500 to-emerald-500',
    copyable: true,
  },
  {
    icon: Mail,
    label: 'Email',
    labelAr: 'البريد الإلكتروني',
    value: 'abdalwalysamer6@gmail.com',
    valueAr: 'abdalwalysamer6@gmail.com',
    href: 'mailto:abdalwalysamer6@gmail.com',
    color: 'from-blue-500 to-cyan-500',
    copyable: true,
  },
];

const socialLinks = [
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/Abody-Aho',
    color: 'hover:text-gray-400',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/abdalwaly-samer',
    color: 'hover:text-blue-500',
  },
];

export function Contact() {
  const { t, language } = useLanguage();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send the form data to a server
    toast.success(language === 'ar' ? 'تم إرسال الرسالة بنجاح!' : 'Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  };

  const copyToClipboard = (value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedValue(value);
    toast.success(language === 'ar' ? 'تم النسخ!' : 'Copied!');
    setTimeout(() => setCopiedValue(null), 2000);
  };

  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-[var(--orange-glow)] rounded-full blur-3xl opacity-20" />
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-[var(--orange-glow)] rounded-full blur-3xl opacity-10" />
      </div>

      <div className="container mx-auto px-4" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl mb-4" style={{ fontWeight: 700 }}>
            {t.contactTitle}
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-[var(--orange-dark)] to-[var(--orange-light)] mx-auto mb-4" />
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            {t.getInTouch}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {contactInfo.map((info, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="group"
              >
                <div className="relative p-6 rounded-2xl backdrop-blur-xl bg-card/50 border border-border hover:border-[var(--orange)] transition-all shadow-lg">
                  <div 
                    className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${info.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} 
                  />

                  <div className="relative z-10 flex items-center gap-4">
                    <div className={`p-4 rounded-xl bg-gradient-to-br ${info.color} group-hover:scale-110 transition-transform`}>
                      <info.icon className="h-6 w-6 text-white" />
                    </div>

                    <div className="flex-1">
                      <h4 className="mb-1 text-sm text-muted-foreground">
                        {language === 'ar' ? info.labelAr : info.label}
                      </h4>
                      {info.href ? (
                        <a
                          href={info.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-lg hover:text-[var(--orange)] transition-colors"
                        >
                          {language === 'ar' ? info.valueAr : info.value}
                        </a>
                      ) : (
                        <p className="text-lg">{language === 'ar' ? info.valueAr : info.value}</p>
                      )}
                    </div>

                    {info.copyable && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => copyToClipboard(info.value)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        {copiedValue === info.value ? (
                          <Check className="h-4 w-4 text-green-500" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </Button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="pt-6"
            >
              <h4 className="mb-4" style={{ fontWeight: 600 }}>
                {language === 'ar' ? 'تابعني' : 'Follow Me'}
              </h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-4 rounded-xl bg-secondary/50 border border-border hover:border-[var(--orange)] ${social.color} transition-all`}
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <social.icon className="h-6 w-6" />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="p-8 rounded-2xl backdrop-blur-xl bg-card/50 border border-border shadow-2xl">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block mb-2 text-sm">
                    {t.yourName}
                  </label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="bg-background/50 border-border focus:border-[var(--orange)]"
                    placeholder={language === 'ar' ? 'أدخل اسمك' : 'Enter your name'}
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm">
                    {t.yourEmail}
                  </label>
                  <Input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="bg-background/50 border-border focus:border-[var(--orange)]"
                    placeholder={language === 'ar' ? 'أدخل بريدك الإلكتروني' : 'Enter your email'}
                  />
                </div>

                <div>
                  <label className="block mb-2 text-sm">
                    {t.message}
                  </label>
                  <Textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    rows={6}
                    className="bg-background/50 border-border focus:border-[var(--orange)] resize-none"
                    placeholder={language === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full bg-[var(--orange)] hover:bg-[var(--orange-dark)] text-white"
                >
                  <Send className="mr-2 h-5 w-5" />
                  {t.send}
                </Button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
