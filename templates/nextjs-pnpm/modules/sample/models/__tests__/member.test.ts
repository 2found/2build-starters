import { describe, expect, it } from 'vitest'
import { splitFacts } from '../member'

describe('splitFacts', () => {
  it('keeps the display order and treats an empty value as missing', () => {
    expect(splitFacts({ team: 'Platform', role: 'Engineer', phone: '' })).toEqual({
      known: ['role', 'team'],
      missing: ['based', 'started', 'phone'],
    })
  })
})
