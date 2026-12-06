// Field rules for the editor. Each check returns an error message, or '' when
// the value is fine. Empty values are always fine: every field is optional.

// Phone numbers may only contain digits and the usual separators.
export const cleanPhone = (v) => v.replace(/[^\d+\-().\s]/g, '')

export function phoneError(v) {
  if (!v.trim()) return ''
  if (/[^\d+\-().\s]/.test(v)) return 'Use digits only, plus + - ( ) and spaces.'
  if (/\+/.test(v.trim().slice(1))) return 'Put + only at the start of the number.'
  const digits = v.replace(/\D/g, '').length
  if (digits < 7) return 'Phone number is too short.'
  if (digits > 15) return 'Phone number is too long.'
  return ''
}

export function emailError(v) {
  if (!v.trim()) return ''
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Enter an email like name@example.com.'
}

export function urlError(v) {
  if (!v.trim()) return ''
  if (!/^https?:\/\//i.test(v.trim())) return 'Start the link with https://'
  try {
    const { hostname } = new URL(v.trim())
    return hostname.includes('.') ? '' : 'Enter a full link like https://example.com'
  } catch {
    return 'Enter a full link like https://example.com'
  }
}
