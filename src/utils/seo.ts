const SITE_URL = 'https://berviantoleo.my.id';
const SITE_NAME = 'Bervianto Leo Pratama';
export interface SeoMeta {
  title: string;
  description: string;
}
function setMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}
function setCanonical(url: string): void {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', url);
}
export function applySeo(path: string, seo: SeoMeta): void {
  const title = path === '/' ? `${SITE_NAME} | Software Engineer` : `${seo.title} | ${SITE_NAME}`;
  const url = `${SITE_URL}${path === '/' ? '/' : path}`;
  document.title = title;
  setCanonical(url);
  setMeta('name', 'description', seo.description);
  setMeta('property', 'og:title', title);
  setMeta('property', 'og:description', seo.description);
  setMeta('property', 'og:url', url);
  setMeta('name', 'twitter:title', title);
  setMeta('name', 'twitter:description', seo.description);
}
