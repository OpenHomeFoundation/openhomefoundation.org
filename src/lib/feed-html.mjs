/**
 * Prepares a post's HTML for the Atom feed. Some feed readers end the article
 * at a `<!--more-->` marker, and some do not resolve root-relative URLs.
 */
export function feedHtml(html, siteUrl) {
  return html
    .replace(/<!--\s*more\s*-->/gi, "")
    .replace(/(\s(?:src|href))=(["'])\/(?!\/)/g, `$1=$2${siteUrl}/`);
}
