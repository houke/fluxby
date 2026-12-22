import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { en, nl } from '../../apps/landing/src/lib/i18n';
import { getPages } from '../../apps/landing/src/lib/pages';
import {
  renderLlmsTxt,
  renderPageHtml,
  renderRobots,
  renderSitemap,
  SITE_URL,
} from '../../apps/landing/src/lib/site-files';

/** Reads the public paths from the router, including nested routes. */
function routePaths(): string[] {
  const source = readFileSync('apps/landing/src/App.tsx', 'utf8');
  const paths: string[] = [];
  let parent = '';
  for (const [, path] of source.matchAll(/<Route\s+path='([^']+)'/g)) {
    if (path === '*') continue;
    if (path.startsWith('/')) {
      parent = path;
      paths.push(path);
    } else {
      paths.push(`${parent}/${path}`);
    }
  }
  return paths;
}

describe('website files for search engines and AI tools', () => {
  const pages = getPages(en);

  it('lists exactly the pages of the router', () => {
    expect(pages.map((page) => page.path).sort()).toEqual(routePaths().sort());
  });

  it.each([
    ['English', en],
    ['Dutch', nl],
  ])('gives every page its own title and a description in %s', (_name, t) => {
    const translated = getPages(t);
    for (const page of translated) {
      expect(page.title, page.path).not.toContain('undefined');
      expect(page.description?.length, page.path).toBeGreaterThan(10);
    }
    expect(new Set(translated.map((page) => page.title)).size).toBe(
      translated.length
    );
  });

  it('puts every page in the sitemap and points robots.txt to it', () => {
    const locations = [
      ...renderSitemap(pages).matchAll(/<loc>([^<]+)<\/loc>/g),
    ].map(([, url]) => url);
    expect(locations).toEqual(pages.map((page) => `${SITE_URL}${page.path}`));
    expect(renderRobots()).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
  });

  it('links every page except the front page in llms.txt', () => {
    const text = renderLlmsTxt(pages);
    expect(text).toMatch(/^# Fluxby\n\n> /);
    for (const page of pages.filter(({ path }) => path !== '/')) {
      expect(text).toContain(`](${SITE_URL}${page.path}): `);
    }
  });

  it('gives a page its own head without touching the CSP', () => {
    const index = readFileSync('apps/landing/index.html', 'utf8');
    const html = renderPageHtml(index, {
      path: '/docs/test',
      title: 'Costs & "$&" <b>',
      description: 'A "quoted" text',
    });
    expect(html).toContain('<title>Costs &amp; &quot;$&amp;&quot; &lt;b&gt;');
    expect(html).toContain('content="A &quot;quoted&quot; text"');
    expect(html).toContain(
      `<link rel="canonical" href="${SITE_URL}/docs/test" />`
    );
    expect(html.match(/script-src[^;]+/)?.[0]).toBe(
      index.match(/script-src[^;]+/)?.[0]
    );
    expect(() => renderPageHtml('<html></html>', pages[0])).toThrow('Missing');
  });
});
