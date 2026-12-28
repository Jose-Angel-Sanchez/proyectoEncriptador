const key = 'color-mode'
const root = document.documentElement
const system = matchMedia('(prefers-color-scheme: dark)')

const saved = () => {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

const apply = () => {
  root.dataset.bsTheme = saved() ?? (system.matches ? 'dark' : 'light')
}

apply()
system.addEventListener('change', apply)

document.addEventListener('DOMContentLoaded', () => {
  document.querySelector('[data-toggle-color-mode]').addEventListener('click', () => {
    const next = root.dataset.bsTheme === 'dark' ? 'light' : 'dark'
    try {
      localStorage.setItem(key, next)
    } catch {}
    root.dataset.bsTheme = next
  })
})
