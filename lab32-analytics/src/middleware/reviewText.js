import sanitizeHtml from 'sanitize-html';

export function sanitizeReview(text) {
  if (typeof text !== 'string' || text.length > 2000) return null;
  // Remove tags and attributes, keeping ordinary text. Encode on output as text.
  const cleaned = sanitizeHtml(text, {
    allowedTags: [],
    allowedAttributes: {},
  }).trim();
  // sanitize-html escapes HTML entities. Decode once to store plain text.
  const plainText = cleaned.replace(/&(amp|lt|gt|quot|#39);/g, (entity) => ({
    '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'",
  })[entity]);
  return plainText && plainText.length <= 500 ? plainText : null;
}
