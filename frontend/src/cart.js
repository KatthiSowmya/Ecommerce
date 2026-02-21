const KEY = 'myntra_cart'

export function getCart() {
  const raw = localStorage.getItem(KEY)
  return raw ? JSON.parse(raw) : []
}

export function addToCart(productId, quantity = 1) {
  const cart = getCart()
  const item = cart.find((c) => c.product_id === productId)
  if (item) item.quantity += quantity
  else cart.push({ product_id: productId, quantity })
  localStorage.setItem(KEY, JSON.stringify(cart))
}

export function removeFromCart(productId) {
  const cart = getCart().filter((c) => c.product_id !== productId)
  localStorage.setItem(KEY, JSON.stringify(cart))
}

export function clearCart() {
  localStorage.removeItem(KEY)
}
