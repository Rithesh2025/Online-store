function displayCart() {
    
    const wrapper = document.getElementById('cart-wrapper');
    const totalElement = document.getElementById('total-amount');
    
    
    const cartData = localStorage.getItem('myOnlineStoreCart');
    const cart = cartData ? JSON.parse(cartData) : [];

    
    if (!wrapper) {
        console.error("Element #cart-wrapper not found!");
        return;
    }

    
    if (cart.length === 0) {
        wrapper.innerHTML = "<h3 style='text-align:center; padding:20px;'>Your cart is empty</h3>";
        if (totalElement) totalElement.innerText = "0";
        return;
    }

    
    let grandTotal = 0;
    let htmlContent = "";

    cart.forEach((item, index) => {
        const price = parseFloat(item.price) || 0;
        const qty = parseInt(item.quantity) || 1;
        grandTotal += price * qty;

        htmlContent += `
            <div style="display:flex; align-items:center; border-bottom:1px solid #ddd; padding:10px; background:white;">
                <img src="${item.image}" style="width:60px; height:60px; object-fit:cover; margin-right:15px; border-radius:5px;">
                <div style="flex:1;">
                    <h4 style="margin:0;">${item.name}</h4>
                    <p style="margin:0; font-size:14px; color:#666;">₹${price} x ${qty}</p>
                </div>
                <button onclick="removeFromCart(${index})" style="background:#ff4d4d; color:white; border:none; padding:8px 12px; border-radius:5px; font-weight:bold;">
                    Remove
                </button>
            </div>
        `;
    });

    
    wrapper.innerHTML = htmlContent;
    
    if (totalElement) {
        totalElement.innerText = grandTotal.toFixed(2);
    }
}


window.removeFromCart = function(index) {
    let cart = JSON.parse(localStorage.getItem('myOnlineStoreCart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('myOnlineStoreCart', JSON.stringify(cart));
    displayCart();
};


displayCart();
