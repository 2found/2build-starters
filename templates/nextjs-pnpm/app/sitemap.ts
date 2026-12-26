import { buildSitemap, siteUrl } from '@/lib/site'

export default function sitemap() {
  return buildSitemap(siteUrl())
}
