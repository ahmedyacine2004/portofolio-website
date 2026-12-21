const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const fallbackSiteUrl =
  process.env.NODE_ENV === 'production'
    ? 'https://ahmed-yassine-abbane.is-a.dev'
    : 'http://localhost:3000';

export const siteUrl = new URL(configuredSiteUrl || fallbackSiteUrl);
export const siteName = 'Ahmed Yassine Abbane';
