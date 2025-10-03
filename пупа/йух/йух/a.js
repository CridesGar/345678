document.querySelector('.book-single-cart-button').addEventListener('click', function() {
    const productId = this.dataset.productId;
    const productName = this.dataset.productName;
    const productPrice = this.dataset.productPrice;
    const productImage = this.dataset.productImage;
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItemIndex = cart.findIndex(item => item.id === productId);
    if (existingItemIndex > -1) {
        cart[existingItemIndex].quantity = (cart[existingItemIndex].quantity || 1) + 1;
    } else {
        cart.push({
            id: productId,
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
        });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    window.location.href = 'a.html';
});
document.addEventListener('DOMContentLoaded', function() { 
    const addToFavoritesButtons = document.querySelectorAll('.book-single-favorite-button'); 
    addToFavoritesButtons.forEach(button => {
      button.addEventListener('click', function(event) {
        event.preventDefault(); 
        const productId = this.dataset.productId;
        const productName = this.dataset.productName;
        const productPrice = this.dataset.productPrice;
        const productImage = this.dataset.productImage;
            let favorites = JSON.parse(localStorage.getItem('favorites')) || []; 
        const existingItemIndex = favorites.findIndex(item => item.id === productId);
        if (existingItemIndex === -1) { 
          favorites.push({
            id: productId,
            name: productName,
            price: productPrice,
            image: productImage,
          });
              localStorage.setItem('favorites', JSON.stringify(favorites)); 
          alert('Товар добавлен в избранное!');
        } else {
          alert('Этот товар уже есть в избранном!');
        }
      });
    });
    });
      function displayFavorites(favorites) {
        favoritesList.innerHTML = ''; 
    
        if (favorites.length === 0) {
          favoritesList.innerHTML = '<p class="empty-message">Ваш список избранного пуст.</p>';
          return;
        }
        const ul = document.createElement('ul');
        favorites.forEach(item => {
          const li = document.createElement('li');
          li.innerHTML = `
            <span>${item.name} - ${item.price} руб.</span>
            <button class="remove-from-favorites" data-product-id="${item.id}">Удалить</button>
          `;
          ul.appendChild(li);
        });
        favoritesList.appendChild(ul);
            const removeButtons = document.querySelectorAll('.remove-from-favorites');
        removeButtons.forEach(button => {
          button.addEventListener('click', function() {
            const productId = this.dataset.productId;
            removeFromFavorites(productId);
          });
        });
      }