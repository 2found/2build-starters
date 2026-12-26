import { buildRobots, siteUrl } from '@/lib/site'

export default function robots() {
  return buildRobots(siteUrl())
}
