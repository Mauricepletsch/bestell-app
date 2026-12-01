// HTML schreiben für ein Gericht mit preis, 
// beschreibung und gerichtname

function getDishTemplate(dishIndex) {
    return `<div class="dish">
                <h3>${myDishes[dishIndex].name}</h3>
                <p>${myDishes[dishIndex].description}</p>
                <p class="dish_price">${myDishes[dishIndex].price.toFixed(2)} €</p>
                <button onclick="addToBasket(${dishIndex})">Add to basket</button>
            </div>`;
}

// HTML for gericht im warenkorb

function getBasketTemplate(basketIndex) {
    return `<div class="basket_item">
                <div class="basket_row">
                    <p>${basket[basketIndex].amount} x ${basket[basketIndex].name}</p>
                    <button onclick="deleteFromBasket(${basketIndex})">
                    <img src="assets/icons/delete.png" alt="Löschen"></button>
                </div>
                <div class="basket_row">
                    ${getAmountTemplate(basketIndex)}
                    <p>${(basket[basketIndex].price * basket[basketIndex].amount).toFixed(2)} €</p>
                </div>
            </div>`;
}

// HTML für minus, menge und plus

function getAmountTemplate(basketIndex) {
    return `<div>
                <button onclick="minusAmount(${basketIndex})">-</button>
                <span>${basket[basketIndex].amount}</span>
                <button onclick="plusAmount(${basketIndex})">+</button>
            </div>`;
}

// HTML für gesamtpreis

function getPriceTemplate(fullPrice, endPrice) {
    return `<div class="basket_price">
                <div class="basket_row"><p>Subtotal</p><p>${fullPrice.toFixed(2)} €</p></div>
                <div class="basket_row"><p>Delivery fee</p><p>${deliveryPrice.toFixed(2)} €</p></div>
                <div class="basket_row basket_total"><p>Total</p><p>${endPrice.toFixed(2)} €</p></div>
                <button onclick="orderBasket()">Buy now (${endPrice.toFixed(2)} €)</button>
            </div>`;
}

// HTML für leeren warenkorb

function getEmptyBasketTemplate() {
    return `<div class="basket_empty">
                <p>Nothing here yet.<br>Go ahead and choose something delicious!</p>
                <img src="assets/icons/basket_empty.png" alt="Leerer Warenkorb">
            </div>`;
}

// HTML für bestätigung

function getOrderTemplate() {
    return `<p>Danke! Deine Testbestellung ist eingegangen.</p>`;
}