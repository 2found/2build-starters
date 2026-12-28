import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sample screen',
  description: 'A list and a record panel to copy from',
  robots: { index: false },
}

export { default } from '@/modules/sample'
