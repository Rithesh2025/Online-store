function addToCart(button) {
    // 1. Extract data from the button's data attributes
    const id = button.getAttribute('data-id');
    const name = button.getAttribute('data-name');
    const price = button.getAttribute('data-price');
    const unit = button.getAttribute('data-unit');
    
    // Find the image source (it's in the same card)
    const card = button.closest('.item-card');
    const image = card.querySelector('img').src;

    // 2. Get existing cart from localStorage or start a new array
    let cart = JSON.parse(localStorage.getItem('myOnlineStoreCart')) || [];

    // 3. Create the product object
    const product = {
        id: id,
        name: name,
        price: parseFloat(price),
        unit: unit,
        image: image,
        quantity: 1
    };

    // 4. Check if item already exists to increase quantity
    const existingItem = cart.find(item => item.id === id);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(product);
    }

    // 5. Save back to localStorage
    localStorage.setItem('myOnlineStoreCart', JSON.stringify(cart));

    // 6. Mobile Feedback
    alert(name + " added to cart!");
}
