import { splitLinks } from '../lib/links.mjs';

/** Plain text with its URLs tappable. Opens in a new tab (or the app, on a phone). */
export default function LinkedText({ text }) {
  return splitLinks(text).map((p, i) => (typeof p === 'string' ? p : (
    <a
      key={i}
      href={p.href}
      target="_blank"
      rel="noreferrer"
      style={{ color: '#0B4FB3', textDecoration: 'underline', overflowWrap: 'anywhere' }}
    >{p.text}</a>
  )));
}
