async function deleteProduct(pid) {
  const confirmar = confirm(
    '¿Estás seguro de que deseas eliminar este producto?'
  )

  if (confirmar) {
    try {
      const response = await fetch(`/api/products/${pid}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        alert('Producto eliminado con éxito')
        location.reload()
      } else {
        const errorData = await response.json()
        alert('Error: ' + (errorData.message || 'No se pudo eliminar'))
      }
    } catch (error) {
      console.error('Error en la petición:', error)
      alert('Ocurrió un error al intentar borrar el producto')
    }
  }
}

function editProduct(
  id,
  nombre,
  descripcion,
  precio,
  codigo,
  stock,
  categoria
) {
  document.querySelector('input[name="nombre"]').value = nombre
  document.querySelector('input[name="descripcion"]').value = descripcion
  document.querySelector('input[name="precio"]').value = precio
  document.querySelector('input[name="codigo"]').value = codigo
  document.querySelector('input[name="stock"]').value = stock
  document.querySelector('input[name="categoria"]').value = categoria

  const form = document.querySelector('#product-form')
  form.onsubmit = async (e) => {
    e.preventDefault()
    await sendUpdate(id)
  }

  const btn = form.querySelector('button')
  btn.innerText = 'Actualizar Producto'
  btn.style.background = '#3b82f6'
}

async function sendUpdate(id) {
  const formData = new FormData(document.querySelector('#product-form'))
  const data = Object.fromEntries(formData.entries())

  const response = await fetch(`/api/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  })

  if (response.ok) {
    alert('¡Producto actualizado!')
    location.reload()
  } else {
    alert('Error al actualizar')
  }
}
