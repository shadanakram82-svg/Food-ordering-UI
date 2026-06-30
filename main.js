document.addEventListener('DOMContentLoaded', () => {
    // --- Existing Carousel Logic ---
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const container = document.getElementById('cards-container');

    if (prevBtn && nextBtn && container) {
        const scrollAmount = 300; // Amount to scroll by each click

        nextBtn.addEventListener('click', () => {
            container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    }

    // --- Cart State Management Logic ---
    let cart = JSON.parse(localStorage.getItem('huffpuff_cart')) || [];

    function updateCartBadge() {
        const badges = document.querySelectorAll('.badge');
        badges.forEach(badge => {
            badge.textContent = cart.reduce((total, item) => total + item.quantity, 0);
        });
    }

    // Update badge on load
    updateCartBadge();

    function renderCardButtons() {
        const cards = document.querySelectorAll('.menu-item-card');
        cards.forEach(card => {
            const titleEl = card.querySelector('h3');
            if (!titleEl) return;
            const title = titleEl.textContent;
            const priceText = card.querySelector('.price').textContent;
            const price = parseFloat(priceText.replace('$', ''));
            const imgSrc = card.querySelector('img').src;

            const cartItemIndex = cart.findIndex(item => item.title === title);
            const cartItem = cartItemIndex > -1 ? cart[cartItemIndex] : null;
            const footer = card.querySelector('.card-footer');
            if (!footer) return;
            
            // Clean up existing buttons
            const existingBtn = footer.querySelector('.add-to-cart');
            const existingQty = footer.querySelector('.inline-qty-controls');
            if (existingBtn) existingBtn.remove();
            if (existingQty) existingQty.remove();

            if (cartItem && cartItem.quantity > 0) {
                const qtyControls = document.createElement('div');
                qtyControls.className = 'inline-qty-controls';
                qtyControls.innerHTML = `
                    <button class="inline-qty-btn minus">-</button>
                    <span>${cartItem.quantity}</span>
                    <button class="inline-qty-btn plus">+</button>
                `;
                
                qtyControls.querySelector('.minus').addEventListener('click', () => {
                    cart[cartItemIndex].quantity -= 1;
                    if (cart[cartItemIndex].quantity <= 0) {
                        cart.splice(cartItemIndex, 1);
                    }
                    saveAndRender();
                });

                qtyControls.querySelector('.plus').addEventListener('click', () => {
                    cart[cartItemIndex].quantity += 1;
                    saveAndRender();
                });

                footer.appendChild(qtyControls);
            } else {
                const addBtn = document.createElement('button');
                addBtn.className = 'add-to-cart';
                addBtn.innerHTML = '<i class="fa-solid fa-cart-shopping"></i>';
                
                addBtn.addEventListener('click', () => {
                    cart.push({ title: title, price: price, image: imgSrc, quantity: 1 });
                    saveAndRender();
                });

                footer.appendChild(addBtn);
            }
        });
    }

    function saveAndRender() {
        localStorage.setItem('huffpuff_cart', JSON.stringify(cart));
        updateCartBadge();
        renderCardButtons();
    }

    renderCardButtons();
});
