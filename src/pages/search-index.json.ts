import type { APIRoute } from 'astro';
import { buildSearchIndex } from '../domain/search';
import { withBase } from '../domain/url';
import { loadValidatedCorpus } from '../lib/content-loader';

export const GET: APIRoute = () => {
  const corpus = loadValidatedCorpus();
  const base = import.meta.env.BASE_URL;
  const entries = buildSearchIndex(corpus).map((entry) => ({
    ...entry,
    urlPath: withBase(entry.urlPath, base),
  }));

  return new Response(JSON.stringify(entries), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
