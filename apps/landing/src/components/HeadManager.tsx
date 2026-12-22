import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { getPages } from '../lib/pages';
import { SITE_URL } from '../lib/site-files';

interface HeadManagerProps {
  title?: string;
  description?: string;
}

export function HeadManager({ title, description }: HeadManagerProps) {
  const location = useLocation();
  const { t } = useLanguage();

  useEffect(() => {
    // Get current page data
    const path = location.pathname.replace(/\/+$/, '') || '/';
    const currentPage = getPages(t).find((page) => page.path === path);
    const defaultData = t.metadata.default;

    // Set title
    const finalTitle = title || currentPage?.title || defaultData.title;
    document.title = finalTitle;

    // Set description
    const finalDescription =
      description || currentPage?.description || defaultData.description;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', finalDescription);
    }

    // Set Open Graph tags for better social sharing
    const setMetaTag = (property: string, content: string) => {
      let meta = document.querySelector(`meta[property="${property}"]`);
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('property', property);
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', content);
    };

    setMetaTag('og:title', finalTitle);
    setMetaTag('og:description', finalDescription);
    setMetaTag('og:url', window.location.href);
    setMetaTag('og:type', 'website');

    // The HTML file of the first page has a canonical link; keep it correct
    // while navigating, and leave it out on unknown pages.
    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]'
    );
    if (!currentPage) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.rel = 'canonical';
        document.head.appendChild(canonical);
      }
      canonical.href = `${SITE_URL}${currentPage.path}`;
    }
  }, [title, description, location.pathname, t]);

  return null;
}
