const user = JSON.parse(localStorage.getItem('user'));
if (!user || user.role !== 'admin') {
    alert('Access denied. Admins only.');
    window.location.href = 'index.html';
}

router.delete('/:id', verifyToken, isAdmin, productController.deleteProduct);

const formDtaa = new FormData();
formData.append('name', nameInput.value);
formData.append('price', descriptionInput.value);
formData.append('image', ImageInput.files[0]); //The file from <input type="file">

await api.request('/products', 'POST', formData);

async function updateStatus(orderId, newStatus) {
    await api.request(`/orders/${orderId}/status`, 'PUT', { status: newStatus });
    alert('Order status updated successfully');
}

const users = await api.request('/users', 'GET');
//Render user table