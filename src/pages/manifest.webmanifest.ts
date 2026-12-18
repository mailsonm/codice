import type { APIRoute } from 'astro';
import { withBase } from '../domain/url';

export const GET: APIRoute = () => {
  const base = import.meta.env.BASE_URL;
  const manifest = {
    name: 'Códice — Bíblia direto do Hebraico, Aramaico e Grego',
    short_name: 'Códice',
    description:
      'Leitura direta de passagens bíblicas críticas com fatos filológicos e transparência acadêmica.',
    start_url: withBase('/', base),
    scope: withBase('/', base),
    display: 'standalone',
    background_color: '#FAF7F2',
    theme_color: '#1F4E79',
    lang: 'pt-BR',
    icons: [
      {
        src: withBase('/icons/icon-192.png', base),
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: withBase('/icons/icon-512.png', base),
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };

  return new Response(JSON.stringify(manifest, null, 2), {
    headers: {
      'Content-Type': 'application/manifest+json; charset=utf-8',
    },
  });
};
