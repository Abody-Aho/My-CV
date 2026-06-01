import { useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export function SEO() {
  const { language, t } = useLanguage();

  useEffect(() => {
    // Update document title
    document.title = `${t('name')} - ${t('title')}`;

    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', t('aboutDescription'));

    // Update language
    document.documentElement.setAttribute('lang', language);

    // Update Open Graph tags
    const ogTags = [
      { property: 'og:title', content: `${t('name')} - ${t('title')}` },
      { property: 'og:description', content: t('aboutDescription') },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: language === 'ar' ? 'ar_YE' : 'en_US' },
    ];

    ogTags.forEach(({ property, content }) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    });

    // Update Twitter Card tags
    const twitterTags = [
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: `${t('name')} - ${t('title')}` },
      { name: 'twitter:description', content: t('aboutDescription') },
    ];

    twitterTags.forEach(({ name, content }) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('name', name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    });

    // Add keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute(
      'content',
      'Flutter Developer, Mobile App Development, React, Web Development, Abdalwaly Samer, IT Graduate, Yemen Developer, GetX, Firebase, PHP, MySQL, Laravel, .NET'
    );

    // Add author
    let metaAuthor = document.querySelector('meta[name="author"]');
    if (!metaAuthor) {
      metaAuthor = document.createElement('meta');
      metaAuthor.setAttribute('name', 'author');
      document.head.appendChild(metaAuthor);
    }
    metaAuthor.setAttribute('content', 'Abdalwaly Samer Ali Mayad');

    // Add theme color
    let metaTheme = document.querySelector('meta[name="theme-color"]');
    if (!metaTheme) {
      metaTheme = document.createElement('meta');
      metaTheme.setAttribute('name', 'theme-color');
      document.head.appendChild(metaTheme);
    }
    metaTheme.setAttribute('content', '#f97316');
  }, [language, t]);

  return null;
}
