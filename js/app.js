import { clean, decrypt, encrypt, invalidCharacters } from './cipher.js'
import { showToast } from './toast.js'

const form = document.getElementById('cipher-form')
const input = document.getElementById('input-text')
const error = document.getElementById('input-error')
const errorText = document.getElementById('input-error-text')
const output = document.getElementById('output-text')
const copy = document.getElementById('copy')
const actions = { encrypt, decrypt }

const validate = () => {
  const found = invalidCharacters(input.value)
  input.classList.toggle('is-invalid', found.length > 0)
  input.setAttribute('aria-invalid', String(found.length > 0))
  error.hidden = found.length === 0
  errorText.textContent = found.length ? `No se pueden usar: ${found.join(' ')}` : ''
  return found.length === 0
}

const render = (parts) => {
  output.replaceChildren(
    ...parts.map(({ text, changed }) => {
      if (!changed) return text
      const mark = document.createElement('mark')
      mark.textContent = text
      return mark
    })
  )
  copy.disabled = false
}

input.addEventListener('input', validate)

document.getElementById('clean').addEventListener('click', () => {
  input.value = clean(input.value)
  validate()
  input.focus()
})

form.addEventListener('submit', (event) => {
  event.preventDefault()
  if (!validate() || !input.value.trim()) {
    input.focus()
    return
  }
  render(actions[event.submitter?.value ?? 'encrypt'](input.value))
})

copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(output.textContent)
    showToast('Resultado copiado')
  } catch {
    getSelection().selectAllChildren(output)
    showToast('Selecciona Copiar en tu navegador para terminar')
  }
})
