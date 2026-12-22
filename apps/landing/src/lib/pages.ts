import type { LandingTranslationKeys } from './i18n';

export interface PageInfo {
  path: string;
  title: string;
  description: string;
}

/**
 * Every public page of the website. The document head, sitemap.xml, llms.txt
 * and the HTML file per page all come from this list; a test compares it with
 * the routes in App.tsx.
 */
export function getPages(t: LandingTranslationKeys): PageInfo[] {
  const { pages, default: home } = t.metadata;
  const { docs, legal, webMcp } = t;
  const help = t.helpCenter;

  const doc = (slug: string, page: { title: string; subtitle: string }) => ({
    path: `/docs/${slug}`,
    title: `${page.title} / Fluxby API`,
    description: page.subtitle,
  });
  const article = (
    slug: string,
    page: { title: string; subtitle?: string; intro?: string }
  ) => ({
    path: `/help/${slug}`,
    title: `${page.title} / Fluxby Help`,
    description: page.subtitle ?? page.intro ?? '',
  });

  return [
    { path: '/', ...home },
    { path: '/features', ...pages.features },
    { path: '/pricing', ...pages.pricing },
    { path: '/updates', ...pages.updates },
    { path: '/about', ...pages.about },
    {
      path: '/privacy',
      title: `${legal.privacyTitle} / Fluxby`,
      description: legal.privacy.introText,
    },
    {
      path: '/terms',
      title: `${legal.termsTitle} / Fluxby`,
      description: legal.terms.experimentalNatureText,
    },
    { path: '/help', ...pages.help },
    article('first-steps', help.firstSteps),
    article('installation', help.installation),
    article('bank-connection', help.bankConnection),
    article('transactions', help.transactions),
    article('bulk-delete', help.bulkDelete),
    article('categories', help.categories),
    article('accounts', help.accounts),
    article('address-book', help.addressBook),
    article('planning', help.planning),
    article('budgeting', help.budgeting),
    article('subscriptions', help.subscriptions),
    article('analytics', help.analytics),
    article('sync', help.sync),
    article('privacy', help.privacy),
    article('ai', help.ai),
    article('webmcp', webMcp.help),
    { path: '/docs', ...pages.docs },
    doc('authentication', docs.authentication),
    doc('architecture', docs.architecture),
    doc('profiles', docs.profiles),
    doc('errors', docs.errors),
    doc('accounts', docs.accounts),
    doc('transactions', docs.transactions),
    doc('categories', docs.categories),
    doc('budgets', docs.budgets),
    doc('subscriptions', docs.subscriptions),
    doc('analytics', docs.analytics),
    doc('addressbook', docs.addressBook),
    doc('import', docs.import),
    doc('data', docs.data),
    doc('openapi', docs.openapi),
    doc('ai', docs.ai),
    doc('webmcp', {
      title: webMcp.docs.title,
      subtitle: webMcp.docs.intro,
    }),
  ];
}
