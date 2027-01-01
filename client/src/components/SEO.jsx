import { useEffect } from 'react';
import { SITE } from '../config/site';

export default function SEO({ title, description }) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE.name} (${SITE.shortName})` : `${SITE.name} (${SITE.shortName}) | ${SITE.tagline}`;
    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);

  return null;
}
