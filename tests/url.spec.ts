import { describe, expect, it } from 'vitest';
import {
  buildOpenGraphMeta,
  getDossierPath,
  getGlossaryPath,
  getPassagePath,
  withBase,
} from '../src/domain/url';

describe('SEAM-06: url & Open Graph domain', () => {
  describe('withBase', () => {
    it('prepends subpath base cleanly', () => {
      expect(withBase('/passagens/1co-6-9/', '/codice/')).toBe(
        '/codice/passagens/1co-6-9/',
      );
      expect(withBase('passagens/1co-6-9/', '/codice')).toBe(
        '/codice/passagens/1co-6-9/',
      );
    });

    it('keeps root base cleanly without double slashes', () => {
      expect(withBase('/passagens/1co-6-9/', '/')).toBe(
        '/passagens/1co-6-9/',
      );
      expect(withBase('/', '/')).toBe('/');
      expect(withBase('/', '/codice/')).toBe('/codice/');
    });
  });

  describe('route path helpers', () => {
    it('builds passage, dossier, and glossary paths with optional base', () => {
      expect(getPassagePath('1CO/6/9', '/codice/')).toBe(
        '/codice/passagens/1co-6-9/',
      );
      expect(getPassagePath('1co-6-9', '/')).toBe('/passagens/1co-6-9/');
      expect(getDossierPath('genero-e-papel-da-mulher', '/codice/')).toBe(
        '/codice/dossies/genero-e-papel-da-mulher/',
      );
      expect(getGlossaryPath('sheol', '/')).toBe('/dicionario/sheol/');
    });
  });

  describe('buildOpenGraphMeta', () => {
    it('generates consistent absolute canonical and OG URLs', () => {
      const meta = buildOpenGraphMeta({
        title: '1 Coríntios 6:9 — Códice',
        description: 'Estudo filológico de 1 Coríntios 6:9.',
        path: '/passagens/1co-6-9/',
        siteUrl: 'https://example.github.io',
        basePath: '/codice/',
        type: 'article',
      });

      expect(meta).toEqual({
        title: '1 Coríntios 6:9 — Códice',
        description: 'Estudo filológico de 1 Coríntios 6:9.',
        canonicalUrl: 'https://example.github.io/codice/passagens/1co-6-9/',
        ogTitle: '1 Coríntios 6:9 — Códice',
        ogDescription: 'Estudo filológico de 1 Coríntios 6:9.',
        ogType: 'article',
        ogUrl: 'https://example.github.io/codice/passagens/1co-6-9/',
      });
    });

    it('defaults type to website and basePath to /', () => {
      const meta = buildOpenGraphMeta({
        title: 'Códice',
        description: 'Bíblia direto dos originais.',
        path: '/',
        siteUrl: 'https://codice.org/',
      });

      expect(meta.ogType).toBe('website');
      expect(meta.canonicalUrl).toBe('https://codice.org/');
      expect(meta.ogUrl).toBe('https://codice.org/');
    });
  });
});
