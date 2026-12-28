export const rules = { a: 'ai', e: 'enter', i: 'imes', o: 'ober', u: 'ufat' }

const vowels = Object.fromEntries(Object.entries(rules).map(([vowel, code]) => [code, vowel]))
const invalid = /[^a-zñ\s]/gu

const split = (text, pattern, map) =>
  text
    .split(pattern)
    .filter(Boolean)
    .map((part) => ({ text: map[part] ?? part, changed: part in map }))

export const encrypt = (text) => split(text, /([aeiou])/, rules)

export const decrypt = (text) => split(text, /(ai|enter|imes|ober|ufat)/, vowels)

export const invalidCharacters = (text) => [...new Set(text.normalize('NFC').match(invalid) ?? [])]

export const clean = (text) =>
  text
    .toLowerCase()
    .replace(/[^ñ]/gu, (character) => character.normalize('NFD').replace(/\p{M}/gu, ''))
    .replace(invalid, '')
