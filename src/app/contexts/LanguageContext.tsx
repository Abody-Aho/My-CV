import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  en: {
    // Navigation
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    github: 'GitHub',
    experience: 'Experience',
    education: 'Education',
    certifications: 'Certifications',
    contact: 'Contact',
    
    // Hero Section
    name: 'Abdalwaly Samer Ali Mayad',
    title: 'Flutter Developer | IT Graduate',
    tagline: 'Building Smart Mobile Solutions with Flutter, AI and Cloud Technologies',
    viewProjects: 'View Projects',
    downloadCV: 'Download CV',
    contactMe: 'Contact Me',
    
    // About Section
    aboutTitle: 'About Me',
    aboutDescription: 'Dedicated Flutter Developer and IT Graduate specializing in building high-performance mobile applications. Strong experience in GetX state management, multi-role architectures, backend integration, cloud deployment, and UML system design. Passionate about creating scalable and user-friendly digital solutions using modern technologies.',
    
    // Skills Section
    skillsTitle: 'Skills & Expertise',
    mobileDev: 'Mobile Development',
    stateManagement: 'State Management',
    backendDev: 'Backend Development',
    devOpsCloud: 'DevOps & Cloud',
    tools: 'Tools',
    languages: 'Languages',
    arabicNative: 'Arabic (Native)',
    englishC2: 'English (C2)',
    
    // Projects Section
    projectsTitle: 'Featured Projects',
    project1Title: 'FlyMarket – Smart Supermarket Delivery App',
    project1Description: 'A smart supermarket delivery platform supporting multiple roles including Customer, Courier, Store and Admin.',
    project1Features: 'Multi-role architecture, Real-time order tracking, Inventory management, Secure cloud deployment, Scalable backend infrastructure, Production-ready environment',
    project2Title: 'AI Quiz & Intelligent Testing App',
    project2Description: 'An AI-powered testing platform that generates questions automatically and provides an engaging learning experience.',
    project2Features: 'AI-generated questions, Authentication system, Real-time synchronization, Interactive user experience, Intelligent testing workflow',
    viewSource: 'View Source Code',
    viewDetails: 'View Details',
    features: 'Features',
    technologies: 'Technologies',
    
    // GitHub Section
    githubTitle: 'GitHub Portfolio',
    githubProfile: 'Visit GitHub Profile',
    totalProjects: 'Total Projects',
    openSource: 'Open Source Contributions',
    techStack: 'Technology Stack',
    
    // Experience Section
    experienceTitle: 'Professional Experience',
    flutterDev: 'Flutter Developer (Freelancer)',
    location: 'Sanaa, Yemen',
    period: '2024 – Present',
    responsibilities: 'Responsibilities',
    resp1: 'Flutter application development',
    resp2: 'Backend development using PHP, MySQL, Laravel and .NET',
    resp3: 'REST API integration',
    resp4: 'Real-time system development',
    resp5: 'Server deployment and management',
    resp6: 'UML architecture design',
    resp7: 'Git and GitHub workflow management',
    
    // Education Section
    educationTitle: 'Education',
    bachelorIT: 'Bachelor of Information Technology (IT)',
    advancedDiploma: 'Advanced Diploma in English',
    
    // Certifications Section
    certificationsTitle: 'Certifications',
    cert1: 'Introduction to AI – University of Helsinki & Minnalearn',
    cert2: 'Basics of Digital Marketing – Google',
    cert3: 'UX/UI Design – Edraak',
    
    // Technology Stack Section
    techStackTitle: 'Technology Stack',
    
    // Contact Section
    contactTitle: 'Get In Touch',
    contactDescription: 'Feel free to reach out for collaboration or just a friendly chat.',
    locationLabel: 'Location',
    phoneLabel: 'Phone',
    emailLabel: 'Email',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    sendMessage: 'Send Message',
    yourName: 'Your Name',
    yourEmail: 'Your Email',
    yourMessage: 'Your Message',
    messageSent: 'Message sent successfully!',
    
    // Footer
    rightsReserved: 'All rights reserved',
    madeWith: 'Made with',
    by: 'by',
  },
  ar: {
    // Navigation
    home: 'الرئيسية',
    about: 'عني',
    skills: 'المهارات',
    projects: 'المشاريع',
    github: 'جيت هاب',
    experience: 'الخبرة',
    education: 'التعليم',
    certifications: 'الشهادات',
    contact: 'تواصل',
    
    // Hero Section
    name: 'عبدالولي سمير علي معياد',
    title: 'مطور فلاتر | خريج تقنية معلومات',
    tagline: 'بناء حلول موبايل ذكية باستخدام فلاتر والذكاء الاصطناعي والسحابة',
    viewProjects: 'عرض المشاريع',
    downloadCV: 'تحميل السيرة الذاتية',
    contactMe: 'تواصل معي',
    
    // About Section
    aboutTitle: 'نبذة عني',
    aboutDescription: 'مطور فلاتر وخريج تقنية معلومات متخصص في بناء تطبيقات موبايل عالية الأداء. خبرة قوية في إدارة الحالة باستخدام GetX، معماريات متعددة الأدوار، تكامل الباك إند، النشر السحابي، وتصميم نظام UML. شغوف بإنشاء حلول رقمية قابلة للتوسع وسهلة الاستخدام باستخدام التقنيات الحديثة.',
    
    // Skills Section
    skillsTitle: 'المهارات والخبرات',
    mobileDev: 'تطوير الموبايل',
    stateManagement: 'إدارة الحالة',
    backendDev: 'تطوير الباك إند',
    devOpsCloud: 'DevOps والسحابة',
    tools: 'الأدوات',
    languages: 'اللغات',
    arabicNative: 'العربية (اللغة الأم)',
    englishC2: 'الإنجليزية (C2)',
    
    // Projects Section
    projectsTitle: 'المشاريع المميزة',
    project1Title: 'FlyMarket – تطبيق توصيل سوبرماركت ذكي',
    project1Description: 'منصة توصيل سوبرماركت ذكية تدعم أدوار متعددة بما في ذلك العميل والسائق والمتجر والمدير.',
    project1Features: 'معمارية متعددة الأدوار، تتبع الطلبات في الوقت الفعلي، إدارة المخزون، نشر سحابي آمن، بنية تحتية قابلة للتوسع، بيئة جاهزة للإنتاج',
    project2Title: 'تطبيق اختبارات ذكية بالذكاء الاصطناعي',
    project2Description: 'منصة اختبارات مدعومة بالذكاء الاصطناعي تولد الأسئلة تلقائياً وتوفر تجربة تعليمية جذابة.',
    project2Features: 'أسئلة مولدة بالذكاء الاصطناعي، نظام مصادقة، مزامنة في الوقت الفعلي، تجربة مستخدم تفاعلية، سير عمل اختبار ذكي',
    viewSource: 'عرض الكود المصدري',
    viewDetails: 'عرض التفاصيل',
    features: 'المميزات',
    technologies: 'التقنيات',
    
    // GitHub Section
    githubTitle: 'ملف جيت هاب',
    githubProfile: 'زيارة الملف الشخصي',
    totalProjects: 'إجمالي المشاريع',
    openSource: 'مساهمات مفتوحة المصدر',
    techStack: 'مجموعة التقنيات',
    
    // Experience Section
    experienceTitle: 'الخبرة المهنية',
    flutterDev: 'مطور فلاتر (مستقل)',
    location: 'صنعاء، اليمن',
    period: '2024 – الحاضر',
    responsibilities: 'المسؤوليات',
    resp1: 'تطوير تطبيقات فلاتر',
    resp2: 'تطوير الباك إند باستخدام PHP و MySQL و Laravel و .NET',
    resp3: 'تكامل REST API',
    resp4: 'تطوير الأنظمة في الوقت الفعلي',
    resp5: 'نشر وإدارة الخوادم',
    resp6: 'تصميم معمارية UML',
    resp7: 'إدارة سير عمل Git و GitHub',
    
    // Education Section
    educationTitle: 'التعليم',
    bachelorIT: 'بكالوريوس تقنية المعلومات',
    advancedDiploma: 'دبلوم متقدم في اللغة الإنجليزية',
    
    // Certifications Section
    certificationsTitle: 'الشهادات',
    cert1: 'مقدمة في الذكاء الاصطناعي – جامعة هلسنكي و Minnalearn',
    cert2: 'أساسيات التسويق الرقمي – جوجل',
    cert3: 'تصميم UX/UI – إدراك',
    
    // Technology Stack Section
    techStackTitle: 'مجموعة التقنيات',
    
    // Contact Section
    contactTitle: 'تواصل معي',
    contactDescription: 'لا تتردد في التواصل للتعاون أو مجرد دردشة ودية.',
    locationLabel: 'الموقع',
    phoneLabel: 'الهاتف',
    emailLabel: 'البريد الإلكتروني',
    linkedinLabel: 'لينكد إن',
    githubLabel: 'جيت هاب',
    sendMessage: 'إرسال رسالة',
    yourName: 'اسمك',
    yourEmail: 'بريدك الإلكتروني',
    yourMessage: 'رسالتك',
    messageSent: 'تم إرسال الرسالة بنجاح!',
    
    // Footer
    rightsReserved: 'جميع الحقوق محفوظة',
    madeWith: 'صنع بـ',
    by: 'بواسطة',
  }
};

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('portfolio-language');
    return (saved as Language) || 'en';
  });

  useEffect(() => {
    localStorage.setItem('portfolio-language', language);
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
