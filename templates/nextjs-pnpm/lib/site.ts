import type { MetadataRoute } from 'next'
import { parseEnv } from './env'

// Every page a search engine should find. A new public page adds its path here;
// account, admin and other private pages never do.
export const publicPaths = ['/']

export const siteUrl = () => new URL(parseEnv(process.env).SITE_URL)

// Without its real public address a build asks not to be indexed, so a local or
// preview copy never competes with the live site.
export const isPublicSite = (site: URL) => site.protocol === 'https:'

export const buildSitemap = (site: URL): MetadataRoute.Sitemap =>
  publicPaths.map((path) => ({ url: new URL(path, site).href }))

export const buildRobots = (site: URL): MetadataRoute.Robots =>
  isPublicSite(site)
    ? { rules: { userAgent: '*', allow: '/' }, sitemap: new URL('/sitemap.xml', site).href }
    : { rules: { userAgent: '*', disallow: '/' } }
