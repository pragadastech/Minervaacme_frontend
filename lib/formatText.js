/** Collapse sparse CMS line breaks into compact paragraphs. */
export function toParagraphs(text) {
  return String(text || "")
    .replace(/\r\n/g, "\n")
    .trim()
    .split(/\n\s*\n+/)
    .map((block) => block.replace(/\n+/g, " ").replace(/[ \t]+/g, " ").trim())
    .filter(Boolean);
}
