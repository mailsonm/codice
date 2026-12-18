import { describe, expect, it } from 'vitest';
import { assertSafePlainText, isSafeHttpsUrl } from '../src/domain/sanitize.js';

describe('SEAM-07: plain-text sanitization and HTTPS URL validation', () => {
  it('accepts PT-BR, Hebrew with niqqud, and polytonic Greek plain text', () => {
    const ptBr = 'Leitura direta: "injustos" e tradução fiel (1 Coríntios 6:9).';
    const hebrew = 'וְאָהַבְתָּ לְרֵעֲךָ כָּמוֹךָ — שְׁאוֹל';
    const greek = 'οὔτε μαλακοὶ οὔτε ἀρσενοκοῖται';

    expect(assertSafePlainText(ptBr, 'directTranslation')).toBe(ptBr);
    expect(assertSafePlainText(hebrew, 'originalText')).toBe(hebrew);
    expect(assertSafePlainText(greek, 'originalScript')).toBe(greek);
  });

  it('rejects HTML tags, script tags, inline handlers, and dangerous URI schemes', () => {
    expect(() => assertSafePlainText('<script>alert(1)</script>', 'summary')).toThrow(/summary/);
    expect(() => assertSafePlainText('Texto com <b>negrito</b>', 'title')).toThrow(/title/);
    expect(() => assertSafePlainText('Texto <script src="x">', 'note')).toThrow(/note/);
    expect(() => assertSafePlainText('img onload=alert(1)', 'note')).toThrow(/note/);
    expect(() => assertSafePlainText('onclick = "hack()"', 'note')).toThrow(/note/);
    expect(() => assertSafePlainText('javascript:alert(1)', 'url')).toThrow(/url/);
    expect(() => assertSafePlainText('data:text/html,<script>', 'url')).toThrow(/url/);
  });

  it('accepts only valid HTTPS URLs in isSafeHttpsUrl', () => {
    expect(isSafeHttpsUrl('https://github.com/mailsonm/codice')).toBe(true);
    expect(isSafeHttpsUrl('https://forms.gle/example123')).toBe(true);

    expect(isSafeHttpsUrl('http://example.com')).toBe(false);
    expect(isSafeHttpsUrl('javascript:alert(1)')).toBe(false);
    expect(isSafeHttpsUrl('data:text/plain,hello')).toBe(false);
    expect(isSafeHttpsUrl('/relative/path')).toBe(false);
    expect(isSafeHttpsUrl('not a url')).toBe(false);
  });
});
