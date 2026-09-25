import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Dot Tech',
    short_name: 'Dot Tech',
    description:
      'Technology infrastructure, cybersecurity, AI, software and smart workplace solutions for modern organizations.',
    start_url: '/',
    display: 'standalone',
    background_color: '#171919',
    theme_color: '#05E8A3',
    icons: [
      {
        src: '/brand/dottech-favicon.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/brand/dottech-favicon.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
