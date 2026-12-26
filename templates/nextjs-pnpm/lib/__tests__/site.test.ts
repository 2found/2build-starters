import { expect, test } from 'vitest'
import { parseEnv } from '@/lib/env'
import { buildRobots, buildSitemap } from '@/lib/site'

test('a public https address is indexable and lists its pages', () => {
  const site = new URL('https://shop.test')
  expect(buildRobots(site)).toEqual({ rules: { userAgent: '*', allow: '/' }, sitemap: 'https://shop.test/sitemap.xml' })
  expect(buildSitemap(site)).toContainEqual({ url: 'https://shop.test/' })
})

test('a build without its public address asks not to be indexed', () => {
  expect(buildRobots(new URL(parseEnv({}).SITE_URL))).toEqual({ rules: { userAgent: '*', disallow: '/' } })
  expect(() => parseEnv({ SITE_URL: 'shop.test' })).toThrow()
})
