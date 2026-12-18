import { describe, expect, it } from 'vitest'
import { MAX_PHOTO_BYTES } from '@/lib/files/file-rules'
import {
  authorLabel,
  validatePublicationMessage,
  validatePublicationPhoto,
} from './publication-rules'

describe('validatePublicationPhoto', () => {
  it('acepta fotos válidas y rechaza video / exceso', () => {
    expect(validatePublicationPhoto({ name: 'a.png', type: 'image/png', size: 10 })).toBeNull()
    expect(validatePublicationPhoto({ name: 'v.mp4', type: 'video/mp4', size: 10 })).toContain(
      'solo se permiten fotos',
    )
    expect(
      validatePublicationPhoto({ name: 'g.png', type: 'image/png', size: MAX_PHOTO_BYTES + 1 }),
    ).toContain('10 MB')
  })
})

describe('validatePublicationMessage', () => {
  it('exige texto no vacío de hasta 1000', () => {
    expect(validatePublicationMessage('  hola  ')).toBeNull()
    expect(validatePublicationMessage('   ')).not.toBeNull()
    expect(validatePublicationMessage('a'.repeat(1001))).not.toBeNull()
  })
})

describe('authorLabel', () => {
  it('usa displayName o email', () => {
    expect(authorLabel({ displayName: 'Ana', email: 'a@x.com' })).toBe('Ana')
    expect(authorLabel({ displayName: null, email: 'a@x.com' })).toBe('a@x.com')
    expect(authorLabel(null)).toBe('Alguien')
  })
})
