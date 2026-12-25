// Split text into plain strings and { text, href } links, so notes can show
// tappable URLs. Joining every piece's text gives back the original exactly.
const URL_RE = /(?:https?:\/\/|www\.)[^\s<>"]+/gi;

export function splitLinks(text) {
  const s = String(text ?? '');
  const out = [];
  let at = 0;
  for (const m of s.matchAll(URL_RE)) {
    let url = m[0].replace(/[.,;:!?'’”*]+$/, '');
    // "(see https://x.com/a)": the bracket belongs to the sentence, unless the URL opened it.
    while (url.endsWith(')') && url.split(')').length > url.split('(').length) {
      url = url.slice(0, -1).replace(/[.,;:!?'’”*]+$/, '');
    }
    if (!/^(?:https?:\/\/|www\.)[^\s/]*[a-z0-9]/i.test(url)) continue;
    if (m.index > at) out.push(s.slice(at, m.index));
    out.push({ text: url, href: /^www\./i.test(url) ? `https://${url}` : url });
    at = m.index + url.length;
  }
  if (at < s.length) out.push(s.slice(at));
  return out;
}
