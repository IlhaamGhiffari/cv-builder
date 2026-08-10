import { describe, it, expect } from 'vitest'
import { parseCV, loadCV, saveCV, sampleCV } from './cv.js'

describe('parseCV', () => {
  it('accepts a valid sample CV', () => {
    const cv = parseCV(JSON.stringify(sampleCV()))
    expect(cv).not.toBeNull()
    expect(cv.heading.name).toBe('Alex Morgan')
  })

  it('rejects invalid JSON', () => {
    expect(parseCV('{not json')).toBeNull()
  })

  it('rejects wrong shape', () => {
    expect(parseCV(JSON.stringify({ hello: 1 }))).toBeNull()
    expect(parseCV(JSON.stringify({ heading: { name: 1 }, about: { enabled: true } }))).toBeNull()
    expect(parseCV(JSON.stringify({ heading: { name: 'X' }, about: { enabled: true }, work: { enabled: true, entries: [42] } }))).toBeNull()
  })

  it('rejects heading with a non-string email', () => {
    expect(parseCV(JSON.stringify({ ...sampleCV(), heading: { ...sampleCV().heading, email: {} } }))).toBeNull()
  })
})

describe('loadCV / saveCV', () => {
  it('returns the sample when storage is empty', () => {
    const empty = { getItem: () => null, setItem: () => {} }
    expect(loadCV(empty).heading.name).toBe('Alex Morgan')
  })

  it('returns the sample when storage holds corrupt data', () => {
    const corruptJson = { getItem: () => 'not json', setItem: () => {} }
    const corruptShape = { getItem: () => JSON.stringify({ nope: 1 }), setItem: () => {} }
    expect(loadCV(corruptJson).heading.name).toBe('Alex Morgan')
    expect(loadCV(corruptShape).heading.name).toBe('Alex Morgan')
  })

  it('round-trips saved data', () => {
    const store = { v: null, getItem: () => store.v, setItem: (_k, val) => { store.v = val } }
    const cv = sampleCV()
    cv.heading.name = 'Changed Name'
    saveCV(cv, store)
    expect(loadCV(store).heading.name).toBe('Changed Name')
  })
})
