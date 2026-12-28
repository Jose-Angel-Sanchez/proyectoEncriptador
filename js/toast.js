export function showToast(message) {
  const element = document.getElementById('toast')
  element.querySelector('.toast-body').textContent = message
  bootstrap.Toast.getOrCreateInstance(element, { delay: 2500 }).show()
}
