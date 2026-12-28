import assert from 'node:assert/strict'
import test from 'node:test'
import { clean, decrypt, encrypt, invalidCharacters } from '../js/cipher.js'

const join = (parts) => parts.map((part) => part.text).join('')

test('encripta el ejemplo del reto', () => {
  assert.equal(join(encrypt('gato')), 'gaitober')
})

test('desencriptar recupera el texto original', () => {
  for (const text of ['gato', 'aeiou', 'murcielago enter imes', 'el niño\nlee', 'xyz']) {
    assert.equal(join(decrypt(join(encrypt(text)))), text)
  }
})

test('marca solo las vocales que cambian', () => {
  assert.deepEqual(encrypt('sol'), [
    { text: 's', changed: false },
    { text: 'ober', changed: true },
    { text: 'l', changed: false },
  ])
})

test('detecta y corrige caracteres no permitidos', () => {
  assert.deepEqual(invalidCharacters('Canción 1'), ['C', 'ó', '1'])
  assert.deepEqual(invalidCharacters('niño feliz'), [])
  assert.equal(clean('¡Canción Niño 1!'), 'cancion niño ')
})
