async function addToCart(cartId, productId) {
  try {
    const response = await fetch(`/api/carts/${cartId}/product/${productId}`, {
      method: 'POST',
    })

    if (response.ok) {
      alert('¡Producto añadido al carrito!')
    } else {
      const err = await response.json()
      alert('Error: ' + err.error)
    }
  } catch (error) {
    console.error('Error:', error)
    alert('No se pudo añadir el producto')
  }
}
