import { describe, it, expect } from 'vitest'
import { cleanPhone, phoneError, emailError, urlError } from './validate.js'

describe('phone', () => {
  it('strips letters and symbols as you type', () => {
    expect(cleanPhone('0812abc-34x56')).toBe('0812-3456')
    expect(cleanPhone('+62 (21) 555.1234')).toBe('+62 (21) 555.1234')
  })

  it('accepts common formats and empty', () => {
    for (const ok of ['', '(021) 555-1234', '+62 812 3456 7890', '081234567890']) expect(phoneError(ok)).toBe('')
  })

  it('rejects letters, misplaced +, too short or long', () => {
    expect(phoneError('0812-abc-999')).not.toBe('')
    expect(phoneError('0812+3456789')).not.toBe('')
    expect(phoneError('12345')).not.toBe('')
    expect(phoneError('1234567890123456')).not.toBe('')
  })
})

describe('email', () => {
  it('accepts valid and empty', () => {
    expect(emailError('')).toBe('')
    expect(emailError('alex.morgan@email.com')).toBe('')
  })
  it('rejects malformed', () => {
    for (const bad of ['alex', 'alex@', 'alex@mail', 'a b@mail.com', '@mail.com']) expect(emailError(bad)).not.toBe('')
  })
})

describe('url', () => {
  it('accepts http(s) links and empty', () => {
    expect(urlError('')).toBe('')
    expect(urlError('https://github.com/alexmorgan')).toBe('')
  })
  it('rejects missing scheme, javascript: and bare hosts', () => {
    for (const bad of ['github.com/alex', 'javascript:alert(1)', 'https://localhost', 'https://']) expect(urlError(bad)).not.toBe('')
  })
})
