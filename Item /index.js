function addToCart(button) {
    
    const id = button.getAttribute('data-id');
    const name = button.getAttribute('data-name');
    const price = button.getAttribute('data-price');
    const unit = button.getAttribute('data-unit');
    
    
    const card = button.closest('.item-card');
    const image = card.querySelector('img').src;

    
    let cart = JSON.parse(localStorage.getItem('myOnlineStoreCart')) || [];

    
    const product = {
        id: id,
        name: name,
        price: parseFloat(price),
        unit: unit,
        image: image,
        quantity: 1
    };

    
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(product);
    }

    
    localStorage.setItem('myOnlineStoreCart', JSON.stringify(cart));

    
    alert(name + " added to cart!");
}
