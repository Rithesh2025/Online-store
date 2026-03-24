function toggleDetail(id) {
    const detail = document.getElementById(id);
    const parentLi = detail.parentElement;
    parentLi.classList.toggle('active');

    if (id === 'order-info' && parentLi.classList.contains('active')) {
        loadOrders();
    }
}
function loadOrders() {
    const container = document.getElementById('order-list-container');
    const orders = JSON.parse(localStorage.getItem('myOrders')) || [];

    if (orders.length === 0) {
        container.innerHTML = '<p style="color: #999; font-style: italic;">No recent orders found.</p>';
        return;
    }
    container.innerHTML = orders.map(order => `
        <div class="order-card">
            <strong>Order #${order.id}</strong><br>
            <span>Date: ${order.date}</span><br>
            <span>Total: ₹${order.total}</span>
        </div>
    `).join('');
}
loadOrders();