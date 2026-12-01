let basket = [];
let deliveryPrice = 4.90;

// startet das Laden

function init() {
    renderDishes();
    renderBasket();
}

// rendert die Gerichte in ihre Kategorie 

function renderDishes() {
    let burgerRef = document.getElementById('burger');
    let pizzaRef = document.getElementById('pizza');
    let saladRef = document.getElementById('salad');
    for (let dishIndex = 0; dishIndex < myDishes.length; dishIndex++) {
        if (myDishes[dishIndex].category === "Burger") {
            burgerRef.innerHTML += getDishTemplate(dishIndex);
        } else if (myDishes[dishIndex].category === "Pizza") {
            pizzaRef.innerHTML += getDishTemplate(dishIndex);
        } else {
            saladRef.innerHTML += getDishTemplate(dishIndex);
        }
    }
}

// steht das gericht im Bakstet,  wenn nicht vorhanden -1 

function getBasketIndex(name) {
    for (let i = 0; i < basket.length; i++) {
        if (basket[i].name === name) {
            return i;
        }
    }
    return -1;
}

// legt Gericht in Warenkorb o/u erhöht die menge

function addToBasket(dishIndex) {
    let dish = myDishes[dishIndex];
    let index = getBasketIndex(dish.name);
    if (index === -1) {
        basket.push({
            "name": dish.name,
            "price": dish.price,
            "amount": 1
        });
    } else {
        basket[index].amount++;
    }
    renderBasket();
}

// Zeigt warenkorb und rechnet und rendert price in basket
// inkl. versandkosten und addiert sie auf bestellkosten
// nimmt lieferkosten raus wenn nichts m warenkorb

function renderBasket() {
    let basketRef = document.getElementById('basket');
        basketRef.innerHTML = "<h2>Your Basket</h2>";
    for (let basketIndex = 0; basketIndex < basket.length; basketIndex++) {
        basketRef.innerHTML += getBasketTemplate(basketIndex);
    }
    if (basket.length === 0) {
        basketRef.innerHTML += getEmptyBasketTemplate();
    } else {
        let fullPrice = getFullPrice();
        let endPrice = fullPrice + deliveryPrice;
        basketRef.innerHTML += getPriceTemplate(fullPrice, endPrice);
    }
}

// erhöhung menge + 1

function plusAmount(basketIndex) {
    basket[basketIndex].amount++;
    renderBasket();
}

// gericht aus basket löschen

function deleteFromBasket(basketIndex) {
    let newBasket = [];

    for (let i = 0; i < basket.length; i++) {
        if (i !== basketIndex) {
            newBasket.push(basket[i]);
        }
    }

    basket = newBasket;
    renderBasket();
}

// verringert menge um 1, bei 1 wird gelöscht

function minusAmount(basketIndex) {
    if (basket[basketIndex].amount > 1) {
        basket[basketIndex].amount--;
        renderBasket();
    } else {
        deleteFromBasket(basketIndex);
    }
}

// rechne alles zusammen


function getFullPrice() {
    let fullPrice = 0;

    for (let i = 0; i < basket.length; i++) {
        fullPrice += basket[i].price * basket[i].amount;
    }

    return fullPrice;
}

// leert warenkorb und zeigt die bestätigung

function orderBasket() {
    let basketRef = document.getElementById('basket');

    basket = [];
    basketRef.innerHTML = getOrderTemplate();
}


// öffnet und schließt den warenkorb am handy

function toggleBasket() {
    document.getElementById('basket').classList.toggle('open');
}
