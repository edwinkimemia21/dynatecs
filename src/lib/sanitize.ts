/**
 * Minimal HTML sanitizer for rich-text content saved via RichTextEditor.
 * Admin is trusted, but we still strip scripts and event handlers to prevent stored XSS
 * if an account is compromised or content is pasted from untrusted sources.
 * For production, consider using `isomorphic-dompurify` or `sanitize-html`.
 */
export function sanitizeHtml(dirty: string): string {
  if (!dirty) return "";

  let clean = dirty;

  // Remove script/style tags and their content
  clean = clean.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, "");
  clean = clean.replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, "");

  // Remove event handler attributes like onclick, onerror, etc.
  clean = clean.replace(/\s*on\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "");

  // Remove javascript: URLs in href/src
  clean = clean.replace(/\s*(href|src)\s*=\s*["']\s*javascript:[^"']*["']/gi, ' $1="#"');

  // Remove iframe, object, embed, form, meta, link, base
  clean = clean.replace(/<\/?(iframe|object|embed|form|meta|link|base|frame|frameset)\b[^>]*>/gi, "");

  // Allow only a safe subset of tags - strip others but keep content
  // This is a lightweight allowlist; for stricter control, use a library
  const allowed = [
    "p",
    "br",
    "strong",
    "b",
    "em",
    "i",
    "u",
    "s",
    "strike",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
    "ul",
    "ol",
    "li",
    "blockquote",
    "a",
    "code",
    "pre",
    "span",
    "div",
    "hr",
  ];

  // Strip disallowed tags but keep inner text
  clean = clean.replace(/<\/?([a-z][a-z0-9]*)\b[^>]*>/gi, (match, tag: string) => {
    if (allowed.includes(tag.toLowerCase())) return match;
    return "";
  });

  return clean;
}
