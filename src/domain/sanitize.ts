const HTML_TAG_PATTERN = /<\/?[a-zA-Z][^>]*>|<!--|<script\b/i;
const INLINE_HANDLER_PATTERN = /\bon[a-z]+\s*=/i;
const DANGEROUS_URI_PATTERN = /\b(?:javascript|data|vbscript)\s*:/i;

/**
 * Ensures editorial text is plain text free of HTML tags, inline event handlers,
 * and dangerous URI schemes such as javascript: or data:.
 */
export function assertSafePlainText(value: string, field: string): string {
  if (
    HTML_TAG_PATTERN.test(value) ||
    INLINE_HANDLER_PATTERN.test(value) ||
    DANGEROUS_URI_PATTERN.test(value)
  ) {
    throw new Error(
      `Unsafe markup or script pattern detected in plain-text field "${field}".`,
    );
  }
  return value;
}

/**
 * Validates that an external URL uses strictly the HTTPS protocol.
 */
export function isSafeHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' && parsed.hostname.length > 0;
  } catch {
    return false;
  }
}
