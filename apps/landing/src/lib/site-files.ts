import type { PageInfo } from './pages';

export const SITE_URL = 'https://fluxby.app';

const escapeHtml = (text: string) =>
  text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function renderSitemap(pages: PageInfo[]): string {
  const urls = pages.map(
    ({ path }) => `  <url><loc>${SITE_URL}${path}</loc></url>`
  );
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls,
    '</urlset>',
    '',
  ].join('\n');
}

export function renderRobots(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`;
}

/** See https://llmstxt.org for the format. */
export function renderLlmsTxt(pages: PageInfo[]): string {
  const links = (filter: (path: string) => boolean) =>
    pages
      .filter(({ path }) => filter(path))
      .map(
        ({ path, title, description }) =>
          `- [${title.replace(/ \/ [^/]*$/, '')}](${SITE_URL}${path}): ${description}`
      )
      .join('\n');
  const isHelp = (path: string) => /^\/help(\/|$)/.test(path);
  const isDocs = (path: string) => /^\/docs(\/|$)/.test(path);

  return `# Fluxby

> Fluxby is a free, open-source personal finance app. It imports CSV exports from your bank and shows spending, budgets, subscriptions and forecasts. It is local-first: the financial database is stored encrypted on the user's own device, without an account or server.

- The web app runs at ${SITE_URL}/app/ and works offline. Desktop apps for macOS, Windows and Linux are on GitHub.
- The interface is available in Dutch and English.
- The REST API is an optional server for developers. They run it on their own computer; there is no hosted API.
- The pages below need JavaScript. The OpenAPI specification and the README are plain files.

## Machine-readable

- [OpenAPI specification](${SITE_URL}/openapi.json): Every endpoint of the local REST API with parameters and responses
- [README](https://raw.githubusercontent.com/houke/fluxby/main/README.md): Features, setup and architecture of the project

## Help center

${links(isHelp)}

## Developer documentation

${links(isDocs)}

## Optional

${links((path) => path !== '/' && !isHelp(path) && !isDocs(path))}
- [Source code](https://github.com/houke/fluxby): Repository and releases
`;
}

/** Gives a page its own title and description in a copy of index.html. */
export function renderPageHtml(indexHtml: string, page: PageInfo): string {
  const title = escapeHtml(page.title);
  const description = escapeHtml(page.description);
  const replaceOnce = (html: string, pattern: RegExp, value: string) => {
    if (!pattern.test(html))
      throw new Error(`Missing ${pattern} in index.html`);
    return html.replace(pattern, () => value);
  };

  let html = replaceOnce(
    indexHtml,
    /<title>[^<]*<\/title>/,
    `<title>${title}</title>\n    <link rel="canonical" href="${SITE_URL}${page.path}" />`
  );
  html = replaceOnce(
    html,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${description}" />`
  );
  return replaceOnce(
    html,
    /<div id="root"><\/div>/,
    `<div id="root"></div>\n    <noscript><h1>${title}</h1><p>${description}</p></noscript>`
  );
}
