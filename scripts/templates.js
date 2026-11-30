// HTML schreiben für ein Gericht mit preis, 
// beschreibung und gerichtname

function getDishTemplate(dishIndex) {
    return `<div class="dish">
                <h3>${myDishes[dishIndex].name}</h3>
                <p>${myDishes[dishIndex].description}</p>
                <p class="dish_price">${myDishes[dishIndex].price.toFixed(2)} €</p>
                <button onclick="addToBasket(${dishIndex})">+</button>
            </div>`;
}


// HTML for gericht im warenkorb

function getBasketTemplate(basketIndex) {
    return `<div class="basket_item">
                <p>${basket[basketIndex].amount} x ${basket[basketIndex].name}</p>
                <p>${(basket[basketIndex].price * basket[basketIndex].amount).toFixed(2)} €</p>
                <button onclick="minusAmount(${basketIndex})">-</button>
                <button onclick="plusAmount(${basketIndex})">+</button>
                <button onclick="deleteFromBasket(${basketIndex})">x</button>
            </div>`;
}



// HTML für gesamtpreis

function getPriceTemplate(fullPrice, endPrice) {
    return `<div class="basket_price">
                <p>Zwischensumme: ${fullPrice.toFixed(2)} €</p>
                <p>Lieferkosten: ${deliveryPrice.toFixed(2)} €</p>
                <p>Gesamt: ${endPrice.toFixed(2)} €</p>
                                <button onclick="orderBasket()">Bestellen</button>
            </div>`;

}



// HTML für leeren warenkorb

function getEmptyBasketTemplate() {
    return `<p>Dein Warenkorb ist leer.</p>`;
}



// HTML für bestätigung

function getOrderTemplate() {
    return `<p>Danke! Deine Testbestellung ist eingegangen.</p>`;
}