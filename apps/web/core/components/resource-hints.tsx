'use client';

import { useEffect } from 'react';

export function ResourceHints() {
  useEffect(() => {
    // Add preconnect and dns-prefetch links for external resources
    // These help reduce connection time for external API calls and image loading
    const hints = [
      { rel: 'preconnect', href: 'https://pokeapi.co', crossOrigin: true },
      { rel: 'dns-prefetch', href: 'https://pokeapi.co' },
      { rel: 'preconnect', href: 'https://raw.githubusercontent.com', crossOrigin: true },
      { rel: 'dns-prefetch', href: 'https://raw.githubusercontent.com' },
    ];

    hints.forEach(({ rel, href, crossOrigin }) => {
      // Check if link already exists to avoid duplicates
      const existingLink = document.querySelector(`link[rel="${rel}"][href="${href}"]`);
      if (existingLink) return;

      const link = document.createElement('link');
      link.rel = rel;
      link.href = href;
      if (crossOrigin) {
        link.crossOrigin = 'anonymous';
      }
      document.head.appendChild(link);
    });
  }, []);

  return null;
}

